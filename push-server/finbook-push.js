/* finbook-push：おかねの図書館の通知。宛先はKVに保存。送る文は GitHub main の push-out.json だけ（ここからは文を受け付けない） */
const OUT = "https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/push-out.json";
const SITES = ["https://finbook888moneyplan.webflow.io", "https://app.finbook888.com"];
const HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const ALG = { name: "ECDSA", namedCurve: "P-256" };
const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const enc = (s) => new TextEncoder().encode(s);
const hex = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc(s)))].map((x) => x.toString(16).padStart(2, "0")).join("");
async function keys(env) {
  let k = await env.KV.get("vapid", "json");
  if (!k) {
    const p = await crypto.subtle.generateKey(ALG, true, ["sign", "verify"]);
    k = { pub: b64u(await crypto.subtle.exportKey("raw", p.publicKey)), priv: await crypto.subtle.exportKey("jwk", p.privateKey) };
    await env.KV.put("vapid", JSON.stringify(k));
  }
  return k;
}
async function send(ep, k, sk) {
  const body = b64u(enc(JSON.stringify({ typ: "JWT", alg: "ES256" }))) + "." + b64u(enc(JSON.stringify({ aud: new URL(ep).origin, exp: Math.floor(Date.now() / 1000) + 3600, sub: SITES[0] })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, sk, enc(body));
  const r = await fetch(ep, { method: "POST", headers: { TTL: "43200", Urgency: "normal", Authorization: "vapid t=" + body + "." + b64u(sig) + ", k=" + k.pub } });
  return r.status;
}
const msgNow = async () => { const r = await fetch(OUT + "?t=" + Math.floor(Date.now() / 15000)); return r.ok ? r.json() : null; };
/* ===== 在庫ゼロ：会員が出品した管理番号を覚え、スプレッドシートの「在庫あり」から消えたら、その人にだけ知らせる ===== */
const SH = ["1L7tDjhDwKfcKLzs7OhHnTPOeuun9gAkyQXEyw2xYenM", "1V-4OvNurFtYXpG7V_3IU9Z0j-B7iumgQQW6iZ6BJ_FY"];
const okH = (h) => /^[0-9a-f]{12}$/.test(h || ""), okC = (c) => /^[A-Za-z0-9_-]{1,20}$/.test(c || "");
const jst = (t) => new Date(t + 324e5).getUTCHours();
async function stock() {
  const S = new Set(), n = [];
  for (const id of SH) {
    const r = await fetch("https://docs.google.com/spreadsheets/d/" + id + "/gviz/tq?tqx=out:csv&sheet=" + encodeURIComponent("在庫あり") + "&t=" + Math.floor(Date.now() / 3e5));
    if (!r.ok) return null;
    const t = await r.text(); let k = 0;
    for (const line of t.split(/\r?\n/).slice(1)) { const c = line.split(",")[0].replace(/"/g, "").trim(); if (okC(c)) { S.add(c); k++; } }
    n.push(k);
  }
  if (n[0] < 500 || n[1] < 30) return null; // 読み込みが変な時は判定しない（全部ゼロと間違えないため）
  return S;
}
async function zsend(env, h, m) {
  const k = await keys(env), sk = await crypto.subtle.importKey("jwk", k.priv, ALG, false, ["sign"]);
  let c, ok = 0;
  do {
    const l = await env.KV.list({ prefix: "s:", cursor: c });
    for (const x of l.keys) {
      const d = x.metadata || {};
      if (d.m !== h || !d.e) continue;
      await env.KV.put("zq:" + x.name.slice(2), JSON.stringify(m), { expirationTtl: 86400 });
      let st = 0; try { st = await send(d.e, k, sk); } catch (e) {}
      if (st === 404 || st === 410) await env.KV.delete(x.name); else if (st >= 200 && st < 300) ok++;
    }
    c = l.list_complete ? "" : l.cursor;
  } while (c);
  return ok;
}
async function zcheck(env) {
  const A = (await env.KV.get("zall", "json")) || {};
  if (!Object.keys(A).length) return { state: "nobody" };
  const S = await stock();
  if (!S) return { state: "sheet-ng" };
  const now = Date.now(), day = jst(now) >= 9 && jst(now) < 21;
  let ch = false, sent = 0, found = 0;
  for (const h in A) {
    const u = A[h]; u.c = u.c || {}; u.z = u.z || {};
    for (const c in u.c) if (!S.has(c) && !u.z[c]) { u.z[c] = { n: u.c[c].n || "", at: now }; u.p = 1; ch = true; found++; }
    for (const c in u.z) if (S.has(c) && u.c[c]) { delete u.z[c]; ch = true; } // 在庫が戻った
    const zs = Object.keys(u.z);
    if (u.p && day) {
      if (zs.length) {
        const first = u.z[zs[zs.length - 1]];
        sent += await zsend(env, h, { id: "zero-" + now, title: "在庫ゼロ：" + (first.n || zs[zs.length - 1]).slice(0, 24) + (zs.length > 1 ? " ほか" + (zs.length - 1) + "件" : ""), body: "メルカリの出品を止めましょう。押すと一覧が開きます", url: "/finbook-standard-member?zero=1" });
      }
      delete u.p; ch = true;
    }
  }
  if (ch) await env.KV.put("zall", JSON.stringify(A));
  return { state: "ok", stock: S.size, found, sent };
}
async function run(env) {
  const m = await msgNow();
  if (!m || !m.id || !m.title) return { state: "none" };
  const jk = "job:" + m.id, job = (await env.KV.get(jk, "json")) || { ok: 0, ng: 0, gone: 0 };
  if (job.done) return { state: "done", ...job };
  if (m.to === "all") { // 全員あては 9時〜21時だけ、7日で2回まで
    const now = Date.now(), h = new Date(now + 324e5).getUTCHours();
    if (h < 9 || h >= 21) return { state: "night" };
    if (!job.start) {
      const log = ((await env.KV.get("alllog", "json")) || []).filter((t) => now - t < 6048e5);
      if (log.length >= 2) return { state: "limit", next: log[0] + 6048e5 };
      log.push(now); await env.KV.put("alllog", JSON.stringify(log)); job.start = now;
      await env.KV.put(jk, JSON.stringify(job));
    }
  }
  await env.KV.put("latest", JSON.stringify({ id: m.id, title: String(m.title).slice(0, 60), body: String(m.body || "").slice(0, 160), url: m.url || "" }));
  const k = await keys(env), sk = await crypto.subtle.importKey("jwk", k.priv, ALG, false, ["sign"]);
  const l = await env.KV.list({ prefix: "s:", limit: 40, cursor: job.cursor || undefined });
  const all = m.to === "all", to = Array.isArray(m.to) ? m.to : [];
  await Promise.all(l.keys.map(async (x) => {
    const d = x.metadata || {};
    if (!d.e || !(all || to.includes(d.m))) return;
    let s = 0; try { s = await send(d.e, k, sk); } catch (e) {}
    if (s === 404 || s === 410) { job.gone++; await env.KV.delete(x.name); } else if (s >= 200 && s < 300) job.ok++; else { job.ng++; job.last = s; }
  }));
  if (l.list_complete) { job.done = true; delete job.cursor; } else job.cursor = l.cursor;
  await env.KV.put(jk, JSON.stringify(job));
  return { state: job.done ? "done" : "more", ok: job.ok, ng: job.ng, gone: job.gone, last: job.last };
}
export default {
  async fetch(req, env) {
    const o = req.headers.get("Origin") || "", site = SITES.includes(o), p = new URL(req.url).pathname;
    const H = { "Content-Type": "application/json", "Cache-Control": "no-store", "Access-Control-Allow-Origin": site ? o : SITES[0], "Access-Control-Allow-Methods": "GET,POST", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" };
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: H });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: H });
    try {
      if (p === "/key") return J({ pub: (await keys(env)).pub });
      if (p === "/latest") {
        if (req.method === "POST") { // 通知を受け取った端末：その端末あての知らせ（在庫ゼロ）があれば先に返す
          const b = await req.json().catch(() => ({})), e = String(b.endpoint || "");
          if (e) { const q = "zq:" + (await hex(e)), z = await env.KV.get(q, "json"); if (z) { await env.KV.delete(q); return J(z); } }
        }
        return J((await env.KV.get("latest", "json")) || {});
      }
      if (p === "/zrun") return J(await zcheck(env));
      if (p === "/zl" && req.method === "GET") {
        const h = new URL(req.url).searchParams.get("h") || ""; if (!okH(h)) return J({ ok: false }, 400);
        const u = ((await env.KV.get("zall", "json")) || {})[h] || {};
        return J({ ok: true, c: Object.keys(u.c || {}).map((c) => ({ c, n: u.c[c].n || "" })), z: Object.keys(u.z || {}).map((c) => ({ c, n: u.z[c].n || "", at: u.z[c].at })) });
      }
      if (req.method === "POST" && site && (p === "/zl" || p === "/zdone")) { // 出品した商品の登録・消す／在庫ゼロを止めた
        const b = await req.json(); if (!okH(b.h)) return J({ ok: false }, 400);
        const A = (await env.KV.get("zall", "json")) || {}, u = A[b.h] || (A[b.h] = { c: {}, z: {} });
        u.c = u.c || {}; u.z = u.z || {};
        if (p === "/zl") {
          for (const x of (b.add || []).slice(0, 300)) if (x && okC(x.c) && Object.keys(u.c).length < 500) u.c[x.c] = { n: String(x.n || "").slice(0, 60), t: Date.now() };
          for (const c of (b.del || []).slice(0, 300)) { delete u.c[c]; delete u.z[c]; }
        } else for (const c of (b.c || []).slice(0, 300)) { delete u.z[c]; delete u.c[c]; }
        if (!Object.keys(u.c).length && !Object.keys(u.z).length) delete A[b.h];
        await env.KV.put("zall", JSON.stringify(A));
        return J({ ok: true, n: Object.keys(u.c).length });
      }
      if (p === "/count") { let n = 0, c; do { const l = await env.KV.list({ prefix: "s:", cursor: c }); n += l.keys.length; c = l.list_complete ? "" : l.cursor; } while (c); return J({ n }); }
      if (p === "/run") return J(await run(env));
      if (req.method === "POST" && site && (p === "/sub" || p === "/unsub")) {
        const b = await req.json(), u = new URL(b.endpoint);
        if (u.protocol !== "https:" || !HOSTS.test(u.hostname) || b.endpoint.length > 700) return J({ ok: false }, 400);
        const id = "s:" + (await hex(b.endpoint));
        if (p === "/unsub") await env.KV.delete(id);
        else await env.KV.put(id, "1", { metadata: { e: b.endpoint, m: /^[0-9a-f]{12}$/.test(b.m || "") ? b.m : "" } });
        return J({ ok: true });
      }
      return J({ ok: false }, 404);
    } catch (e) { return J({ ok: false }, 500); }
  },
  async scheduled(ev, env) { await run(env); try { await zcheck(env); } catch (e) {} }
};
