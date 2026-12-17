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
      if (p === "/latest") return J((await env.KV.get("latest", "json")) || {});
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
  async scheduled(ev, env) { await run(env); }
};
