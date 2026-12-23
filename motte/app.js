/* 持っていく仕分け（リペア管理シートとは別の画面。シートは読むだけ）
   ・リペア管理のWebflowページで URL の最後に #shiwake を付けると、この画面になる（その端末のログインをそのまま使う）
   ・GitHub Pages の /motte/ からも開ける */
(function () {
'use strict';
var VER = '12/20 21:00版';
var CSS = '#mk .pbar{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}#mk .pbar button{min-height:58px;border-radius:12px;border:2px solid #e3e7ee;background:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;padding:0 2px}#mk .pbar b{font-size:13px;white-space:nowrap;letter-spacing:-.02em}#mk .pbar span{font-size:13px;font-weight:800}#mk .stg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0 8px}#mk .stg button{min-height:44px;border-radius:12px;border:2px solid #e3e7ee;background:#fff;font-weight:800;font-size:14px;cursor:pointer;color:#111827}#mk .stg button[aria-pressed=true]{background:#1f3b5c;border-color:#1f3b5c;color:#fff}#mk{--bg:#f4f6f9;--card:#fff;--ink:#111827;--sub:#5b6472;--line:#e3e7ee;--deep:#1f3b5c;--acc:#e2552d;--ok:#2f7d4f;--warn:#b45309;\n--p0:#e2552d;--p1:#2f7d4f;--p2:#7c3aed;--p3:#0e7490;--p4:#c2185b}\n#mk *{box-sizing:border-box;min-width:0}\n#mk{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 -apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",Meiryo,sans-serif;padding-bottom:calc(120px + env(safe-area-inset-bottom))}\n#mk button,#mk select,#mk input{font:inherit}\n#mk .in{max-width:760px;margin:0 auto;padding:0 max(12px,env(safe-area-inset-left)) 0 max(12px,env(safe-area-inset-right))}\n#mk header{background:var(--deep);color:#fff;padding:calc(env(safe-area-inset-top) + 12px) 0 12px;position:sticky;top:0;z-index:20}\n#mk header .in{display:flex;align-items:center;gap:8px}\n#mk header h1{flex:1;margin:0;font-size:19px;font-weight:900;line-height:1.3}\n#mk .hb{border:1px solid #4b6a8c;background:transparent;color:#fff;border-radius:18px;min-height:36px;padding:0 12px;font-size:14px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center}\n#mk .conn{font-size:13px;padding:6px 12px;background:#e8eef6;color:var(--deep);font-weight:700}\n#mk .conn.ng{background:#fde8e1;color:#9a3412}\n#mk h2{font-size:17px;font-weight:900;margin:18px 2px 8px;display:flex;align-items:center;gap:8px}\n#mk .dot{width:14px;height:14px;border-radius:50%;flex:none}\n#mk .sum{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}\n#mk .sum button{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px;text-align:left;cursor:pointer;color:inherit}\n#mk .sum b{display:block;font-size:16px}\n#mk .sum span{font-size:13px;color:var(--sub)}\n#mk .tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}\n#mk .tabs button{min-height:50px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-weight:900;font-size:16px;color:var(--ink);cursor:pointer}\n#mk .tabs button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:#fff}\n#mk .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px;margin-bottom:10px;border-left:6px solid var(--line)}\n#mk .card.sel{outline:3px solid var(--deep);outline-offset:-3px}\n#mk .row{display:flex;gap:10px;align-items:flex-start}\n#mk .ph{width:112px;height:112px;border-radius:12px;background:#eef1f5;flex:none;object-fit:cover;cursor:zoom-in;border:0;padding:0;display:grid;place-items:center;font-size:12px;color:var(--sub)}\n#mk .ph img{width:112px;height:112px;object-fit:cover;border-radius:12px;display:block}\n#mk .info{flex:1}\n#mk .strip{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -10px 8px;padding:0 10px 4px;-webkit-overflow-scrolling:touch}\n#mk .sp{flex:none;width:150px;border:0;padding:0;background:none;cursor:zoom-in;scroll-snap-align:start;text-align:left}\n#mk .sp img{width:150px;height:150px;object-fit:cover;border-radius:12px;display:block;background:#eef1f5}\n#mk .sp span{display:block;font-size:12px;color:var(--sub);font-weight:700;margin-top:2px}\n#mk .id{display:inline-block;font-size:20px;font-weight:900;letter-spacing:.02em;background:#111827;color:#fff;border-radius:8px;padding:0 8px;line-height:1.5}\n#mk .nm{font-size:17px;font-weight:900;margin-top:4px;line-height:1.35}\n#mk .mt{font-size:14px;color:var(--sub);line-height:1.5}\n#mk .pr{font-size:18px;font-weight:900}\n#mk .sn{font-weight:800;color:var(--ink)}\n#mk .st{display:inline-block;font-size:12px;font-weight:800;padding:1px 8px;border-radius:9px;background:#eef1f5;color:var(--sub);margin-top:4px}\n#mk .sat{background:rgba(0,0,0,.5)}#mk .sbox{background:#fff;color:#111827;border-radius:16px;padding:14px;max-width:640px;width:100%;margin:0 auto}#mk .shd{display:flex;align-items:center;gap:8px;margin-bottom:6px}#mk .shd b{flex:1;font-size:18px}#mk .shd .x{background:#eef1f5;margin:0}#mk .sfile{display:flex;align-items:center;justify-content:center;width:100%;margin:10px 0}#mk .sthumb{display:block;max-width:100%;max-height:220px;margin:0 auto 10px;border-radius:10px}#mk .stext{width:100%;min-height:120px;border:2px solid #e3e7ee;border-radius:12px;padding:10px;margin-bottom:8px;font-size:16px}#mk .srow{border:1px solid #e3e7ee;border-radius:12px;padding:8px;margin-bottom:8px}#mk .sg{display:grid;grid-template-columns:120px 1fr;gap:6px;margin-top:4px}#mk .sg input,#mk .sg select{min-height:44px;border:2px solid #e3e7ee;border-radius:10px;padding:0 8px;font-size:16px;background:#fff;width:100%}#mk .schips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}#mk .schips button{min-height:40px;padding:0 12px;border-radius:20px;border:2px solid #e3e7ee;background:#fff;font-weight:800;font-size:14px;color:#111827}#mk .schips button.on{background:#1f3b5c;border-color:#1f3b5c;color:#fff}#mk .sbadge{display:flex;flex-wrap:wrap;gap:4px;align-items:baseline;width:100%;text-align:left;margin-top:8px;background:#ecfdf3;border:2px solid #a7e3bf;border-radius:12px;padding:6px 10px;font-weight:900;font-size:16px;color:#14532d;cursor:pointer}#mk .sbadge small{font-weight:700;color:#5b6472;font-size:12px;width:100%}#mk .dup{display:block;font-size:13px;font-weight:800;color:#fff;background:#b91c1c;border-radius:8px;padding:4px 8px;margin-top:6px}#mk .delrow{display:flex;gap:6px;margin-top:8px}#mk .delrow .btn{flex:1;min-height:40px;font-size:14px}#mk .undo{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(140px + env(safe-area-inset-bottom));background:#111827;color:#fff;padding:8px 8px 8px 14px;border-radius:12px;font-weight:700;z-index:61;display:flex;gap:10px;align-items:center;max-width:94%}#mk .undo button{background:#fff;color:#111827;border:0;border-radius:10px;min-height:38px;padding:0 14px;font-weight:900}#mk .same{display:block;font-size:13px;font-weight:800;color:var(--warn);background:#fef3c7;border-radius:8px;padding:4px 8px;margin-top:6px}\n#mk .who{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center}\n#mk .who small{color:var(--sub);font-weight:700;margin-right:2px}\n#mk .who{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))}\n#mk .pb{min-height:48px;padding:0 6px;border-radius:20px;border:2px solid var(--line);background:#fff;font-weight:800;font-size:14px;cursor:pointer;color:var(--ink)}\n#mk .pb.on{color:#fff}\n#mk .ck{width:26px;height:26px;flex:none;margin-top:4px}\n#mk .btn{min-height:46px;border-radius:12px;border:0;font-weight:900;font-size:15px;padding:0 14px;cursor:pointer}\n#mk .btn.o{background:#fff;border:2px solid var(--line);color:var(--ink)}\n#mk .btn.g{background:var(--ok);color:#fff}\n#mk .btn.p{background:var(--deep);color:#fff}\n#mk .btn.d{background:#fff;border:2px solid #f3c1b2;color:#9a3412}\n#mk .two{display:flex;gap:8px;margin-bottom:10px}\n#mk .two .btn{flex:1}\n#mk .went{display:inline-block;font-size:13px;font-weight:900;color:#fff;background:var(--ok);border-radius:8px;padding:2px 8px;margin-left:4px}\n#mk .empty{background:var(--card);border:1px dashed var(--line);border-radius:14px;padding:14px;color:var(--sub);text-align:center;margin-bottom:10px}\n#mk .chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;margin-bottom:8px;scrollbar-width:none}\n#mk .chips button{flex:none;min-height:40px;padding:0 14px;border-radius:20px;border:2px solid var(--line);background:#fff;font-weight:800;cursor:pointer;color:var(--ink)}\n#mk .chips button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:#fff}\n#mk .fbar{position:sticky;top:var(--hh,56px);z-index:15;background:var(--bg);padding:10px 0 8px;margin:0}\n#mk .fbar button{font-size:15px}\n#mk .chips button{min-height:46px;font-size:16px}\n#mk .search{width:100%;min-height:46px;border:2px solid var(--line);border-radius:12px;padding:0 12px;margin-bottom:8px;background:#fff}\n#mk .bar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid var(--line);box-shadow:0 -6px 20px rgba(0,0,0,.12);padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:30}\n#mk .bar .in{display:flex;flex-direction:column;gap:8px}\n#mk .bar .bb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}\n#mk .bar .bb button{min-height:46px;border-radius:12px;border:0;color:#fff;font-weight:900;cursor:pointer}\n#mk .ov{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:50;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top) + 10px) 10px 10px;overflow:auto}\n#mk .ov img.big{width:100%;max-width:760px;margin:0 auto;border-radius:12px;background:#222}\n#mk .ov .cap{color:#fff;max-width:760px;margin:8px auto;width:100%}\n#mk .ov .th{display:flex;gap:6px;overflow-x:auto;max-width:760px;margin:0 auto;width:100%}\n#mk .ov .th img{width:72px;height:72px;object-fit:cover;border-radius:8px;cursor:pointer;flex:none;border:2px solid transparent}\n#mk .ov .th img.on{border-color:#fff}\n#mk .ov .x{align-self:flex-end;background:#fff;border:0;border-radius:20px;min-height:40px;padding:0 16px;font-weight:900;margin-bottom:8px;cursor:pointer}\n#mk .gate{background:var(--card);border-radius:16px;padding:18px;margin-top:16px;border:1px solid var(--line)}\n#mk .gate h3{margin:0 0 6px;font-size:18px}\n#mk .gate .names{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}\n#mk .gate .names button{min-height:54px;border-radius:14px;border:2px solid var(--line);background:#fff;font-weight:900;font-size:16px;cursor:pointer}\n#mk .gate input{width:100%;min-height:48px;border:2px solid var(--line);border-radius:12px;padding:0 12px;margin:8px 0}\n#mk .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(140px + env(safe-area-inset-bottom));background:#111827;color:#fff;padding:10px 16px;border-radius:12px;font-weight:700;z-index:60;max-width:90%}\n#mk .busy{position:fixed;inset:0;background:rgba(255,255,255,.6);display:grid;place-items:center;z-index:70;font-weight:900}\n#mk button:focus-visible,#mk input:focus-visible,#mk select:focus-visible{outline:3px solid var(--acc);outline-offset:2px}';
CSS = '#mk,#mk *{letter-spacing:normal;text-transform:none;font-family:-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",Meiryo,sans-serif}#mk h1,#mk h2,#mk h3,#mk p{color:inherit;font-weight:900;margin:0}#mk h2{color:#111827;margin:18px 2px 8px}#mk img{max-width:none}#mk a{text-decoration:none}' + CSS;
var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
var MK = document.createElement('div'); MK.id = 'mk';
MK.innerHTML = '<header><div class="in"><h1>持っていく仕分け <small style="font-size:11px;font-weight:700;opacity:.7">' + VER + '</small></h1><a class="hb" href="https://toasovieunei888-bot.github.io/finbook-assets/menu/">← メニュー</a></div></header><div class="conn" id="conn">共有の準備中…</div><main class="in" id="main"></main><div id="bar"></div><div id="ov"></div>';
(document.getElementById('rk-root') || document.body).innerHTML = '';
document.body.appendChild(MK);
/* TOA SOVIE のパスワード（3日あいたら入れ直し） */
MK.style.visibility = 'hidden';
function gateOpen() { window.TSGate(function () { MK.style.visibility = ''; }); }
if (window.TSGate) gateOpen(); else { var gs = document.createElement('script'); gs.src = 'https://toasovieunei888-bot.github.io/finbook-assets/gate.js?v=' + Math.floor(Date.now() / 600000); gs.onload = gateOpen; gs.onerror = function () { MK.style.visibility = ''; }; document.head.appendChild(gs); }
var SC = MK;
function need(src, cb) { if (src.indexOf('app-compat') >= 0 && window.firebase) return cb(); if (src.indexOf('database-compat') >= 0 && window.firebase && firebase.database) return cb(); var e = document.createElement('script'); e.src = src; e.onload = cb; e.onerror = cb; document.head.appendChild(e); }

'use strict';
/* ===== 設定 ===== */
var API = window.KANRI_URL || 'https://script.google.com/macros/s/AKfycbxUl_pWIK4DaQoPvyZW0yp3tbiFjE3lXlGFzkzBjF-p7Hk6-mmx15SD2U8AE1PD2YcrYQ/exec';
var FB_URL = 'https://ecooku-29416-default-rtdb.asia-southeast1.firebasedatabase.app';
var ROOM = 'GHzlP7wuYIFz1fbnnY7Z4Or6sewShEKG';
var PEOPLE = [['はち', 'はち'], ['檜山大喜', '檜山'], ['ほーりー', 'ほーりー'], ['かごしま', 'かごしま'], ['エリ', 'エリ']];
var COLOR = { 'はち': 'var(--p0)', '檜山大喜': 'var(--p1)', 'ほーりー': 'var(--p2)', 'かごしま': 'var(--p3)', 'エリ': 'var(--p4)' };
/* リペア管理シートの状態 → この画面の分け方 */
var GROUP = { '出品中': '販売中', '査定中': '販売中', '返送待ち': '販売中', '要検品': 'リペア確認', '作業中': 'リペア中', '未割当': 'リペア待ち', '仕入済': '届いた', '購入済': 'まだ届いていない', '検討中': 'まだ届いていない', '保留': '保留' };
var CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';

var TOOL = !!(ls('actor') && ls('tk_' + ls('actor')));
var S = { saving: 0, me: TOOL ? ls('actor') : (ls('mk.me') || ''), items: [], take: {}, person: '', st: '', q: '', loaded: false };
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
function $(s) { return MK.querySelector(s); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function num(v) { var n = Number(String(v == null ? '' : v).replace(/[^\d.-]/g, '')); return isFinite(n) && String(v).trim() !== '' ? n : null; }
function yen(n) { return n == null ? '' : n.toLocaleString() + '円'; }
function short(p) { for (var i = 0; i < PEOPLE.length; i++) if (PEOPLE[i][0] === p) return PEOPLE[i][1]; return p; }
function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; MK.appendChild(d); setTimeout(function () { d.remove(); }, 2200); }
function busy(on, t) { var b = $('#busy'); if (on) { if (!b) { b = document.createElement('div'); b.id = 'busy'; b.className = 'busy'; MK.appendChild(b); } b.textContent = t || '読み込み中…'; } else if (b) b.remove(); }
function thumb(id, w) { return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (w || 400); }
function front(x) {
  var A = x.写真後 || [], B = x.写真前 || [];
  function pick(L) { for (var i = 0; i < L.length; i++) if (L[i].s === '前') return L[i]; return null; }
  return pick(A) || pick(B) || A[0] || B[0] || null;
}
function allPhotos(x) {
  var out = [], f = front(x); if (f) out.push(f);
  var rest = (x.写真後 || []).concat(x.写真前 || []).filter(function (p) { return p && p.id && out.indexOf(p) < 0; });
  rest.filter(function (p) { return !/^エコ/.test(p.s || ''); }).concat(rest.filter(function (p) { return /^エコ/.test(p.s || ''); })).forEach(function (p) { out.push(p); });
  return out;
}

/* ===== リペア管理シートを読む（読むだけ。書き換えない） ===== */
function api(fn, args, ok, ng, post) {
  var tk = (TOOL && S.me === ls('actor') ? ls('tk_' + S.me) : ls('mk.tk.' + S.me)) || '';
  if (post) {
    fetch(API, { method: 'POST', body: JSON.stringify({ fn: fn, args: args, rid: String(Date.now()) + Math.random().toString(36).slice(2), tk: tk }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) ok(j.data); else ng(new Error((j && j.error) || '処理に失敗')); })
      .catch(function () { ng(new Error('サーバーに繋がらなかった')); });
    return;
  }
  var cb = '__mk' + Date.now() + Math.floor(Math.random() * 1e6), el = document.createElement('script');
  var t = setTimeout(function () { clean(); ng(new Error('サーバーからの返事がない')); }, 30000);
  function clean() { clearTimeout(t); try { delete window[cb]; } catch (e) { window[cb] = undefined; } el.remove(); }
  window[cb] = function (r) { clean(); if (r && r.ok) ok(r.data); else ng(new Error((r && r.error) || '処理に失敗')); };
  el.src = API + '?fn=' + fn + '&cb=' + cb + '&rid=&tk=' + encodeURIComponent(tk) + '&args=' + encodeURIComponent(JSON.stringify(args));
  el.onerror = function () { clean(); ng(new Error('サーバーに繋がらなかった')); };
  document.head.appendChild(el);
}
function load(silent) {
  /* パスワードなしで読む。前にこの端末で入ったことがあれば、その名前で読む（金額が出る） */
  if (S.me && !(TOOL && S.me === ls('actor')) && !ls('mk.tk.' + S.me)) S.me = '';
  if (!S.loaded && !silent) busy(true, '読み込み中…');
  api('getAll', [S.me], function (d) {
    busy(false);
    if (d.needPin) { if (TOOL) { TOOL = false; } S.me = ''; ls('mk.me', null); load(); return; }
    var sig = JSON.stringify(d.items || []);
    if (silent && S.loaded && sig === S.sig) return; /* 中身が同じなら描き直さない（写真がチカチカしない） */
    S.sig = sig; S.items = d.items || []; S.loaded = true;
    render();
  }, function (e) { busy(false); if (silent) return; $('#main').innerHTML = '<div class="empty" style="margin-top:16px">読み込めませんでした（' + esc(e.message) + '）<br><br><button class="btn p" data-a="reload">もう一度読む</button></div>'; });
}

/* ===== 共有（だれが何を持っていくか） ===== */
/* ===== 共有：だれが持っていくかは、リペア管理シートの「査定先」の欄に「持っていく：ほーりー」と書く ===== */
var MARK = /^持っていく：([^｜]*)｜?/;
function initShare() {
  var cn = $('#conn');
  cn.className = 'conn'; cn.textContent = '名前を押す＝その人が持っていく／もう一度押す＝外す（リペア管理シートに保存・4人で共有）';
  setInterval(function () { if (!document.hidden && S.loaded && !S.saving) load(true); }, 5000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.loaded && !S.saving) load(true); });
  window.addEventListener('focus', function () { if (S.loaded && !S.saving) load(true); });
}
function setWho(id, who) {
  var x = byId(id); if (!x) return;
  if (!S.me) { toast('保存するには、リペア管理シートに入っている端末で開いてください'); return; }
  if (!canWho(x, who || S.me)) { toast('ほかの人の分は、はち・檜山だけが変えられます'); return; }
  var old = String(x.査定先 || ''), base = old.replace(MARK, '');
  var val = who ? '持っていく：' + who + (base ? '｜' + base : '') : base;
  var keep = x.査定先; x.査定先 = val; render();
  S.saving++;
  api('saveItem', [{ ID: x.ID, 査定先: val }, S.me], function (it) {
    S.saving--; if (it && it.ID) { for (var i = 0; i < S.items.length; i++) if (S.items[i].ID === it.ID) S.items[i] = it; } render();
  }, function (e) { S.saving--; x.査定先 = keep; render(); toast('保存できませんでした：' + e.message); }, true);
}
function key(id) { return String(id).replace(/[.#$\[\]\/]/g, '_'); }

/* ===== 画面 ===== */
function byId(id) { for (var i = 0; i < S.items.length; i++) if (S.items[i].ID === id) return S.items[i]; return null; }
function takenOf(p) {
  return Object.keys(S.take).filter(function (k) { return S.take[k] && S.take[k].who === p; })
    .map(function (k) { var x = byId(S.take[k].id || k) || byId(k); return x ? { x: x, r: S.take[k] } : null; }).filter(Boolean)
    .sort(function (a, b) { return String(a.x.ID).localeCompare(String(b.x.ID), 'ja', { numeric: true }); });
}
function whoOf(x) { var m = MARK.exec(String(x.査定先 || '')); return m ? m[1] : ''; }
function sameModel(x) {
  var m = (x.型 || x.商品名 || '').trim(); if (!m) return [];
  return S.items.filter(function (y) { return y !== x && (y.型 || y.商品名 || '').trim() === m && whoOf(y); });
}
function photoBtn(x) {
  var f = front(x);
  return '<button class="ph" data-a="zoom" data-v="' + esc(x.ID) + '" aria-label="' + esc(x.型 || x.ID) + 'の写真を大きく見る">' + (f ? '<img loading="lazy" src="' + thumb(f.id, 400) + '" alt="">' : '写真なし') + '</button>';
}
function plabel(x, p) {
  if (/^エコ/.test(p.s || '')) return 'エコオク';
  return ((x.写真後 || []).indexOf(p) >= 0 ? '直した後・' : '直す前・') + (p.s || '');
}
function strip(x) {
  var P = allPhotos(x);
  if (!P.length) return '<div class="strip"><span class="ph">写真なし</span></div>';
  return '<div class="strip" aria-label="写真（横にスクロール）">' + P.map(function (p, k) {
    return '<button class="sp" data-a="zoomAt" data-v="' + esc(x.ID) + '" data-i="' + k + '" aria-label="' + esc((p.s || '写真') + 'を大きく見る') + '"><img loading="lazy" src="' + thumb(p.id, 400) + '" alt=""><span>' + esc(p.s || '') + '</span></button>';
  }).join('') + '</div>' + (P.length > 2 ? '<div class="mt" style="margin:-2px 0 6px">写真 ' + P.length + '枚（横にスクロール）</div>' : '');
}
function normSn(v) { var t = String(v || '').replace(/[\s　\-]/g, '').toUpperCase(); return (!t || t === 'なし' || t === 'ナシ' || t === '-') ? '' : t; }
function dupsOf(x) {
  var sn = normSn(x.シリアル), m = (x.型 || x.商品名 || '').trim(), p = num(x.仕入値), ph = (front(x) || {}).id;
  return baseItems().filter(function (y) {
    if (y === x) return false;
    if (sn && normSn(y.シリアル) === sn) return true;
    if (ph && (front(y) || {}).id === ph) return true;
    if (!sn && !normSn(y.シリアル) && m && p != null && p > 0 && (y.型 || y.商品名 || '').trim() === m && num(y.仕入値) === p) return true;
    return false;
  });
}
function setStatus(id, st, msg, cb) {
  var x = byId(id); if (!x) return;
  var keep = x.ステータス; x.ステータス = st; S.saving++; render();
  api('saveItem', [{ ID: x.ID, ステータス: st }, S.me], function (it) {
    S.saving--; if (it && it.ID) { for (var k in it) x[k] = it[k]; } render(); if (cb) cb(keep);
  }, function (e) { S.saving--; x.ステータス = keep; render(); toast(msg + 'できませんでした：' + e.message); }, true);
}
function undoBar(id, prev) {
  var old = $('#undo'); if (old) old.remove();
  var d = document.createElement('div'); d.id = 'undo'; d.className = 'undo';
  d.innerHTML = '<span>' + esc(id) + ' を消しました</span><button type="button">戻す</button>';
  d.querySelector('button').onclick = function () { d.remove(); setStatus(id, prev || '保留', '戻すことが', function () { toast(id + ' を戻しました'); }); };
  MK.appendChild(d); setTimeout(function () { d.remove(); }, 10000);
}
function infoHtml(x) {
  var p = num(x.仕入値);
  var same = sameModel(x);
  var sameTxt = same.length ? '<span class="same">同じモデルが ' + (same.length + 1) + '点あります（' + same.map(function (y) { return esc(y.ID) + '＝' + esc(short(whoOf(y))); }).join('、') + '）。管理番号とシリアルで見分ける</span>' : '';
  return '<div class="info"><span class="id">' + esc(x.ID) + '</span>'
    + '<div class="nm">' + esc([x.ブランド, x.型 || x.商品名].filter(Boolean).join(' ')) + '</div>'
    + (p != null ? '<div class="pr">仕入れ ' + yen(p) + '</div>' : '')
    + '<div class="mt">シリアル <span class="sn">' + esc(x.シリアル || 'なし') + '</span>' + (x.状態ランク ? '／' + esc(String(x.状態ランク).split(/\s|　/)[0]) + 'ランク' : '') + '</div>'
    + '<span class="st">' + esc(GROUP[x.ステータス] || x.ステータス || '') + '</span>' + dupTxt(x) + sameTxt + '</div>';
}
function dupTxt(x) {
  var D = dupsOf(x); if (!D.length) return '';
  return '<span class="dup">被ってるかも：' + D.map(function (y) { return esc(y.ID); }).join('、') + ' と同じ' + (normSn(x.シリアル) ? 'シリアル' : (front(x) && D.some(function (y) { return (front(y) || {}).id === front(x).id; }) ? '写真' : 'モデル・仕入れ値')) + '。いらない方を「消す」</span>';
}
function delBtn(x) {
  if (S.del === x.ID) return '<div class="delrow"><button class="btn d" data-a="delGo" data-v="' + esc(x.ID) + '">' + esc(x.ID) + ' を本当に消す</button><button class="btn o" data-a="delNo">やめる</button></div>';
  return '<div class="delrow"><button class="btn o" style="flex:1" data-a="sOpen" data-v="' + esc(x.ID) + '">査定を貼る</button><button class="btn o" style="flex:0 0 auto;color:#9a3412" data-a="delAsk" data-v="' + esc(x.ID) + '">消す</button></div>';
}
/* 他の人の分を動かせるのは はち と 檜山 だけ。ほかの人は「自分の分を付ける／外す」だけ */
var WHO_BOSS = ['はち', '檜山大喜'];
function canWho(x, p) {
  if (WHO_BOSS.indexOf(S.me) >= 0) return true;
  var w = whoOf(x);
  if (w && w !== S.me) return false;
  return p === S.me;
}
function whoBtns(x) {
  var w = whoOf(x);
  return '<div class="who">' + PEOPLE.map(function (p) {
    var on = p[0] === w;
    if (S.me && !canWho(x, p[0])) return '<button class="pb' + (on ? ' on' : '') + '" disabled style="opacity:' + (on ? '1' : '.3') + ';cursor:not-allowed;' + (on ? 'background:' + COLOR[p[0]] + ';border-color:' + COLOR[p[0]] : 'border-color:' + COLOR[p[0]] + ';color:' + COLOR[p[0]]) + '">' + esc(p[1]) + '</button>';
    return '<button class="pb' + (on ? ' on' : '') + '" style="' + (on ? 'background:' + COLOR[p[0]] + ';border-color:' + COLOR[p[0]] : 'border-color:' + COLOR[p[0]] + ';color:' + COLOR[p[0]]) + '" data-a="setWho" data-v="' + esc(x.ID) + '" data-p="' + esc(on ? '' : p[0]) + '" aria-pressed="' + on + '">' + esc(p[1]) + '</button>';
  }).join('') + '</div>';
}
var SECT = [['販売中', ['販売中']], ['リペア確認', ['リペア確認']], ['リペア中', ['リペア中', 'リペア待ち']], ['届いた・保留', ['届いた', 'まだ届いていない', '保留']]];
function baseItems() {
  return S.items.filter(function (x) { return x.ステータス !== '売却済' && x.ステータス !== '取消'; })
    .sort(function (a, b) { return String(a.ID).localeCompare(String(b.ID), 'ja', { numeric: true }); });
}
function render() {
  var y = SC.scrollTop, qf = document.activeElement && document.activeElement.id === 'q';
  var base = baseItems();
  var h = S.person ? personPage(base) : sortPage(base);
  $('#main').innerHTML = h;
  renderBar(base);
  SC.scrollTop = y;
  if (qf) { var qq = $('#q'); if (qq) { qq.focus(); try { qq.setSelectionRange(qq.value.length, qq.value.length); } catch (x) {} } }
}
function renderBar(base) {
  $('#bar').innerHTML = '<div class="bar"><div class="in"><div class="pbar">'
    + '<button data-a="person" data-v="" aria-pressed="' + !S.person + '" style="' + (!S.person ? 'background:var(--deep);color:#fff;border-color:var(--deep)' : '') + '"><b>全部</b><span>' + base.length + '点</span></button>'
    + PEOPLE.map(function (p) {
      var L = base.filter(function (x) { return whoOf(x) === p[0]; }), on = S.person === p[0];
      return '<button data-a="person" data-v="' + esc(p[0]) + '" aria-pressed="' + on + '" style="border-color:' + COLOR[p[0]] + ';' + (on ? 'background:' + COLOR[p[0]] + ';color:#fff' : 'color:' + COLOR[p[0]]) + '"><b>' + esc(p[1]) + '</b><span>' + L.length + '点</span></button>';
    }).join('') + '</div></div></div>';
}
function sortPage(base) {
  var q = S.q.trim().toLowerCase(), st = S.st || '';
  var nSold = S.items.filter(function (x) { return x.ステータス === '売却済'; }).length;
  var h = '<div class="mt" style="margin:12px 2px 6px">まだ売れていない商品 <b style="color:var(--ink)">' + base.length + '点</b>（売れた ' + nSold + '件は出さない）。名前を押すとその人の分、もう一度押すと外れる。下の名前で、その人の分だけ見られる。</div>';
  if (!S.me) h += '<div class="card" style="border-left-color:var(--acc);background:#fff7f3"><b>パスワードなしで読んでいるので、一部しか出ていません。</b><div class="mt" style="margin:4px 0 8px">この端末で1回だけパスワードを入れると全部出ます。</div><div class="who">' + PEOPLE.map(function (p) { return '<button class="pb" style="border-color:' + COLOR[p[0]] + ';color:' + COLOR[p[0]] + '" data-a="login" data-v="' + esc(p[0]) + '">' + esc(p[1]) + '</button>'; }).join('') + '</div></div>';
  var gc = {}; base.forEach(function (x) { var k = secOf(x); gc[k] = (gc[k] || 0) + 1; });
  h += '<div class="stg">' + [['', '全部', base.length]].concat(SECT.map(function (sc) { return [sc[0], sc[0], gc[sc[0]] || 0]; }).concat([['まだ誰も', 'まだ誰も', base.filter(function (x) { return !whoOf(x); }).length], ['被り', '被り', base.filter(function (x) { return dupsOf(x).length > 0; }).length], ['査定済み', '査定済み', base.filter(function (x) { return !!sateiOf(x.ID); }).length]])).map(function (c) {
    return '<button data-a="st" data-v="' + esc(c[0]) + '" aria-pressed="' + (st === c[0]) + '">' + esc(c[1]) + ' ' + c[2] + '</button>';
  }).join('') + '</div>';
  h += '<button class="btn g" style="width:100%;margin-bottom:8px" data-a="sOpen" data-v="">査定を貼る（写真・文章）</button>';
  h += '<input class="search" id="q" type="search" placeholder="管理番号・モデル・シリアルで探す" value="' + esc(S.q) + '" aria-label="探す">';
  var L = base.filter(function (x) {
    if (st === 'まだ誰も') { if (whoOf(x)) return false; return !q || [x.ID, x.ブランド, x.型, x.商品名, x.シリアル].join(' ').toLowerCase().indexOf(q) >= 0; }
    if (st === '被り') return dupsOf(x).length > 0;
    if (st === '査定済み') return !!sateiOf(x.ID);
    if (st && secOf(x) !== st) return false;
    return !q || [x.ID, x.ブランド, x.型, x.商品名, x.シリアル].join(' ').toLowerCase().indexOf(q) >= 0;
  });
  h += L.length ? L.map(card).join('') : '<div class="empty">当てはまる商品がありません</div>';
  return h;
}
function secOf(x) { var g = GROUP[x.ステータス]; for (var i = 0; i < SECT.length; i++) if (SECT[i][1].indexOf(g) >= 0) return SECT[i][0]; return '届いた・保留'; }
function personPage(base) {
  var p = S.person, L = base.filter(function (x) { return whoOf(x) === p; }), sum = 0;
  L.forEach(function (x) { sum += num(x.仕入値) || 0; });
  var ss = 0, sn = 0; L.forEach(function (x) { var t = sateiOf(x.ID); if (t) { ss += t.price; sn++; } });
  var h = '<div class="card" style="border-left-color:' + COLOR[p] + ';margin-top:12px;padding:14px"><b style="font-size:22px;color:' + COLOR[p] + '">' + esc(short(p)) + 'が持っていく</b><div style="font-size:18px;font-weight:900;margin-top:4px">' + L.length + '点' + (sum ? '・仕入れ合計 ' + yen(sum) : '') + '</div>' + (sn ? '<div style="font-size:16px;font-weight:900;margin-top:2px">査定合計 ' + yen(ss) + '（' + sn + '点分）' + (sum && sn === L.length ? '・差 ' + (ss - sum >= 0 ? '+' : '') + (ss - sum).toLocaleString() + '円' : '') + '</div>' : '')
    + (L.length ? '<div class="mt" style="margin-top:6px">' + L.map(function (x, i) { return (i < 20 ? CIRC.charAt(i) : i + 1) + ' ' + esc(x.ID) + ' ' + esc(x.型 || x.商品名 || '') + (num(x.仕入値) != null ? ' ' + yen(num(x.仕入値)) : '') + (sateiOf(x.ID) ? ' → 査定 ' + yen(sateiOf(x.ID).price) : ''); }).join('<br>') + '</div>' : '<div class="mt" style="margin-top:6px">まだありません。「全部」に戻って名前を押すと入ります</div>') + '</div>';
  h += L.map(card).join('');
  return h;
}
function card(x) {
  var w = whoOf(x);
  return '<div class="card" style="border-left-color:' + (w ? COLOR[w] : 'var(--line)') + '">' + strip(x) + infoHtml(x) + sateiBadge(x) + whoBtns(x) + delBtn(x) + '</div>';
}
function zoom(id, i) {
  var x = byId(id); if (!x) return;
  var P = allPhotos(x); i = i || 0;
  var w = whoOf(x);
  $('#ov').innerHTML = '<div class="ov" role="dialog" aria-label="写真"><button class="x" data-a="close">閉じる</button>'
    + (P[i] ? '<img class="big" src="' + thumb(P[i].id, 1400) + '" alt="">' : '<div class="cap">写真がありません</div>')
    + '<div class="cap"><b style="font-size:20px">' + esc(x.ID) + '</b>　' + esc([x.ブランド, x.型 || x.商品名].filter(Boolean).join(' ')) + (P[i] ? '（' + esc(plabel(x, P[i])) + '）' : '')
    + '<br>' + (num(x.仕入値) != null ? '仕入れ ' + yen(num(x.仕入値)) + '　' : '') + 'シリアル ' + esc(x.シリアル || 'なし') + (w ? '　持っていく人：' + esc(short(w)) : '') + '</div>'
    + '<div class="th">' + P.map(function (p, k) { return '<img src="' + thumb(p.id, 200) + '" alt="' + esc(p.s || '') + '" class="' + (k === i ? 'on' : '') + '" data-a="zoomAt" data-v="' + esc(x.ID) + '" data-i="' + k + '">'; }).join('') + '</div></div>';
}
function listText(p) {
  var L = takenOf(p), sum = 0, brands = [];
  L.forEach(function (o) { if (o.x.ブランド && brands.indexOf(o.x.ブランド) < 0) brands.push(o.x.ブランド); });
  var t = '【' + (brands.length === 1 ? brands[0] + ' ' : '') + '買取一覧（' + short(p) + '）】\n';
  L.forEach(function (o, i) {
    var x = o.x, v = num(x.仕入値);
    t += '\n' + (i < 20 ? CIRC.charAt(i) : '(' + (i + 1) + ')') + ' ' + (x.型 || x.商品名 || '') + (brands.length > 1 && x.ブランド ? '（' + x.ブランド + '）' : '') + '\n'
      + [v != null ? v.toLocaleString() + '円' : '', x.シリアル || '', x.ID].filter(Boolean).join('　') + '\n';
    if (v != null) sum += v;
  });
  t += '\n合計：' + L.length + '点'; if (sum) t += '\n合計金額：' + sum.toLocaleString() + '円';
  return t;
}
function copy(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast('コピーしました'); }, function () { prompt('コピーしてください', t); });
  else prompt('コピーしてください', t);
}

/* ===== 査定（この端末だけに保存。リペア管理シートには入れない） ===== */
var SKEY = 'mk.satei.v1';
function sateiAll() { try { return JSON.parse(ls(SKEY) || '{}') || {}; } catch (e) { return {}; } }
function sateiSave(o) { try { localStorage.setItem(SKEY, JSON.stringify(o)); return true; } catch (e) { toast('この端末の保存場所がいっぱいです。古い査定の写真を消してください'); return false; } }
function sateiList(id) { var v = sateiAll()[id]; if (!v) return []; return Array.isArray(v) ? v : [v]; }
function sateiOf(id) { var L = sateiList(id); if (!L.length) return null; return L.reduce(function (a, b) { return (b.price || 0) > (a.price || 0) ? b : a; }); }
var SHOPS = ['バイセル', 'ブックオフ', '大吉', '高山質店', '大黒屋', 'ブランドリバリュー', 'OKURA', 'セカンドストリート', 'エコリング', 'ブランディア'];
function normId(t) { var m = /R\s*[-ー－‐―]?\s*0*(\d{1,4})/i.exec(String(t || '')); return m ? 'R-' + ('0000' + m[1]).slice(-4) : ''; }
function zen2han(t) { return String(t || '').replace(/[０-９Ａ-Ｚａ-ｚ，．￥]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/ー(?=\d)/g, '-').replace(/[\\＼](?=\s*\d)/g, '¥'); }
function priceIn(line) {
  var t = zen2han(line).replace(/R\s*-?\s*\d{1,4}/ig, ' ');
  var re = /[¥￥]?\s*(\d{1,3}(?:[,，.]\d{3})+|\d{4,7})\s*(円)?/g, m, best = null;
  while ((m = re.exec(t))) {
    var n = Number(m[1].replace(/[,，.]/g, ''));
    if (n < 1000 || n > 5000000) continue;
    var score = (m[2] ? 3 : 0) + (/[,，.]/.test(m[1]) ? 2 : 0) + (/[¥￥]/.test(m[0]) ? 2 : 0);
    if (!best || score > best.s || (score === best.s && n > best.n)) best = { n: n, s: score };
  }
  return best ? best.n : null;
}
function matchItem(line, base) {
  var id = normId(line);
  if (id) { for (var i = 0; i < base.length; i++) if (base[i].ID === id) return base[i]; }
  var toks = zen2han(line).toUpperCase().split(/[^A-Z0-9]+/).filter(function (k) { return k.length >= 3 && /\d/.test(k); });
  for (var ti = 0; ti < toks.length; ti++) { var sx = snMatch(base, toks[ti]); if (sx) return sx; }
  var L = zen2han(line).toUpperCase().replace(/[\s　]/g, '');
  var hit = base.filter(function (x) { var sn = normSn(x.シリアル); return sn && sn.length >= 4 && L.indexOf(sn) >= 0; });
  if (hit.length === 1) return hit[0];
  hit = base.filter(function (x) { var m = String(x.型 || x.商品名 || '').replace(/[\s　（）()]/g, '').toUpperCase(); return m && m.length >= 2 && L.indexOf(m) >= 0; });
  if (!hit.length) {
    var w = zen2han(line).replace(/^[\s　]*[①-⑳\d.．)）]+[\s　]*/, '').split(/[\s　\d¥￥,，]/)[0].toUpperCase();
    if (w.length >= 2) hit = base.filter(function (x) { var m = String(x.型 || x.商品名 || '').replace(/[\s　（）()]/g, '').toUpperCase(); return m && m.indexOf(w) === 0; });
  }
  if (hit.length) {
    var mine = hit.filter(function (x) { return whoOf(x); });
    var pick = (mine.length ? mine : hit)[0]; pick.__amb = hit.length > 1; return pick;
  }
  return null;
}
function parseSatei(text) {
  var base = baseItems(), used = {}, rows = [], total = null;
  String(text || '').split(/\r?\n|(?=[①-⑳])/).forEach(function (raw) {
    var line = raw.trim(); if (!line) return;
    var p = priceIn(line); if (p == null) return;
    if (/合計|総額|計\s*[:：]|小計|トータル/.test(line)) { total = p; return; }
    var x = matchItem(line, base.filter(function (y) { return !used[y.ID]; }));
    if (x) used[x.ID] = 1;
    rows.push({ line: line, price: p, id: x ? x.ID : '', amb: !!(x && x.__amb) });
    if (x) delete x.__amb;
  });
  return { rows: rows, total: total };
}
/* 写真を読みやすくする：大きくして白黒にし、明るさの幅を広げる（影や薄い文字に強くなる） */
function prepCanvas(im) {
  var sc = Math.min(3, Math.max(1, 2000 / Math.max(im.width, im.height)));
  var W = Math.round(im.width * sc), H = Math.round(im.height * sc), c = document.createElement('canvas');
  c.width = W; c.height = H; var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, W, H);
  var d = g.getImageData(0, 0, W, H), p = d.data, n = W * H, hist = new Array(256), gr = new Uint8Array(n), i, lo, hi, acc;
  for (i = 0; i < 256; i++) hist[i] = 0;
  for (i = 0; i < n; i++) { var v = Math.round(0.299 * p[i * 4] + 0.587 * p[i * 4 + 1] + 0.114 * p[i * 4 + 2]); gr[i] = v; hist[v]++; }
  for (lo = 0, acc = 0; lo < 255; lo++) { acc += hist[lo]; if (acc > n * 0.005) break; }
  for (hi = 255, acc = 0; hi > 0; hi--) { acc += hist[hi]; if (acc > n * 0.3) break; }
  if (hi < 120) hi = 200; if (lo > hi - 110) lo = Math.max(0, hi - 110);
  for (i = 0; i < n; i++) { var w = (gr[i] - lo) * 255 / Math.max(1, hi - lo); w = w < 0 ? 0 : w > 255 ? 255 : w; p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = w; }
  g.putImageData(d, 0, 0); return c;
}
function shrink(file, cb) {
  var fr = new FileReader();
  fr.onload = function () {
    var im = new Image();
    im.onload = function () {
      var pc = prepCanvas(im), big = pc.toDataURL('image/png'); SP.plain = (function () { var c = document.createElement('canvas'); c.width = pc.width; c.height = pc.height; var g = c.getContext('2d'); g.filter = 'grayscale(1)'; g.drawImage(im, 0, 0, pc.width, pc.height); return c.toDataURL('image/jpeg', 0.92); })();
      var r2 = Math.min(1, 480 / Math.max(im.width, im.height)), c2 = document.createElement('canvas');
      c2.width = Math.round(im.width * r2); c2.height = Math.round(im.height * r2);
      c2.getContext('2d').drawImage(im, 0, 0, c2.width, c2.height);
      cb(big, c2.toDataURL('image/jpeg', 0.6));
    };
    im.onerror = function () { toast('写真を開けませんでした'); };
    im.src = fr.result;
  };
  fr.readAsDataURL(file);
}
/* ==== 表の査定書を読む（金額・シリアルを位置で組み合わせる） ==== */
function snKey(t) { return String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/B/g, '8').replace(/S/g, '5').replace(/Z/g, '2').replace(/G/g, '6'); }
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 9;
  var d = [], i, j; for (i = 0; i <= a.length; i++) { d[i] = [i]; } for (j = 0; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function wordsOf(data) {
  var out = [];
  (data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (p) { (p.lines || []).forEach(function (l) { (l.words || []).forEach(function (w) { out.push({ t: w.text, x0: w.bbox.x0, y0: w.bbox.y0, x1: w.bbox.x1, y1: w.bbox.y1, c: w.confidence }); }); }); }); });
  return out;
}
function linesOf(data) {
  var out = [];
  (data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (p) { (p.lines || []).forEach(function (l) { out.push({ t: l.text, x0: l.bbox.x0, y0: l.bbox.y0, x1: l.bbox.x1, y1: l.bbox.y1 }); }); }); });
  return out;
}
function cy(w) { return (w.y0 + w.y1) / 2; }
/* nums: 数字だけで読んだ単語 / sers: 英数字だけで読んだ単語 / lines: 日本語で読んだ行 */
function tableRows(nums, sers, lines) {
  var P = nums.map(function (w) {
    var t = w.t.replace(/[.]/g, ','); if (!/^\d{1,3}(,\d{3})+$/.test(t)) return null;
    var n = Number(t.replace(/,/g, '')); if (n < 1000 || n > 5000000) return null;
    return { n: n, x: w.x0, y: cy(w), h: w.y1 - w.y0, w: w };
  }).filter(Boolean);
  if (!P.length) return null;
  /* 合計：「合計」の行にある金額、または残りの合計と一致する金額 */
  var total = null, tl = lines.filter(function (l) { return /合計|総額|小計/.test(l.t); });
  P.forEach(function (p) { tl.forEach(function (l) { if (Math.abs(cy(l) - p.y) < Math.max(40, (l.y1 - l.y0))) total = p; }); });
  if (!total && P.length > 2) { var mx = P.reduce(function (a, b) { return a.n > b.n ? a : b; }); var rest = P.reduce(function (s, p) { return p === mx ? s : s + p.n; }, 0); if (rest === mx.n) total = mx; }
  var items = P.filter(function (p) { return p !== total; }).sort(function (a, b) { return a.y - b.y; });
  var S = [];
  function addToks(str, y, x) { String(str || '').toUpperCase().split(/[^A-Z0-9]+/).forEach(function (k) { if (k.length >= 3 && k.length <= 8 && /\d/.test(k)) S.push({ t: k, y: y, x: x }); }); }
  sers.forEach(function (w) { addToks(w.t, cy(w), w.x0); });
  lines.forEach(function (l) { addToks(zen2han(l.t).replace(/[\u30a0-\u30ff\uff61-\uff9f\u3040-\u309f\u4e00-\u9fff]/g, '/'), cy(l), l.x0); });
  var rows = items.map(function (p, i) {
    var next = items[i + 1] ? items[i + 1].y : p.y + 3 * p.h, prev = items[i - 1] ? items[i - 1].y : p.y - 3 * p.h;
    var lo = (prev + p.y) / 2, hi = (p.y + next) / 2;
    var toks = S.filter(function (s) { return s.x < p.x && s.y > lo && s.y < hi; }).map(function (s) { return s.t; });
    var good = toks.filter(function (t) { return /^[A-Z]{2}\d{4}$|^\d{3}[A-Z]{2}$/.test(t); });
    var txt = lines.filter(function (l) { var y = cy(l); return y > lo && y < hi; }).map(function (l) { return l.t.trim(); }).join(' ');
    return { price: p.n, toks: toks, sn: good[0] || '', line: ((good[0] ? good[0] + ' ' : '') + txt.replace(/\s+/g, ' ')).trim().slice(0, 80) || yenStr(p.n) };
  });
  return { rows: rows, total: total ? total.n : null };
}
function yenStr(n) { return n.toLocaleString() + '円'; }
function snMatch(base, sn) {
  var k = snKey(sn); if (k.length < 3) return null;
  var c = base.filter(function (x) { var s = snKey(x.シリアル); return s && (s === k || (k.length >= 5 && s.length >= 5 && lev(s, k) <= 1)); });
  return c.length === 1 ? c[0] : (c.filter(function (x) { return snKey(x.シリアル) === k; })[0] || null);
}

function rowMatch(base, r) { for (var i = 0; i < r.toks.length; i++) { var x = snMatch(base, r.toks[i]); if (x) return x; } return null; }

var OCR = null;
var OCRE = null;
function ocr(dataUrl, done, fail) {
  function step(t) { var b = $('#busy'); if (b) b.textContent = t; }
  function run() {
    var T = window.Tesseract;
    if (!OCR) OCR = T.createWorker('jpn+eng');
    if (!OCRE) OCRE = T.createWorker('eng');
    var we, wj, nums, sers = [], text;
    OCRE.then(function (w) { we = w; step('金額を読んでいます…(1/4)'); return we.setParameters({ tessedit_pageseg_mode: '11', tessedit_char_whitelist: '0123456789,.' }); })
      .then(function () { return we.recognize(dataUrl, {}, { blocks: true }); })
      .then(function (r) { nums = wordsOf(r.data); step('シリアルを読んでいます…(2/4)'); return we.setParameters({ tessedit_pageseg_mode: '11', tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/' }); })
      .then(function () { return we.recognize(dataUrl, {}, { blocks: true }); })
      .then(function (r) { sers = sers.concat(wordsOf(r.data)); step('シリアルを読んでいます…(3/4)'); return SP.plain ? we.recognize(SP.plain, {}, { blocks: true }) : null; })
      .then(function (r) { if (r) sers = sers.concat(wordsOf(r.data)); step('文字を読んでいます…(4/4)'); return OCR; })
      .then(function (w) { wj = w; return wj.setParameters({ tessedit_pageseg_mode: '6' }); })
      .then(function () { return wj.recognize(dataUrl, {}, { blocks: true }); })
      .then(function (r) {
        text = r.data.text || '';
        var tb = tableRows(nums, sers, linesOf(r.data));
        done(text, tb);
      })
      .catch(function (e) { OCR = null; OCRE = null; fail(e); });
  }
  if (window.Tesseract) return run();
  var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  s.onload = run; s.onerror = function () { fail(new Error('読み取りの準備ができませんでした')); }; document.head.appendChild(s);
}
window.__mkOcrTest = function (url, cb) {
  var im = new Image(); im.onload = function () { var pc = prepCanvas(im); SP.plain = (function () { var c = document.createElement('canvas'); c.width = pc.width; c.height = pc.height; c.getContext('2d').drawImage(im, 0, 0, pc.width, pc.height); return c.toDataURL('image/jpeg', 0.92); })();
    var t0 = Date.now(); ocr(pc.toDataURL('image/png'), function (t, tb) { cb({ sec: (Date.now() - t0) / 1000, tb: tb, text: t }); }, function (e) { cb({ err: String(e && e.message || e) }); }); };
  im.src = url;
};
var SP = { text: '', rows: null, total: null, photo: '', small: '', one: '' };
function sateiPanel() {
  var base = baseItems();
  var opts = function (sel) { return '<option value="">（どの商品か選ぶ）</option>' + base.map(function (x) { return '<option value="' + esc(x.ID) + '"' + (x.ID === sel ? ' selected' : '') + '>' + esc(x.ID + ' ' + (x.型 || x.商品名 || '') + (whoOf(x) ? '（' + short(whoOf(x)) + '）' : '')) + '</option>'; }).join(''); };
  var one = SP.one ? byId(SP.one) : null;
  var h = '<div class="ov sat" role="dialog" aria-label="査定を貼る"><div class="sbox"><div class="shd"><b>' + (one ? esc(one.ID) + ' の査定' : '査定を貼る') + ' <small style="font-size:11px;color:#5b6472">' + VER + '</small></b><button class="x" data-a="sClose">閉じる</button></div>'
    + '<p class="mt">査定書・計算書の写真か、LINE査定のスクショ、査定の文章を貼ってください。この端末だけに保存し、リペア管理シートには入れません。</p><p class="mt" style="background:#fef3c7;border-radius:10px;padding:8px 10px;margin-top:6px"><b>一番正確なのは：</b>スマホの写真アプリで査定書の写真を開き、文字を長押し→「すべてを選択」→コピーして、下の枠に貼る方法です（iPhoneもAndroidもできます）。写真から読むのは、まっすぐ・明るく・金額が大きく写っているほど正確です。</p>'
    + '<label class="btn p sfile">写真から読む<input type="file" accept="image/*" id="sPhoto" hidden></label>'
    + (SP.small ? '<img class="sthumb" src="' + SP.small + '" alt="貼った写真">' : '')
    + '<textarea id="sText" class="stext" placeholder="例）&#10;① キーポル50 68,200円 R-56&#10;② アルマ 31,900円 R-50&#10;合計 100,100円">' + esc(SP.text) + '</textarea>'
    + '<button class="btn g" style="width:100%" data-a="sParse">金額を読み取る</button>';
  if (SP.rows) {
    if (!SP.rows.length) h += '<div class="empty" style="margin-top:10px">金額が見つかりませんでした。' + (SP.text ? '上の枠に読めた文字を出しています。金額を打ち足して、もう一度「金額を読み取る」を押してください' : '写真から文字が読めませんでした。表全体が明るく写るように撮り直すか、文章で打ってください') + '</div>';
    else {
      h += '<h2>読み取った金額（違っていたら直してください）</h2>';
      SP.rows.forEach(function (r, i) {
        h += '<div class="srow"><div class="mt">' + esc(r.line.slice(0, 60)) + '</div><div class="sg"><input type="text" inputmode="numeric" data-i="' + i + '" class="sprice" value="' + esc(r.price.toLocaleString()) + '" aria-label="金額"><select data-i="' + i + '" class="sid" aria-label="商品">' + opts(r.id) + '</select></div>' + (r.amb ? '<div class="same" style="margin-top:4px">同じモデルが複数あります。どの' + esc(r.line.split(/[\s　]/)[0]) + 'か選び直してください</div>' : '') + '</div>';
      });
      var sum = SP.rows.reduce(function (a, r) { return a + (r.price || 0); }, 0);
      h += '<div class="mt" style="margin:6px 2px">読み取った金額の合計 <b>' + yen(sum) + '</b>' + (SP.total != null ? '／査定書の合計 <b>' + yen(SP.total) + '</b>' + (SP.total === sum ? '（一致）' : '<span style="color:#b91c1c;font-weight:800">（合わない。読み違いがないか見てください）</span>') : '') + '</div>'
        + '<h2 id="sShopH">買取業者（必須）</h2><div class="schips">' + SHOPS.map(function (n) { return '<button type="button" class="' + (SP.shop === n ? 'on' : '') + '" data-a="sShopPick" data-v="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>'
        + '<input id="sShop" class="search" placeholder="上にない店はここに打つ（例：大吉 天神）" value="' + esc(SHOPS.indexOf(SP.shop) >= 0 ? '' : (SP.shop || '')) + '">'
        + '<button class="btn p" style="width:100%" data-a="sSave">この内容で保存</button>';
    }
  }
  h += '</div></div>';
  $('#ov').innerHTML = h;
}
function sateiBadge(x) {
  var L = sateiList(x.ID); if (!L.length) return '';
  var s = sateiOf(x.ID), p = num(x.仕入値), d = p != null ? s.price - p : null;
  return '<button class="sbadge" data-a="sView" data-v="' + esc(x.ID) + '">' + (L.length > 1 ? '最高 ' : '査定 ') + esc(s.shop || '') + ' ' + yen(s.price) + (d != null ? '<span style="color:' + (d >= 0 ? '#2f7d4f' : '#b91c1c') + '">（' + (d >= 0 ? '+' : '') + d.toLocaleString() + '円）</span>' : '')
    + '<small>' + (L.length > 1 ? L.slice().sort(function (a, b) { return b.price - a.price; }).map(function (e) { return esc(e.shop || '店名なし') + ' ' + yen(e.price); }).join('／') : esc(s.date || '')) + '</small></button>';
}
function sateiView(id) {
  var x = byId(id), L = sateiList(id).slice().sort(function (a, b) { return b.price - a.price; }); if (!x || !L.length) return;
  var p = num(x.仕入値);
  $('#ov').innerHTML = '<div class="ov sat" role="dialog" aria-label="査定"><div class="sbox"><div class="shd"><b>' + esc(x.ID) + ' ' + esc(x.型 || x.商品名 || '') + '</b><button class="x" data-a="close">閉じる</button></div>'
    + (p != null ? '<div class="mt">仕入れ ' + yen(p) + '</div>' : '')
    + L.map(function (e, i) {
      return '<div class="srow"><div style="display:flex;align-items:baseline;gap:8px"><b style="font-size:18px;flex:1">' + (i === 0 && L.length > 1 ? '1位 ' : '') + esc(e.shop || '店名なし') + '　' + yen(e.price) + (p != null ? '<span style="font-size:14px;color:' + (e.price - p >= 0 ? '#2f7d4f' : '#b91c1c') + '">（' + (e.price - p >= 0 ? '+' : '') + (e.price - p).toLocaleString() + '円）</span>' : '') + '</b><small class="mt">' + esc(e.date || '') + '</small></div>'
        + (e.line ? '<div class="mt">' + esc(e.line) + '</div>' : '') + (e.photo ? '<img src="' + e.photo + '" alt="査定の写真" style="width:100%;border-radius:10px;margin-top:6px">' : '')
        + '<button class="btn d" style="width:100%;margin-top:6px;min-height:38px" data-a="sDelOne" data-v="' + esc(x.ID) + '" data-i="' + esc(e.shop || '') + '">この査定を消す</button></div>';
    }).join('')
    + '<button class="btn p" style="width:100%" data-a="sOpen" data-v="' + esc(x.ID) + '">ほかの店の査定を足す</button></div></div>';
}
var SA = {
  sOpen: function (d) { SP = { text: '', rows: null, total: null, photo: '', small: '', one: d.v || '' }; sateiPanel(); },
  sClose: function () { $('#ov').innerHTML = ''; },
  sView: function (d) { sateiView(d.v); },
  sParse: function () {
    SP.text = $('#sText').value;
    var r = parseSatei(SP.text);
    if (SP.one) { if (!r.rows.length && r.total != null) r.rows = [{ line: '合計', price: r.total, id: SP.one }]; r.rows.forEach(function (x, i) { if (i === 0) x.id = SP.one; }); if (r.rows.length > 1 && !r.rows.some(function (x, i) { return i && x.id; })) r.rows = r.rows.slice(0, 1); }
    if (!SP.shop) { var T = zen2han(SP.text).toUpperCase(), al = { 'BOOKOFF': 'ブックオフ', 'ブックオフ': 'ブックオフ', 'バイセル': 'バイセル', 'BUYSELL': 'バイセル', '大吉': '大吉', '高山': '高山質店', '大黒屋': '大黒屋', 'ブランドリバリュー': 'ブランドリバリュー', 'ブラリバ': 'ブランドリバリュー', 'OKURA': 'OKURA', 'おくら': 'OKURA', 'セカンドストリート': 'セカンドストリート', 'セカスト': 'セカンドストリート', '2ND STREET': 'セカンドストリート', 'エコリング': 'エコリング', 'ECO RING': 'エコリング', 'ブランディア': 'ブランディア' }; for (var k in al) if (T.indexOf(k) >= 0) { SP.shop = al[k]; break; } }
    SP.rows = r.rows; SP.total = r.total; sateiPanel();
  },
  sSave: function () {
    MK.querySelectorAll('.sprice').forEach(function (el) { SP.rows[+el.dataset.i].price = num(el.value); });
    MK.querySelectorAll('.sid').forEach(function (el) { SP.rows[+el.dataset.i].id = el.value; });
    var typed = ($('#sShop').value || '').trim(); if (typed) SP.shop = typed;
    var shop = SP.shop || '';
    if (!shop) { var hh = $('#sShopH'); if (hh) { hh.style.color = '#b91c1c'; hh.scrollIntoView({ block: 'center' }); } toast('買取業者を選んでください'); return; }
    var all = sateiAll(), n = 0, dt = new Date(), date = (dt.getMonth() + 1) + '/' + dt.getDate();
    SP.rows.forEach(function (r) {
      if (!r.id || r.price == null) return;
      var L = sateiList(r.id).filter(function (e) { return (e.shop || '') !== shop; });
      L.push({ price: r.price, shop: shop, date: date, line: r.line, photo: SP.small || '' }); all[r.id] = L; n++;
    });
    if (!n) { toast('どの商品か選んでください'); return; }
    if (sateiSave(all)) { $('#ov').innerHTML = ''; S.person = ''; S.st = '査定済み'; S.q = ''; render(); SC.scrollTop = 0; toast(n + '点の査定を保存しました。上の「査定済み」に出ています'); }
  },
  sShopPick: function (d) {
    MK.querySelectorAll('.sprice').forEach(function (el) { SP.rows[+el.dataset.i].price = num(el.value); });
    MK.querySelectorAll('.sid').forEach(function (el) { SP.rows[+el.dataset.i].id = el.value; });
    SP.shop = SP.shop === d.v ? '' : d.v; var y = $('.sat') ? $('.sat').scrollTop : 0; sateiPanel(); if ($('.sat')) $('.sat').scrollTop = y;
  },
  sDelOne: function (d) { var all = sateiAll(); var L = sateiList(d.v).filter(function (e) { return (e.shop || '') !== d.i; }); if (L.length) all[d.v] = L; else delete all[d.v]; sateiSave(all); render(); if (L.length) sateiView(d.v); else $('#ov').innerHTML = ''; toast('消しました'); },
  sDel: function (d) { var all = sateiAll(); delete all[d.v]; sateiSave(all); $('#ov').innerHTML = ''; render(); toast(d.v + ' の査定を消しました'); }
};
MK.addEventListener('change', function (e) {
  if (e.target.id !== 'sPhoto' || !e.target.files || !e.target.files[0]) return;
  SP.text = ($('#sText') || {}).value || SP.text;
  shrink(e.target.files[0], function (big, small) {
    SP.photo = big; SP.small = small; SP.rows = null; sateiPanel();
    busy(true, '写真を読む準備をしています…（初回は1分ほどかかります）');
    ocr(big, function (t, tb) {
      busy(false);
      var add;
      if (tb && tb.rows.length) add = tb.rows.map(function (r) { return (r.sn || r.toks.filter(function (k) { return /[A-Z]/.test(k) && k.length >= 5; })[0] || r.toks.filter(function (k) { return /^\d{3,4}$/.test(k); })[0] || '（商品を選ぶ）') + '　' + r.price.toLocaleString() + '円'; }).join('\n') + (tb.total != null ? '\n合計　' + tb.total.toLocaleString() + '円' : '');
      else add = t.replace(/([^\x00-\x7F])[ \t]+(?=[^\x00-\x7F])/g, '$1').replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim();
      SP.text = (SP.text ? SP.text + '\n' : '') + add; SA.sParse();
    },
      function (er) { busy(false); toast('読み取れませんでした。金額を文章で打ってください'); });
  });
});

/* ===== 操作 ===== */
var A = {
  delAsk: function (d) { var x = byId(d.v); if (x && WHO_BOSS.indexOf(S.me) < 0 && whoOf(x) && whoOf(x) !== S.me) { toast('ほかの人の分は、はち・檜山だけが消せます'); return; } S.del = d.v; render(); },
  delNo: function () { S.del = ''; render(); },
  delGo: function (d) { S.del = ''; if (!S.me) { toast('消すにはパスワードで1回入ってください'); return; } setStatus(d.v, '取消', '消すことが', function (prev) { undoBar(d.v, prev); }); },
  pickMe: function (d) { S.me = d.v; ls('mk.me', d.v); load(); },
  other: function () { S.me = ''; ls('mk.me', null); gate(); },
  pinGo: function () {
    var v = ($('#pin').value || '').trim(); if (v.length < 4) { toast('4文字以上で入れてください'); return; }
    busy(true, '確認中…');
    api('ownerLogin', [S.me, v], function (r) { busy(false); ls('mk.tk.' + S.me, r.token); load(); }, function (e) { busy(false); toast(e.message); }, true);
  },
  reload: function () { load(); },
  login: function (d) {
    var v = prompt(short(d.v) + 'さんのパスワード（リペア管理シートと同じ）を入れてください。この端末では次から聞かれません。', '');
    if (!v) return;
    busy(true, '確認中…');
    var prev = S.me; S.me = d.v;
    api('ownerLogin', [d.v, v.trim()], function (r) { busy(false); ls('mk.tk.' + d.v, r.token); ls('mk.me', d.v); toast('入りました。全部読み込みます'); load(); },
      function (e) { busy(false); S.me = prev; toast('入れませんでした：' + e.message); }, true);
  },
  logout: function () { ls('mk.tk.' + S.me, null); ls('mk.me', null); S.me = ''; load(); },
  person: function (d) { S.person = d.v; render(); SC.scrollTop = 0; },
  st: function (d) { S.st = d.v; render(); },
  go: function (d) { var el = document.getElementById(d.v); if (el) SC.scrollTop = el.getBoundingClientRect().top - SC.getBoundingClientRect().top + SC.scrollTop - (MK.querySelector('header').offsetHeight + 70); },
  setWho: function (d) { setWho(d.v, d.p); },
  zoom: function (d) { zoom(d.v, 0); },
  zoomAt: function (d) { zoom(d.v, Number(d.i)); },
  close: function () { $('#ov').innerHTML = ''; }
};
for (var sk in SA) A[sk] = SA[sk];
MK.addEventListener('click', function (e) {
  var t = e.target.closest('[data-a]'); if (!t) return;
  var f = A[t.getAttribute('data-a')]; if (!f) return;
  if (t.type !== 'checkbox') e.preventDefault();
  f(t.dataset, e);
});
MK.addEventListener('input', function (e) {
  if (e.target.id === 'q') { S.q = e.target.value; render(); }
});

function start() { initShare(); load(); hh(); }
function hh() { var hd = MK.querySelector('header'), c = $('#conn'); MK.style.setProperty('--hh', hd.offsetHeight + 'px'); }
window.addEventListener('resize', hh);

start();
})();
