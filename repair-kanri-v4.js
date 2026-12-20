/* リペア＆仕入れ管理 v4（見た目と動きを1つにまとめたファイル）
   ページ側に必要なもの：
     <div id="rk-root"></div>
     <script>window.KANRI_URL='Apps Script のウェブアプリURL';</script>
     <script src="このファイル"></script>                                          */
(function () {
'use strict';

/* ========== 設定 ========== */
var API_URL = window.KANRI_URL || '';
var PASSWORD = 'toasovie';
var FUNDERS = ['はち', '高下', '内場'];
var FUND_SELF = ['はち', 'はーち'];
var BUY_RATE = 20, FUND_RATE = 20;
var BEFORE = ['前','後ろ','横','逆の横','角','逆の角','取っ手','取っ手のアップ','中身','ロゴ','ファスナーの金具','シリアル'];
var PARTS = ['持ち手','コバ','内装','金具','底・角','外装全体','ファスナー','ロゴ周り'];
var DID = ['クリーニング','補色','コバ塗り','保湿','染め直し','磨き','縫い直し','金具磨き','パーツ交換'];
var RESULTS = [['直った','◎ 直った','ok'], ['軽くなった','△ 軽くなった','mid'], ['直らない','× 直らない','ng']];
var RANK = ['S　新品同様','A　ほぼキレイ','B　使用感あり','C　傷や汚れ多め','D　かなり傷んでいる','E　ジャンク'];
var MAT = ['ヌメ革','レザー','エナメル','金具','コバ','内装','エキゾチック','起毛','生地・ナイロン','プリント'];
var STAGE = {'検討中':0,'購入済':0,'仕入済':1,'未割当':2,'作業中':3,'保留':3,'要検品':4,'出品中':5,'査定中':5,'返送待ち':5,'売却済':6,'取消':-1};
var LABEL = {'検討中':'届いた','購入済':'届いた','仕入済':'届いた','未割当':'リペア待ち','作業中':'リペア中',
  '要検品':'確認待ち','出品中':'販売中','査定中':'販売中','返送待ち':'販売中','売却済':'売れた','保留':'保留','取消':'取消'};
var TONE = {'購入済':'blue','仕入済':'blue','未割当':'plum','作業中':'amber','要検品':'blue','出品中':'green','査定中':'green',
  '返送待ち':'amber','売却済':'ink','保留':'gray','取消':'gray'};
/* 画面に出す段階は5つ。シートの状態はそのまま使い、この5つに当てはめて見せる */
var FLOW_LB = ['届いた','リペア中','確認','販売','売れた'];
var FLOW_OF = {'検討中':0,'購入済':0,'仕入済':0,'未割当':0,'作業中':1,'保留':1,'要検品':2,'出品中':3,'査定中':3,'返送待ち':3,'売却済':4};
var CHANNELS = [['メルカリ','メルカリに出品中'],['ヤフオク','ヤフオクに出品中'],['買取業者','買取業者にある'],['その他','その他で販売中']];
function channelOf(it) { var c = CHANNELS.filter(function (x) { return x[1] === it.所在; })[0]; return c ? c[0] : ''; }

/* ========== 状態 ========== */
var S = {
  items: [], masters: {}, types: [], config: {}, stats: {}, requests: [], today: '',
  me: '', role: '', job: '', canMoney: false, admin: false, known: false,
  view: window.RK_START || 'home', stack: [], filter: 'all', q: '',
  cur: null,      /* 開いている商品 */
  ov: null,       /* 上に重ねて出す画面 */
  loading: false
};
var root;

/* ========== 小さな道具 ========== */
function $(s, el) { return (el || document).querySelector(s); }
/* 確認・入力の小窓（スマホのアプリ内ブラウザでも必ず出るように、ブラウザ標準の確認窓は使わない） */
var DLG = null;
function dlgShow(o) {
  DLG = o; var el = $('#rk-dlg');
  if (!el) { el = document.createElement('div'); el.id = 'rk-dlg'; (document.getElementById('rk-root') || document.body).appendChild(el); }
  el.innerHTML = '<div class="rk-dlgbg"><div class="rk-dlgbox" role="dialog" aria-modal="true"><p>' + esc(o.msg).replace(/\n/g, '<br>') + '</p>'
    + (o.input ? '<input id="rk-dlgin" value="' + esc(o.def || '') + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.num ? ' inputmode="numeric"' : '') + '>' : '')
    + '<div class="rk-two"><button class="rk-btn w" data-act="dlgNo">やめる</button><button class="rk-btn ' + (o.danger ? 'd' : 'p') + ' w" data-act="dlgOk">' + esc(o.ok || 'はい') + '</button></div></div></div>';
  if (o.input) setTimeout(function () { var i = $('#rk-dlgin'); if (i) { i.focus(); try { i.select(); } catch (x) {} } }, 30);
}
function dlgClose() { var el = $('#rk-dlg'); if (el) el.innerHTML = ''; var d = DLG; DLG = null; return d; }
function ask(msg, cb, o) { o = o || {}; dlgShow({ msg: msg, cb: cb, ok: o.ok, danger: o.danger, no: o.no }); }
function askText(msg, def, cb, o) { o = o || {}; dlgShow({ msg: msg, def: def, cb: cb, input: true, ok: o.ok || '決定', ph: o.ph, no: o.no, num: o.num }); }
function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function toN(v) {
  if (v === 0) return 0;
  if (v === null || v === undefined) return '';
  var t = String(v).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
    .replace(/[，,円¥￥\s　]/g, '').replace(/[－−]/g, '-');
  if (t === '') return '';
  var n = Number(t);
  return isNaN(n) ? '' : n;
}
function n0(v) { return Number(toN(v)) || 0; }
function yen(v) { var x = toN(v); return x === '' ? '—' : Math.round(x).toLocaleString('ja-JP') + '円'; }
function norm(s) {
  s = String(s || '');
  try { s = s.normalize('NFKC'); } catch (e) {}
  /* ひらがなをカタカナにそろえる（「もんす」で「モンスリ」が出るように） */
  s = s.replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); });
  return s.replace(/[・･\s　\-‐_.]/g, '').toLowerCase();
}
function stageOf(s) { var v = STAGE[s]; return v === undefined ? 0 : v; }
function lb(s) { return LABEL[s] || s; }
function thumb(id, w) { return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w' + (w || 400); }
function addD(ymd, n) { var p = String(ymd).split('-'); var d = new Date(p[0], p[1] - 1, Number(p[2]) + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function releaseDay(it) { var b = it.着手日 || (it.期限日 ? addD(it.期限日, -4) : ''); return b ? addD(b, 8) : ''; }
function md(ymd) { var p = String(ymd).split('-'); return p.length === 3 ? Number(p[1]) + '/' + Number(p[2]) : ymd; }
function dueLine(it) {
  if (it.ステータス !== '作業中' || !it.期限日) return '';
  var d = dayDiff(S.today, it.期限日), r = releaseDay(it);
  if (d === null) return '';
  if (d < 0) return '<div class="rk-info t-red"><b>期限すぎ（' + md(it.期限日) + ' まで）</b><br>' + (r ? md(r) + ' になると、この仕事は誰のものでもなくなり、他の人が受けられるようになります' : '') + '</div>';
  return '<div class="rk-info ' + (d <= 1 ? 't-amber' : 't-gray') + '"><b>期限 ' + md(it.期限日) + '（' + (d === 0 ? '今日まで' : 'あと' + d + '日') + '）</b><br>目安は受けてから3日。4日で期限、8日たつと他の人に回ります</div>';
}
function dayDiff(a, b) {
  if (!a || !b) return null;
  var p = String(a).split('-'), q = String(b).split('-');
  return Math.round((new Date(q[0], q[1] - 1, q[2]) - new Date(p[0], p[1] - 1, p[2])) / 86400000);
}
function list(s) { return String(s || '').split(',').map(function (x) { return x.trim(); }).filter(String); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function ico(name, size) {
  var P = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="4"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    relay: '<path d="M4 12h11M11 7l5 5-5 5"/><path d="M20 5v14"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    broom: '<path d="M19 3l-7 7"/><path d="M12 10l-6 2-3 9 9-3 2-6z"/>',
    swap: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>'
  };
  var s = size || 22;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
}
function toast(msg, bad) {
  var t = $('#rk-toast');
  t.textContent = msg;
  t.className = 'rk-toast on' + (bad ? ' bad' : '');
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { t.className = 'rk-toast'; }, bad ? 5000 : 2200);
}
function busy(on, text) {
  var b = $('#rk-busy');
  b.className = 'rk-busy' + (on ? ' on' : '');
  $('#rk-busy-t').textContent = text || '通信中';
}
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

/* ========== 通信 ==========
   読む処理：GET（JSONP）→ だめなら POST
   書く処理：POST だけ。送信ごとに番号（rid）を付けるので、同じ送信が2回届いても1回しか処理されない */
function myTk() { return (S.me && store('tk_' + S.me)) || ''; }
var READS = { getAll: 1, getItem: 1, getHistory: 1, findSimilar: 1, monthReport: 1 };
function call(fn, args, ok, ng) {
  ok = ok || function () {};
  ng = ng || function (e) { toast(e.message || String(e), true); };
  if (!API_URL) { ng(new Error('サーバーのURLが設定されていない')); return; }
  var rid = READS[fn] ? '' : uid();
  var done = false;
  function good(r) { if (done) return; done = true; ok(r); }
  function bad(e) { if (done) return; done = true; ng(e); }

  function viaPost(tries) {
    fetch(API_URL, { method: 'POST', body: JSON.stringify({ fn: fn, args: args || [], rid: rid, tk: myTk() }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) good(j.data); else bad(new Error((j && j.error) || '処理に失敗')); })
      .catch(function () {
        if (tries > 0) setTimeout(function () { viaPost(tries - 1); }, 1500);
        else if (!READS[fn] && fn !== 'uploadPhoto') viaGet(false);
        else bad(new Error('サーバーに繋がらなかった。電波を確認してもう一度'));
      });
  }
  function viaGet(fallback) {
    var cb = '__rk' + uid();
    var el = document.createElement('script');
    var t = setTimeout(function () { clean(); if (fallback) viaPost(1); else bad(new Error('サーバーからの返事がない')); }, 25000);
    function clean() { clearTimeout(t); try { delete window[cb]; } catch (x) { window[cb] = undefined; } if (el.parentNode) el.parentNode.removeChild(el); }
    window[cb] = function (res) { clean(); if (res && res.ok) good(res.data); else bad(new Error((res && res.error) || '処理に失敗')); };
    el.src = API_URL + '?fn=' + encodeURIComponent(fn) + '&cb=' + cb + '&rid=' + rid + '&tk=' + encodeURIComponent(myTk()) + '&args=' + encodeURIComponent(JSON.stringify(args || []));
    el.onerror = function () { clean(); if (fallback) viaPost(1); else bad(new Error('サーバーに繋がらなかった')); };
    document.head.appendChild(el);
  }
  if (READS[fn]) viaGet(true); else viaPost(1);
}

/* 1件だけ差し替える（全件を読み直さない） */
function putItem(it) {
  if (!it || !it.ID) return;
  var i = S.items.findIndex(function (x) { return x.ID === it.ID; });
  if (it.ステータス === '取消') { if (i >= 0) S.items.splice(i, 1); }
  else if (i >= 0) S.items[i] = it; else S.items.unshift(it);
  if (S.cur && S.cur.ID === it.ID) S.cur = it;
}

function load(silent) {
  if (!silent) busy(true, '読み込み中');
  call('getAll', [S.me], function (d) {
    busy(false);
    if (d.needPin) { S.masters = d.masters || S.masters || {}; S.known = !!d.known; S.today = d.today; S.items = []; S.report = null; $('#rk-gate').innerHTML = pinScreen(d.hasPin); return; }
    S.owner = !!d.owner; S.boss = !!d.boss; S.report = null;
    S.items = d.items || []; S.masters = d.masters || {}; S.types = d.types || []; S.config = d.config || {};
    S.stats = d.stats || {}; S.requests = d.requests || []; S.today = d.today;
    S.role = d.role; S.job = d.job; S.canMoney = !!d.canMoney; S.admin = d.role === '管理者' && !!d.owner; S.known = !!d.known;
    S.canDelete = !!d.canDelete; S.canAssign = !!d.canAssign; S.deleted = d.deleted || []; S.ecoWait = d.ecoWait || 0;
    S.canCheck = !!d.canCheck; S.checkers = d.checkers || ['はち', 'ほーりー'];
    if (S.cur) S.cur = S.items.filter(function (x) { return x.ID === S.cur.ID; })[0] || S.cur;
    if (!S.me || !S.known) { S.view = 'who'; }
    render();
  }, function (e) {
    busy(false);
    root.querySelector('#rk-main').innerHTML = '<div class="rk-empty bad">読み込めなかった<br><small>' + esc(e.message) + '</small><br><br><button class="rk-btn" data-act="reload">もう一度読む</button></div>';
  });
}

/* ========== 型（モデル）と写真の枠 ========== */
function typeOf(brand, name) {
  for (var i = 0; i < S.types.length; i++) {
    var t = S.types[i];
    if (norm(t.型名) === norm(name) && (!brand || norm(t.ブランド) === norm(brand))) return t;
  }
  return null;
}
function slotsOf(it) { var t = typeOf(it.ブランド, it.型); return (t && t.枠 && t.枠.length) ? t.枠 : BEFORE; }
/* 必須ではないけど入れられる枠（数には入れない） */
var OPT_SLOTS = ['底面'];
function allSlots(it) { var s = slotsOf(it).slice(); OPT_SLOTS.forEach(function (x) { if (s.indexOf(x) < 0) s.push(x); }); return s; }
function photo(list_, slot) { for (var i = 0; i < (list_ || []).length; i++) if (list_[i].s === slot) return list_[i]; return null; }
function filledCount(list_, slots) { return slots.filter(function (s) { return photo(list_, s); }).length; }
function marksOf(it) { return Array.isArray(it.丸) ? it.丸 : []; }
function fixesOf(it) { return Array.isArray(it.直したところ) ? it.直したところ : []; }
function handoff(it) { return it.引き継ぎ && it.引き継ぎ.state === '待ち' ? it.引き継ぎ : null; }
function isMine(it) { return it.リペア担当 === S.me; }
function mon(it) { return !!it && (S.owner || it.仕入れ担当 === S.me || it.資金 === S.me || (!!it.持ち主 && it.持ち主 === S.me)); }
/* だれの商品か（空＝うちの商品。名前＝代理で仕入れた、その人の商品） */
function ownerSel(attr, v) {
  var names = (S.masters.担当 || []).slice(); if (v && names.indexOf(v) < 0) names.push(v);
  return '<select ' + attr + '><option value=""' + (!v ? ' selected' : '') + '>うちの商品（はちの在庫）</option>' + names.map(function (n) {
    return '<option value="' + esc(n) + '"' + (n === v ? ' selected' : '') + '>' + esc(n) + ' さんの商品</option>';
  }).join('') + '<option value="__add">＋ ほかの人の名前を入れる</option></select>';
}
function ownerCard(it) {
  if (!S.boss && !mon(it) && !it.持ち主 && !(it.ステータス === '仕入済' || it.ステータス === '購入済')) return '';
  var h = '<div class="rk-card"><label class="rk-f"><span>だれの商品？（代理で仕入れた商品は、持ち主を選ぶ）</span>' + ownerSel('data-field="持ち主"', it.持ち主) + '</label>';
  if (it.持ち主) h += '<label class="rk-f"><span>代行料（こっちがもらう金額・円）</span><input inputmode="numeric" data-field="代行料" value="' + esc(toN(it.代行料)) + '"></label>'
    + '<small style="color:var(--sub)">' + esc(it.持ち主) + ' さんの商品なので、うちの在庫と利益には入りません。売れたときの利益は ' + esc(it.持ち主) + ' さんの分として、まとめに別で出ます。</small>';
  return h + '</div>';
}
/* お金の欄を変えられるか。はち だけ。登録した本人は買ったばかりの間だけ仕入れ値などを直せる */
var MKEYS = ['仕入値', '想定売値', '査定額', '売却額', '手数料', '送料', '材料費', '仕入れ担当', '資金', 'リペア精算済', '仕入れ精算済', '資金精算済', 'リペア分け方', '持ち主', '代行料'];
function costEdit(it) { return !!it && (S.boss || S.owner || it.仕入れ担当 === S.me || it.資金 === S.me); }
function moneyEdit(it, k) {
  if (S.boss) return true;
  if (k === '仕入値' && costEdit(it)) return true;
  if (k === '持ち主' && (it.ステータス === '仕入済' || it.ステータス === '購入済')) return true;
  var early = (it.ステータス === '仕入済' || it.ステータス === '購入済') && (it.仕入れ担当 === S.me || it.資金 === S.me);
  return early && ['仕入値', '想定売値', '仕入れ担当', '資金', '持ち主'].indexOf(k) >= 0;
}
/* エコオクから取り込んだ写真（枠の名前が「エコ1」「エコ2」…） */
function ecoOf(it) { return (it.写真前 || []).filter(function (p) { return /^エコ\d+$/.test(p.s); }); }
function ecoCur(it, L) { var slots = allSlots(it); return (S.ecoSlot && slots.indexOf(S.ecoSlot) >= 0) ? S.ecoSlot : (slots.filter(function (s) { return !photo(L, s); })[0] || slots[0]); }
function ecoBox(it, put) {
  var E = ecoOf(it); if (!E.length) return '';
  var slots = allSlots(it), L = it.写真前 || [], cur = ecoCur(it, L);
  var h = '<div class="rk-card"><b style="font-size:14px">エコリングの写真（' + E.length + '枚）</b>';
  if (put) h += '<small style="color:var(--sub)">入れたい枠を選んでから写真を押すと、その枠に入ります。</small><div class="rk-chips">' + slots.map(function (s) {
    return '<button class="rk-chip' + (s === cur ? ' on' : '') + '" data-act="ecoSlot" data-v="' + esc(s) + '">' + (photo(L, s) ? '✓ ' : '') + esc(s) + '</button>';
  }).join('') + '</div>';
  else h += '<small style="color:var(--sub)">押すと大きく見られます</small>';
  h += '<div class="rk-grid">' + E.map(function (p) {
    return '<button class="rk-slot" data-act="' + (put ? 'ecoPut' : 'viewPhoto') + '" data-g="B" data-v="' + esc(p.s) + '"><img class="ph" loading="lazy" src="' + thumb(p.id, 300) + '" alt=""><span>' + esc(p.s) + '</span></button>';
  }).join('') + '</div>';
  if (put) h += '<button class="rk-btn o w" data-act="ecoAuto">空いている枠に、まだ使っていない写真を順番に入れる</button>';
  return h + '</div>';
}
function iDid(it) { return it.リペア担当 === S.me || String(it.リペア参加者 || '').split(',').map(function (x) { return x.trim(); }).indexOf(S.me) >= 0; }
var PREV = { '仕入済': '購入済', '未割当': '仕入済', '作業中': '未割当', '要検品': '作業中', '出品中': '要検品', '査定中': '出品中', '返送待ち': '査定中', '売却済': '出品中', '保留': '' };
function canRepair() { return S.admin || S.job === 'リペア' || S.job === '両方'; }
function canBuy() { return true; }   /* 商品の登録はみんなできる */
function overdue(it) { return it.期限日 && (it.ステータス === '作業中' || it.ステータス === '要検品') && dayDiff(S.today, it.期限日) < 0; }

/* ========== 取り分の計算（画面で先に見せる用。保存はサーバーが計算する） ========== */
function shares(o) {
  var sale = n0(o.売却額);
  var before = sale - n0(o.仕入値) - n0(o.材料費) - n0(o.手数料) - n0(o.送料);
  var rate = n0(S.config.報酬値) || 30;
  var rep = toN(o.リペア取り分) !== '' ? n0(o.リペア取り分) : (o.リペア担当 ? Math.max(0, Math.round(before * rate / 100)) : 0);
  var buy = toN(o.仕入れ取り分) !== '' ? n0(o.仕入れ取り分) : (o.仕入れ担当 ? (before < 0 ? Math.round(before) : Math.max(0, Math.round(before * BUY_RATE / 100))) : 0);
  var fund = toN(o.資金取り分) !== '' ? n0(o.資金取り分) : (o.資金 && FUND_SELF.indexOf(String(o.資金).trim()) < 0 ? Math.max(0, Math.round(before * FUND_RATE / 100)) : 0);
  var people = list(o.リペア参加者); if (o.リペア担当 && people.indexOf(o.リペア担当) < 0) people.push(o.リペア担当);
  var pct = {};
  list(o.リペア分け方).forEach(function (p) { var i = p.indexOf(':'); if (i > 0) pct[p.slice(0, i)] = n0(p.slice(i + 1)); });
  var useRule = Object.keys(pct).length > 0, used = 0;
  var parts = people.map(function (n, k) {
    var v = k === people.length - 1 ? rep - used : Math.round(rep * (useRule ? (pct[n] || 0) / 100 : 1 / people.length));
    used += v;
    return { name: n, yen: v, pct: useRule ? (pct[n] || 0) : Math.round(100 / people.length) };
  });
  return { before: before, rep: rep, buy: buy, fund: fund, parts: parts, left: before - rep - buy - fund };
}

/* ========== 画面の土台 ========== */
var CSS = [
':root{--navy:#1B2540;--navy2:#2B3B66;--gold:#C9A45C;--gray:#9CA3AF;--bg:#EEF1F6;--card:#fff;--ink:#111827;--sub:#4B5563;--line:#E5E7EB;--blue:#2457F5;--blue-l:#EEF2FF;--green:#047857;--green-l:#D1FAE5;--amber:#B45309;--amber-l:#FEF3C7;--red:#B91C1C;--red-l:#FEE2E2;--plum:#6D28D9;--plum-l:#EDE9FE;--mark:#F97316}',
'#rk-root{position:relative;min-height:100vh;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased;padding-bottom:0}',
'#rk-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}',
':where(#rk-root button,#rk-root input,#rk-root select,#rk-root textarea){font-family:inherit;font-size:16px;color:var(--ink)}',
'.rk-top{position:sticky;top:0;z-index:20;background:var(--navy);color:#fff;border-bottom:none;display:flex;align-items:center;gap:4px;padding:10px 12px 10px 16px;min-height:60px}',
'.rk-top h1{margin:0;font-size:19px;font-weight:900;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.rk-top .sub{font-size:12px;color:#C7CEDB}','.rk-top h1{color:#fff}','.rk-top .rk-icon{color:#fff}','.rk-top .rk-btn{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.25);color:#fff}',
'.rk-icon{width:44px;height:44px;border:none;background:transparent;display:flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;color:var(--ink);flex:none}',
'.rk-me{font-size:13px;font-weight:700;background:rgba(255,255,255,.14);color:#fff;padding:6px 12px;border-radius:999px;border:none;cursor:pointer}',
'.rk-main{padding:14px 16px;display:flex;flex-direction:column;gap:12px;max-width:640px;margin:0 auto}',
'.rk-card,.rk-item,.rk-task,.rk-kpi{box-shadow:0 1px 2px rgba(16,24,40,.06),0 4px 12px rgba(16,24,40,.05)}',
'.rk-card{background:#fff;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}',
'.rk-h2{margin:6px 0 0;font-size:15px;font-weight:900;display:flex;align-items:center;gap:8px}','.rk-h2::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--gold)}',
'.rk-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
'.rk-kpi{background:#fff;border-radius:14px;padding:10px 9px}.rk-kpi span{display:block;font-size:11px;color:var(--sub)}.rk-kpi b{font-size:clamp(13px,3.9vw,17px);letter-spacing:-.02em;font-weight:900;white-space:nowrap}',
'.rk-task{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:11px 14px;border:none;width:100%;text-align:left;cursor:pointer}',
'.rk-task .cnt{font-size:13px;font-weight:900;border-radius:999px;padding:3px 10px;white-space:nowrap;flex:none}',
'.rk-task .n{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;flex:none}',
'.rk-task b{display:block;font-size:15px}.rk-task small{display:block;font-size:12px;color:var(--sub);line-height:1.4}',
'.t-red{background:var(--red-l);color:var(--red)}.t-amber{background:var(--amber-l);color:var(--amber)}.t-blue{background:var(--blue-l);color:var(--blue)}.t-green{background:var(--green-l);color:var(--green)}.t-plum{background:var(--plum-l);color:var(--plum)}.t-gray{background:#F3F4F6;color:var(--sub)}.t-ink{background:#111827;color:#fff}',
'.rk-search{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:0 12px;height:46px;color:var(--sub)}',
'.rk-search input{border:none;outline:none;flex:1;background:transparent;min-width:0}',
'.rk-chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.rk-chips::-webkit-scrollbar{display:none}',
'.rk-chip{flex:none;border:1px solid var(--line);background:#fff;color:#374151;border-radius:999px;padding:7px 14px;font-size:13px!important;cursor:pointer;white-space:nowrap}',
'.rk-chip.on{background:var(--ink);border-color:var(--ink);color:#fff;font-weight:700}',
'.rk-hero{margin:-14px -16px 0;padding:4px 16px 18px;background:linear-gradient(180deg,var(--navy) 0%,var(--navy2) 100%);color:#fff;border-radius:0 0 24px 24px;display:flex;flex-direction:column;gap:12px}',
'.rk-hero .hi small{display:block;font-size:12px;color:#C7CEDB}.rk-hero .hi b{display:block;font-size:20px;font-weight:900;line-height:1.35}.rk-hero .hi span{display:inline-block;margin-top:6px;font-size:12px;font-weight:700;background:rgba(201,164,92,.22);color:#F3DFB4;border-radius:999px;padding:3px 10px}',
'.rk-hero .rk-kpi{box-shadow:none;color:var(--ink)}',
'.rk-ok{display:flex;align-items:center;gap:12px;font-size:14px;color:var(--sub)}.rk-ok i{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--green-l);color:var(--green);flex:none}',
'.rk-item{background:#fff;border-radius:14px;padding:12px;border-left:4px solid var(--gray);display:flex;flex-direction:column;gap:10px}',
'.rk-item .row{display:flex;gap:12px;cursor:pointer}',
'.rk-th{width:64px;height:64px;border-radius:10px;background:#E5E7EB;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--sub)}',
'.rk-item .meta{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
'.rk-item .top{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--sub)}',
'.rk-st{margin-left:auto;font-size:11px;font-weight:700;border-radius:6px;padding:2px 8px;white-space:nowrap}',
'.rk-item .name{font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.rk-item .money{font-size:12px;color:#374151}.rk-warn{font-size:12px;color:var(--red);font-weight:700}',
'.rk-btn{height:46px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:15px!important;font-weight:700;cursor:pointer;padding:0 14px;display:inline-flex;align-items:center;justify-content:center;gap:6px}',
'.rk-btn.p{background:var(--blue);border-color:var(--blue);color:#fff}.rk-btn.g{background:var(--green);border-color:var(--green);color:#fff}.rk-btn.a{background:var(--amber);border-color:var(--amber);color:#fff}.rk-btn.k{background:var(--ink);border-color:var(--ink);color:#fff}.rk-btn.o{border-color:var(--blue);color:var(--blue)}.rk-btn.d{color:var(--red);border-color:#F3C4C4}',
'.rk-btn[disabled]{background:#E5E7EB!important;border-color:#E5E7EB!important;color:#6B7280!important;cursor:default}',
'.rk-btn.w{width:100%}.rk-btn.big{height:52px;font-size:16px!important;font-weight:900;border-radius:12px}',
'.rk-foot{position:fixed;left:0;right:0;bottom:0;z-index:26;box-shadow:0 -4px 16px rgba(16,24,40,.08)}',
'.rk-foot .rk-bar{position:static;padding-bottom:10px}',
'.rk-nav{background:#fff;border-top:1px solid var(--line);display:flex;padding:4px 8px calc(8px + env(safe-area-inset-bottom))}',
'.rk-nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;border:none;background:none;color:var(--sub);font-size:11px!important;cursor:pointer}',
'.rk-nav button .pill{display:flex;align-items:center;justify-content:center;width:56px;height:30px;border-radius:999px}',
'.rk-nav button.on{color:var(--navy);font-weight:900}.rk-nav button.on .pill{background:#E3E8F4}',
'.rk-bar{position:fixed;left:0;right:0;bottom:0;z-index:26;background:#fff;border-top:1px solid var(--line);padding:10px 16px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px}',
'.rk-bar .need{font-size:12px;color:var(--red);font-weight:700;text-align:center}',
'.rk-bar .two{display:flex;gap:8px}.rk-bar .two>*{flex:1}',
'.rk-steps{display:flex;gap:3px;list-style:none;margin:0;padding:0}',
'.rk-steps li{flex:1;text-align:center;font-size:10.5px;padding:5px 0;border-radius:6px;background:#E5E7EB;color:var(--sub);white-space:nowrap;overflow:hidden}',
'.rk-steps li.done{background:var(--blue);color:#fff}.rk-steps li.now{background:var(--ink);color:#fff;font-weight:900}',
'.rk-next small{font-size:12px;color:var(--blue);font-weight:700}.rk-next h2{margin:0;font-size:18px;font-weight:900}.rk-next p{margin:0;font-size:13px;color:#374151}',
'.rk-f{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.rk-f>span{font-size:12px;color:#374151;font-weight:500}',
'.rk-f input,.rk-f select,.rk-f textarea{height:46px;border:1px solid #D1D5DB;border-radius:10px;padding:0 12px;background:#fff;width:100%}',
'.rk-f textarea{height:auto;min-height:80px;padding:10px 12px;resize:vertical}',
'.rk-two{display:flex;gap:10px}',
'.rk-price{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:#374151;margin-top:2px}.rk-price b{font-size:16px;color:#111827;font-weight:900}.rk-price small{color:var(--sub);font-size:11px}',
'.rk-bk{background:#fff;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px}',
'.rk-bk .ttl{display:flex;gap:8px;align-items:flex-start}.rk-bk .ttl b{font-size:16px;flex:1;line-height:1.35}.rk-bk .ttl small{color:var(--sub);font-size:12px}',
'.rk-bk .flow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px}',
'.rk-bk .rk{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;padding:0 8px;border-radius:8px;font-weight:900;font-size:15px;background:#F3F4F6;color:#111827}',
'.rk-bk .rk.up{background:#DCFCE7;color:#166534}.rk-bk .rk.none{background:#FEF3C7;color:#92400E;font-size:12px;font-weight:700}',
'.rk-bk .money{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.rk-bk .money div{background:#F9FAFB;border-radius:10px;padding:8px}.rk-bk .money span{display:block;font-size:11px;color:var(--sub)}.rk-bk .money b{font-size:15px}',
'.rk-bk .grp{display:flex;flex-direction:column;gap:4px}.rk-bk .grp>span{font-size:12px;font-weight:700;color:#374151}',
'.rk-bk .strip{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.rk-bk .strip button{flex:none;border:none;padding:0;background:none;cursor:pointer}.rk-bk .strip img{width:92px;height:92px;object-fit:cover;border-radius:9px;background:#F3F4F6;display:block}',
'.rk-bk .none{font-size:12px;color:var(--sub)}.rk-bk .edit{display:flex;gap:8px}.rk-bk .edit label{flex:1}',
'.rk-bsum{background:#fff;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;font-size:13px}.rk-bsum table{width:100%;border-collapse:collapse}.rk-bsum td,.rk-bsum th{padding:5px 4px;border-bottom:1px solid var(--line);text-align:right}.rk-bsum td:first-child,.rk-bsum th:first-child{text-align:left}',
'.rk-addbtn{height:56px;font-size:17px!important;gap:8px;box-shadow:0 4px 12px rgba(37,99,235,.25)}',
'.rk-guide{background:#EEF4FF;border:1px solid #C7D7FE;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px}.rk-guide b{font-size:15px}.rk-guide span{font-size:13px;color:#374151}',
'.rk-step .sh{display:flex;align-items:center;gap:10px}.rk-step .sh i{width:28px;height:28px;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:14px;flex:none}.rk-step .sh b{font-size:16px;flex:1}.rk-step .sh em{font-style:normal;font-size:11px;font-weight:700;color:var(--red);background:#FEE2E2;border-radius:999px;padding:2px 8px}',
'.rk-step small{font-size:12px;color:var(--sub)}.rk-step input,.rk-step select{font-size:17px!important;height:48px}',
'.rk-step.ok .sh i{background:var(--green)}.rk-step.ok .sh em{color:var(--green);background:var(--green-l)}.rk-step.ok{border:1px solid #BBF7D0}',
'.rk-step.flash{box-shadow:0 0 0 3px var(--red)!important}',
'.rk-chips.wrap{flex-wrap:wrap;overflow:visible}',
'.rk-opt summary{font-weight:700;font-size:14px;cursor:pointer;display:flex;flex-direction:column;gap:2px}.rk-opt summary small{font-weight:400;color:var(--sub);font-size:12px}.rk-opt[open]{gap:10px}',
'.rk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}',
'.rk-slot{border:none;background:none;padding:0;display:flex;flex-direction:column;gap:3px;cursor:pointer;position:relative}',
'.rk-slot .ph{display:block;width:100%;aspect-ratio:1;border-radius:9px;background:#F9FAFB;border:1.5px dashed #9CA3AF;object-fit:cover}',
'.rk-slot img.ph{border:2px solid var(--green)}.rk-slot.sel .ph{outline:3px solid var(--blue);outline-offset:1px}',
'.rk-slot span{font-size:11px;color:#374151;text-align:center;line-height:1.3}',
'.rk-slot .tag{position:absolute;left:3px;right:3px;bottom:20px;background:rgba(4,120,87,.92);color:#fff;font-size:10px;font-weight:700;border-radius:4px;padding:1px 3px;text-align:center}',
'.rk-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
'.rk-pill{height:44px;border-radius:10px;border:1px solid #D1D5DB;background:#fff;font-size:14px!important;cursor:pointer}',
'.rk-pill.on{background:var(--green);border-color:var(--green);color:#fff;font-weight:700}',
'.rk-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}',
'.rk-res button{height:40px;border-radius:9px;border:1px solid #D1D5DB;background:#fff;font-size:13px!important;cursor:pointer}',
'.rk-res button.ok.on{background:var(--green-l);border:2px solid var(--green);color:var(--green);font-weight:900}',
'.rk-res button.mid.on{background:var(--amber-l);border:2px solid var(--amber);color:var(--amber);font-weight:900}',
'.rk-res button.ng.on{background:var(--red-l);border:2px solid var(--red);color:var(--red);font-weight:900}',
'.rk-tag{font-size:12px!important;border-radius:999px;padding:5px 11px;border:1px dashed #9CA3AF;background:#fff;color:#374151;cursor:pointer}',
'.rk-tag.on{background:var(--blue-l);border:1px solid var(--blue-l);color:#1E3A8A;font-weight:700}',
'.rk-num{width:26px;height:26px;border-radius:50%;background:var(--mark);color:#fff;font-size:13px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;flex:none}',
'.rk-canvas{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#CBD5E1;touch-action:manipulation}',
'.rk-canvas img{display:block;width:100%;user-select:none;-webkit-user-drag:none;pointer-events:none}',
'.rk-circ{position:absolute;border-radius:50%;border:3px solid var(--mark);box-shadow:0 0 0 2px #fff;transform:translate(-50%,-50%);pointer-events:none}',
'.rk-circ i{position:absolute;top:-12px;left:-12px;width:24px;height:24px;border-radius:50%;background:var(--mark);color:#fff;font-size:12px;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center;border:2px solid #fff}',
'.rk-circ.sel{border-color:var(--blue)}.rk-circ.sel i{background:var(--blue)}',
'.rk-cmp{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#E2E8F0}',
'.rk-cmp img{display:block;width:100%}.rk-cmp .bf{position:absolute;inset:0}.rk-cmp .bf img{width:100%;height:100%;object-fit:cover}',
'.rk-cmp .line{position:absolute;top:0;bottom:0;width:4px;background:#fff;transform:translateX(-2px);pointer-events:none}',
'.rk-cmp .lb{position:absolute;top:10px;font-size:12px;font-weight:700;border-radius:6px;padding:3px 10px;color:#fff}',
'.rk-crop{aspect-ratio:1;border-radius:8px;background-color:#E5E7EB;background-repeat:no-repeat;position:relative}',
'.rk-crop:after{content:"";position:absolute;inset:18%;border-radius:50%;border:3px solid var(--mark)}',
'.rk-ov{position:fixed;inset:0;z-index:40;background:var(--bg);overflow-y:auto;padding-bottom:110px}',
'.rk-sheet-bg{position:fixed;inset:0;z-index:45;background:rgba(17,24,39,.45)}',
'.rk-sheet{position:fixed;left:0;right:0;bottom:0;z-index:46;background:#fff;border-radius:20px 20px 0 0;padding:10px 18px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px;max-height:92vh;overflow-y:auto}',
'.rk-x{position:absolute;top:6px;right:6px;z-index:2;background:#F3F4F6!important}',
'.rk-sheet .grab{width:40px;height:4px;border-radius:2px;background:#D1D5DB;align-self:center}',
'.rk-cam{position:fixed;inset:0;z-index:60;background:#0B0F19;color:#fff;display:flex;flex-direction:column}',
'.rk-cam .vw{position:relative;flex:1;margin:4px 12px 0;border-radius:14px;overflow:hidden;background:#111}',
'.rk-cam video,.rk-cam .ghost{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
'.rk-cam .ghost{opacity:.3;pointer-events:none}',
'.rk-cam .hint{position:absolute;left:12px;right:12px;top:12px;background:rgba(0,0,0,.6);border-radius:8px;padding:8px 10px;font-size:13px}',
'.rk-cam .ctl{display:flex;align-items:center;justify-content:space-between;padding:14px 28px calc(22px + env(safe-area-inset-bottom))}',
'.rk-cam .shut{width:76px;height:76px;border-radius:50%;border:5px solid #fff;background:#fff;box-shadow:inset 0 0 0 4px #0B0F19;cursor:pointer}',
'.rk-cam .sm{width:60px;height:52px;border-radius:12px;border:1px solid #4B5563;background:#111827;color:#fff;font-size:12px!important;cursor:pointer}',
'.rk-sum{background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px}',
'.rk-sum b{font-size:13px;color:var(--green)}.rk-sum textarea{border:1px solid #BBF7D0;border-radius:10px;padding:10px;min-height:90px;background:#fff;line-height:1.65}',
'.rk-calc{background:#F9FAFB;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:5px;font-size:14px}',
'.rk-calc div{display:flex;justify-content:space-between;gap:8px}.rk-calc span{color:#374151}',
'.rk-info{border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.55}',
'.rk-empty{text-align:center;color:var(--sub);padding:48px 20px}.rk-empty.bad{color:var(--red)}',
'.rk-log{font-size:13px;border-top:1px solid var(--line);padding:8px 0}.rk-log span{display:block;font-size:11px;color:var(--sub)}',
'.rk-pick{position:fixed;inset:0;z-index:70;background:var(--bg);display:flex;flex-direction:column;justify-content:center;padding:28px 22px;gap:10px;overflow-y:auto}',
'.rk-pick .backrow{position:absolute;top:12px;left:8px}','.rk-pick{justify-content:flex-start;padding-top:64px}',
'.rk-pick h3{font-size:22px;margin:0}.rk-pick p{font-size:13px;color:var(--sub);margin:0 0 8px}',
'.rk-pick .names{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
'.rk-nm{position:relative;display:flex;flex-direction:column;gap:4px}.rk-nm>.rk-btn{width:100%}',
'.rk-nx{position:absolute;top:-6px;right:-6px;width:26px;height:26px;border-radius:50%;border:none;background:var(--red);color:#fff!important;font-size:16px;font-weight:900;line-height:26px;padding:0;cursor:pointer}',
'.rk-nk{border:none;background:none;color:var(--red)!important;font-size:12px;text-decoration:underline;cursor:pointer;padding:0}',
'.rk-dlgbg{position:fixed;inset:0;z-index:85;background:rgba(17,24,39,.55);display:flex;align-items:center;justify-content:center;padding:20px}',
'.rk-dlgbox{background:#fff;border-radius:16px;padding:18px;width:100%;max-width:420px;display:flex;flex-direction:column;gap:14px;box-shadow:0 10px 30px rgba(0,0,0,.25)}',
'.rk-dlgbox p{margin:0;font-size:15px;line-height:1.6;color:#111827;white-space:normal}.rk-dlgbox input{height:48px;border:1px solid #D1D5DB;border-radius:10px;padding:0 12px;font-size:16px;width:100%;box-sizing:border-box}',
'.rk-btn[aria-disabled="true"]{background:#E5E7EB!important;border-color:#E5E7EB!important;color:#6B7280!important}',
'.rk-busy{position:fixed;inset:0;z-index:90;background:rgba(243,244,246,.7);display:none;align-items:center;justify-content:center}',
'.rk-busy.on{display:flex}.rk-busy div{background:#fff;border-radius:12px;padding:14px 20px;font-size:14px;color:var(--sub);box-shadow:0 4px 16px rgba(0,0,0,.12)}',
'.rk-toast{position:fixed;left:16px;right:16px;bottom:100px;z-index:95;background:#111827;color:#fff;border-radius:12px;padding:12px 14px;font-size:14px;opacity:0;pointer-events:none;transition:opacity .2s;text-align:center}',
'.rk-toast.on{opacity:1}.rk-toast.bad{background:var(--red)}',
'.rk-opt{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:52px;padding:8px 14px;border:none;border-bottom:1px solid #F3F4F6;background:#fff;text-align:left;cursor:pointer}',
'.rk-opt b{font-size:15px}.rk-opt small{display:block;font-size:12px;color:var(--sub)}',
'.rk-range{width:100%;accent-color:var(--blue)}',
'.rk-pay{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #F3F4F6}',
'.rk-pay .who{flex:1;min-width:0}.rk-pay .who b{display:block;font-size:15px}.rk-pay .who small{font-size:12px;color:var(--sub)}',
'@media (min-width:700px){.rk-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}'
].join('\n');

function shell() {
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  root = document.getElementById('rk-root');
  if (!root) { root = document.createElement('div'); root.id = 'rk-root'; document.body.appendChild(root); }
  root.innerHTML = '<div id="rk-top"></div><main id="rk-main" class="rk-main"></main><div id="rk-bottom"></div>'
    + '<div id="rk-ov"></div><div id="rk-cam"></div><div id="rk-gate"></div>'
    + '<input type="file" id="rk-file" accept="image/*" style="position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0">'
    + '<input type="file" id="rk-files" accept="image/*" multiple style="display:none">'
    + '<div id="rk-busy" class="rk-busy"><div id="rk-busy-t">通信中</div></div><div id="rk-toast" class="rk-toast"></div>';
  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  root.addEventListener('compositionstart', function () { S._ime = true; });
  root.addEventListener('compositionend', function (e) { S._ime = false; var t = e.target; setTimeout(function () { onInput({ target: t }); }, 0); });
  root.addEventListener('focusout', function () { setTimeout(function () { if (S._pend && !S._ime && !isField(document.activeElement)) { S._keepScroll = window.scrollY; render(); } }, 400); });
  root.addEventListener('change', onChange);
  root.addEventListener('keydown', function (e) { if (e.target && e.target.id === 'rk-dlgin' && e.key === 'Enter' && !e.isComposing && !S._ime) { e.preventDefault(); H.dlgOk(); } });
  /* 押せないボタンをなくす：灰色のボタンも押せるようにして、押したら「あと何が要るか」を出す */
  try { new MutationObserver(function () { undisable(); }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] }); } catch (x) {}
  $('#rk-file').addEventListener('change', onFile);
  $('#rk-files').addEventListener('change', onFiles);
}

/* ========== 合言葉と名前 ========== */
function gate() {
  var ok = store('pwOK') === '1';
  if (ok) { S.me = store('actor') || ''; load(); return; }
  $('#rk-gate').innerHTML = '<div class="rk-pick"><h3>リペア＆仕入れ管理</h3><p>合言葉を入れてください。一度入れれば、この端末では次から聞かれません。</p>'
    + '<label class="rk-f"><span>合言葉</span><input id="rk-pw" type="password" autocomplete="off"></label>'
    + '<div id="rk-pwng" class="rk-warn" style="display:none">合言葉がちがいます</div>'
    + '<button class="rk-btn p big w" data-act="pw">中に入る</button></div>';
}
function pinScreen(has) {
  return '<div class="rk-pick"><h3>' + esc(S.me) + 'さんのパスワード</h3>'
    + '<p>' + (has ? 'この名前は全体の金額まで見られるので、パスワードが必要です。' : 'はじめてなので、パスワードを決めてください（4文字以上）。次からはこれを入れます。') + '</p>'
    + '<label class="rk-f"><span>パスワード</span><input id="rk-pin" type="password" autocomplete="current-password"></label>'
    + '<button class="rk-btn p big w" data-act="pinGo">' + (has ? '中に入る' : 'このパスワードに決める') + '</button>'
    + '<button class="rk-btn w" data-act="pinOther">別の名前にする</button></div>';
}
function whoScreen() {
  var names = (S.masters.担当 || []);
  var bk = (S.me && S.known) ? '<button class="rk-btn backrow" data-act="whoBack">' + ico('back', 18) + 'もどる</button>' : '';
  return '<div class="rk-pick">' + bk + '<h3>あなたはだれですか？</h3><p>名前を選ぶと、あなたの仕事だけが出ます。名前がなければ追加してください。</p>'
    + '<div class="names">' + names.map(function (n) {
      var own = ['はち', 'ほーりー', '檜山大喜', 'かごしま'].indexOf(n) >= 0, mgr = S.owner || S.canDelete;
      var x = (mgr && !own && n !== S.me) ? '<button class="rk-nx" data-act="rmName" data-v="' + esc(n) + '" aria-label="' + esc(n) + 'を消す">×</button>' : '';
      var key = (S.owner && own && n !== S.me) ? '<button class="rk-nk" data-act="rmPin" data-v="' + esc(n) + '">パスワードを消す</button>' : '';
      if (mgr && !own) key += '<button class="rk-nk" style="color:var(--blue)!important" data-act="renName" data-v="' + esc(n) + '">名前を変える</button>';
      return '<div class="rk-nm"><button class="rk-btn" data-act="pickMe" data-v="' + esc(n) + '">' + esc(n) + '</button>' + x + key + '</div>';
    }).join('') + '</div>'
    + '<button class="rk-btn o w" data-act="addMe">名前がないので追加する</button></div>';
}

/* ========== 描画 ========== */
var FKEYS = ['data-in', 'data-field', 'data-draft', 'data-sold', 'data-pause', 'data-rej', 'id'];
function isField(el) { return !!el && root.contains(el) && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && el.type !== 'file'; }
function isTyping(el) { return isField(el) && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !/^(checkbox|radio|date|button|submit|range|color)$/.test(el.type))); }
function fieldSel(el) { for (var i = 0; i < FKEYS.length; i++) { var v = el.getAttribute(FKEYS[i]); if (v) return '[' + FKEYS[i] + '="' + String(v).replace(/"/g, '\\"') + '"]'; } return ''; }
/* 打っている最中なら作り直しを後回しにする（欄を離れたときにまとめて反映） */
function softRender() { if (S._ime || isTyping(document.activeElement)) { S._pend = true; return; } S._keepScroll = window.scrollY; render(); }
function render() {
  var ae = document.activeElement, keep = null;
  if (isField(ae)) { var fs = fieldSel(ae); if (fs) { keep = { sel: fs, v: ae.value, a: null, b: null }; try { keep.a = ae.selectionStart; keep.b = ae.selectionEnd; } catch (x) {} } }
  S._pend = false;
  renderCore();
  if (keep) {
    var ne = null; try { ne = root.querySelector(keep.sel); } catch (x) {}
    if (ne && ne !== ae) {
      if (isTyping(ne) && ne.value !== keep.v) ne.value = keep.v;
      try { ne.focus({ preventScroll: true }); } catch (x) { ne.focus(); }
      if (keep.a !== null && isTyping(ne)) { try { ne.setSelectionRange(keep.a, keep.b); } catch (x) {} }
    }
  }
}
function renderCore() {
  if (S.view === 'who') {
    $('#rk-gate').innerHTML = whoScreen();
    return;
  }
  $('#rk-gate').innerHTML = '';
  var v = S.view;
  if (v === 'home') renderHome();
  else if (v === 'list') renderList();
  else if (v === 'item') renderItem();
  else if (v === 'summary') renderSummary();
  else if (v === 'new') renderNew();
  else if (v === 'eco') renderEco();
  else if (v === 'book') renderBook();
  else if (v === 'take') renderTake();
  renderOv();
  var fc = $('#rk-bottom').firstElementChild; $('#rk-main').style.paddingBottom = ((fc ? fc.offsetHeight : 0) + 20) + 'px';
  window.scrollTo(0, S._keepScroll || 0);
  S._keepScroll = 0;
}

function topBar(title, back, right) {
  $('#rk-top').innerHTML = '<header class="rk-top">' + (back ? '<button class="rk-icon" data-act="back" aria-label="もどる">' + ico('back', 24) + '</button>' : '')
    + '<h1>' + title + '</h1>' + (right || '') + '</header>';
}
function navBar(active) { foot(active, ''); }
function foot(active, bar) {
  $('#rk-bottom').innerHTML = '<div class="rk-foot">' + (bar ? '<div class="rk-bar">' + bar + '</div>' : '') + navHtml(active) + '</div>';
}
function navHtml(active) {
  var b = [['home', 'ホーム', 'home'], ['list', '一覧', 'list']];
  if (canBuy()) b.push(['new', '登録', 'plus']);
  b.push(['summary', S.owner ? 'まとめ' : '自分の分', 'chart']);
  return '<nav class="rk-nav">' + b.map(function (x) {
    return '<button class="' + (x[0] === active ? 'on' : '') + '" data-act="go" data-v="' + x[0] + '"><i class="pill">' + ico(x[2]) + '</i><span>' + x[1] + '</span></button>';
  }).join('') + '</nav>';
}
function meBtn() { return '<button class="rk-icon" data-act="reload" aria-label="読み直す">' + ico('refresh', 20) + '</button><button class="rk-me" data-act="changeMe">' + esc(S.me || '未設定') + '</button>'; }

/* ---------- ホーム ---------- */
function tasks() {
  var it = S.items, me = S.me, T = [];
  function add(key, tone, label, arr, sub) { if (arr.length) T.push({ key: key, tone: tone, label: label, n: arr.length, sub: sub }); }
  var over = it.filter(function (x) { return overdue(x) && (S.admin || isMine(x)); });
  add('over', 'red', '期限すぎ', over, over.slice(0, 2).map(function (x) { return x.ID + ' ' + (x.型 || x.商品名) + (mon(x) ? '（仕入れ ' + yen(x.仕入値) + '）' : ''); }).join('、'));
  var cont = it.filter(function (x) { return handoff(x); });
  if (canRepair()) add('cont', 'amber', '続きの仕事', cont, '途中まで終わった仕事。先に受けた人が続きをやる');
  if (S.canCheck) add('insp', 'blue', '仕上がりの確認待ち', it.filter(function (x) { return x.ステータス === '要検品' && (S.boss || !iDid(x)); }), 'OKか、やり直しかを決める（自分が直した商品はほかの人が確認）');
  if (canRepair()) {
    add('mine', 'amber', '自分のリペア中', it.filter(function (x) { return x.ステータス === '作業中' && isMine(x) && !handoff(x); }), '直したあとの写真と、直したところを入れる');
    add('pool', 'plum', '受けられる仕事', it.filter(function (x) { return x.ステータス === '未割当' && (!x.リペア担当 || isMine(x)); }), '受けたら4日が期限（目安3日）');
  }
  if (canBuy()) {
    add('nophoto', 'green', '届いたのに写真がまだ', it.filter(function (x) { return x.ステータス === '仕入済' || x.ステータス === '購入済'; }), '直す前の写真と、直すところの丸');
  }
  if (S.boss) add('selling', 'green', '販売中', it.filter(function (x) { return stageOf(x.ステータス) === 5; }), '売れたら「売れた」を押して売値を入れる');
  return T;
}
function filterItems(key) {
  var it = S.items;
  var F = {
    all: function () { return true; },
    over: function (x) { return overdue(x) && (S.admin || isMine(x)); },
    cont: function (x) { return !!handoff(x); },
    insp: function (x) { return x.ステータス === '要検品'; },
    mine: function (x) { return x.ステータス === '作業中' && isMine(x) && !handoff(x); },
    pool: function (x) { return x.ステータス === '未割当' && (!x.リペア担当 || isMine(x)); },
    coming: function (x) { return x.ステータス === '購入済'; },
    nophoto: function (x) { return x.ステータス === '仕入済' || x.ステータス === '購入済'; },
    arrived: function (x) { return FLOW_OF[x.ステータス] === 0; },
    s_要検品: function (x) { return x.ステータス === '要検品'; },
    selling: function (x) { return stageOf(x.ステータス) === 5; },
    s_未割当: function (x) { return x.ステータス === '未割当'; },
    s_作業中: function (x) { return x.ステータス === '作業中'; },
    s_売却済: function (x) { return x.ステータス === '売却済'; }
  };
  var f = F[key] || F.all;
  var q = norm(S.q);
  return it.filter(function (x) {
    if (!f(x)) return false;
    if (!q) return true;
    return norm([x.ID, x.ブランド, x.型, x.商品名, x.リペア担当, x.仕入れ担当].join(' ')).indexOf(q) >= 0;
  });
}
function renderHome() {
  topBar('リペア管理', false, meBtn());
  navBar('home');
  var T = tasks();
  var dt = new Date(String(S.today || '') + 'T00:00:00'), wd = '日月火水木金土'.charAt(dt.getDay());
  var hr = new Date().getHours(), hello = hr < 11 ? 'おはようございます' : 'おつかれさまです';
  var cnt = T.reduce(function (a, t) { return a + t.n; }, 0);
  var h = '<section class="rk-hero"><div class="hi"><small>' + (isNaN(dt) ? '' : (dt.getMonth() + 1) + '月' + dt.getDate() + '日（' + wd + '）') + '</small><b>' + esc(S.me || '') + 'さん、' + hello + '</b><span>' + (cnt ? '今日やること ' + cnt + '件' : '今やることはありません') + '</span></div>';
  if (!S.owner) {
    var p = S.stats || {};
    h += '<div class="rk-kpis"><div class="rk-kpi"><span>今月の自分の取り分</span><b style="color:var(--green)">' + yen(p.今月取り分 || 0) + '</b></div>'
      + '<div class="rk-kpi"><span>まだもらっていない</span><b style="color:var(--amber)">' + yen(p.未精算 || 0) + '</b></div>'
      + '<div class="rk-kpi"><span>手元の商品</span><b>' + (p.手元件数 || 0) + '件</b></div></div>';
  } else {
    var s = S.stats || {};
    h += '<div class="rk-kpis"><div class="rk-kpi"><span>今月の利益</span><b style="color:var(--green)">' + yen(s.今月利益) + '</b></div>'
      + '<div class="rk-kpi"><span>在庫の金額</span><b>' + yen(s.在庫原価) + '</b></div>'
      + '<div class="rk-kpi"><span>未精算</span><b style="color:var(--amber)">' + yen(s.未精算) + '</b></div></div>';
  }
  h += '</section>';
  var DS = S.owner && S.stats && S.stats.代理;
  if (DS && DS.件数) h += '<div class="rk-info t-blue"><b>ほかの人の商品（代理で仕入れ）' + DS.件数 + '件</b><br>手元・販売中 ' + DS.在庫件数 + '件・代行料 ' + yen(DS.代行料) + '（今月 ' + yen(DS.今月代行料) + '）・持ち主の利益 ' + yen(DS.持ち主利益) + '<br><small>うちの在庫・利益には入れていません</small></div>';
  h += '<button class="rk-btn p big w rk-addbtn" data-act="go" data-v="new">' + ico('plus', 22) + '買った商品を登録する</button>';
  var ntake = S.items.filter(isTake).length;
  h += '<button class="rk-task" data-act="go" data-v="take"><span class="n t-blue">' + ico('list', 22) + '</span><span style="flex:1;min-width:0"><b>買取店に持っていく商品</b><small>持っていく商品を選ぶ・写真で確認・一覧の文をコピー・持っていったにする</small></span><span class="cnt t-blue">' + ntake + '件</span><span style="color:#6B7280;font-size:22px" aria-hidden="true">›</span></button>';
  h += '<label class="rk-search">' + ico('search', 20) + '<input data-in="q" placeholder="ブランド・モデル・IDで探す" value="' + esc(S.q) + '" aria-label="探す"></label>';
  if (S.admin && S.requests.length) {
    h += '<div class="rk-info t-blue"><b>モデルの登録依頼 ' + S.requests.length + '件</b><br>' + S.requests.slice(-3).map(function (r) { return esc(r.by + '：' + r.brand + ' ' + r.name); }).join('<br>') + '<br><button class="rk-btn o" style="margin-top:8px" data-act="openModelReq">登録する</button></div>';
  }
  if (S.owner) {
    var nsold = S.items.filter(function (x) { return x.ステータス === '売却済'; }).length;
    h += '<button class="rk-task" data-act="openBook"><span class="n t-green">' + ico('chart', 22) + '</span><span style="flex:1;min-width:0"><b>売れた商品のビフォーアフター</b><small>仕入れた時の状態と写真 → 直したあと → いくらで売れて、いくら残ったか</small></span><span class="cnt t-green">' + nsold + '件</span><span style="color:#6B7280;font-size:22px" aria-hidden="true">›</span></button>';
  }
  if (S.canDelete) {
    var sim = similarGroups();
    h += '<button class="rk-task" data-act="openClean"><span class="n t-gray">' + ico('broom', 22) + '</span><span style="flex:1;min-width:0"><b>名前・モデルの整理と削除</b><small>'
      + (sim.length ? '似ている名前が ' + sim.length + ' 組あります。まとめられます' : '間違えた名前・重複・仕入れていない商品を消す') + '</small></span>' + (sim.length ? '<span class="cnt t-gray">' + sim.length + '組</span>' : '') + '<span style="color:#6B7280;font-size:22px" aria-hidden="true">›</span></button>';
  }
  h += '<h2 class="rk-h2">今日やること</h2>';
  if (!T.length) h += '<div class="rk-card rk-ok"><i>' + ico('check', 24) + '</i><span><b style="color:var(--ink)">今やることはありません</b><br>新しい仕事が来たらここに出ます</span></div>';
  var TI = { over: 'clock', cont: 'relay', insp: 'eye', mine: 'tool', pool: 'inbox', nophoto: 'cam', selling: 'tag' };
  T.forEach(function (t) {
    h += '<button class="rk-task" data-act="filter" data-v="' + t.key + '"><span class="n t-' + t.tone + '">' + ico(TI[t.key] || 'list', 22) + '</span><span style="flex:1;min-width:0"><b>' + t.label + '</b><small>' + esc(t.sub || '') + '</small></span><span class="cnt t-' + t.tone + '">' + t.n + '件</span><span style="color:#6B7280;font-size:22px" aria-hidden="true">›</span></button>';
  });
  if (S.q) {
    h += '<h2 class="rk-h2">「' + esc(S.q) + '」の結果</h2>' + filterItems('all').slice(0, 30).map(itemCard).join('');
  }
  $('#rk-main').innerHTML = h;
}

/* ---------- 一覧 ---------- */
var CHIPS = [['all', 'すべて'], ['arrived', '届いた'], ['s_作業中', 'リペア中'], ['s_要検品', '確認'], ['selling', '販売'], ['s_売却済', '売れた'], ['cont', '続き'], ['over', '期限すぎ']];
function renderList() {
  topBar('一覧', false, meBtn());
  navBar('list');
  var items = filterItems(S.filter);
  var h = '<label class="rk-search">' + ico('search', 20) + '<input data-in="q" placeholder="ブランド・モデル・IDで探す" value="' + esc(S.q) + '" aria-label="探す"></label>';
  h += '<div class="rk-chips">' + CHIPS.filter(function (c) { return S.canMoney || ['selling', 's_売却済'].indexOf(c[0]) < 0; }).map(function (c) {
    var n = filterItems(c[0]).length;
    return '<button class="rk-chip' + (S.filter === c[0] ? ' on' : '') + '" data-act="chip" data-v="' + c[0] + '">' + c[1] + ' ' + n + '</button>';
  }).join('') + '</div>';
  h += items.length ? items.map(itemCard).join('') : '<div class="rk-empty">ここには何もありません</div>';
  $('#rk-main').innerHTML = h;
}
function primaryAction(x) {
  var st = x.ステータス, ho = handoff(x);
  if (ho && canRepair()) return ['takeOver', ho.by === S.me ? '続きをやる' : '続きを受ける', 'a'];
  if ((st === '購入済' || st === '仕入済') && canBuy()) return ['open', '写真を撮る', 'p'];
  if (st === '未割当' && canRepair() && (!x.リペア担当 || isMine(x))) return ['claim', 'この仕事を受ける', 'p'];
  if (st === '作業中' && isMine(x)) return ['open', '作業を記録する', 'a'];
  if (st === '要検品' && S.canCheck && (S.boss || !iDid(x))) return ['open', '仕上がりを確認する', 'p'];
  if (stageOf(st) === 5 && S.boss) return ['sold', '売れた', 'g'];
  return null;
}
/* 売値：売れた値段 → 買取の査定額 → 予想の売値 の順に出す */
function sellPrice(x) {
  if (x.ステータス === '売却済' && toN(x.売却額) !== '') return [n0(x.売却額), '売れた'];
  if (toN(x.査定額) !== '') return [n0(x.査定額), '査定'];
  if (toN(x.想定売値) !== '') return [n0(x.想定売値), '予想'];
  return ['', ''];
}
function priceLine(x) {
  var sp = sellPrice(x);
  return '<div class="rk-price"><span>仕入れ <b>' + (toN(x.仕入値) !== '' ? yen(n0(x.仕入値)) : '未入力') + '</b></span><span>売値 <b>' + (sp[0] !== '' ? yen(sp[0]) : '未入力') + '</b>' + (sp[1] ? '<small>（' + sp[1] + '）</small>' : '') + '</span></div>';
}
function itemCard(x) {
  var ph = (x.写真後 && x.写真後[0]) || (x.写真前 && x.写真前[0]);
  var img = ph ? '<img class="rk-th" loading="lazy" src="' + thumb(ph.id, 200) + '" alt="">' : '<span class="rk-th">写真なし</span>';
  var ho = handoff(x);
  var st = ho ? '<span class="rk-st t-amber">続きの仕事</span>' : '<span class="rk-st t-' + (TONE[x.ステータス] || 'gray') + '">' + lb(x.ステータス) + '</span>';
  var money = '';
  if (mon(x) && x.ステータス === '売却済') money = '利益 ' + yen(x.利益);
  else if (mon(x) && sellPrice(x)[0] !== '') money = '予想利益 ' + yen(sellPrice(x)[0] - n0(x.仕入値) - n0(x.材料費));
  if (x.リペア担当 && stageOf(x.ステータス) >= 2) money += (money ? '・' : '') + '担当 ' + esc(x.リペア担当);
  if (stageOf(x.ステータス) === 5 && channelOf(x)) money += (money ? '・' : '') + '販売 ' + esc(channelOf(x) === '買取業者' && x.査定先 ? x.査定先 : channelOf(x));
  var warn = '';
  if (overdue(x)) warn = '期限すぎ・' + md(releaseDay(x)) + ' に他の人へ回ります';
  else if (x.期限日 && x.ステータス === '作業中') { var d = dayDiff(S.today, x.期限日); if (d !== null && d <= 1) warn = d === 0 ? '今日が期限' : '期限まであと1日'; }
  if (ho) warn = esc(ho.by) + 'さんが途中まで。残り：' + esc(ho.left);
  var a = primaryAction(x);
  var tone = ho ? 'amber' : (TONE[x.ステータス] || 'gray');
  return '<div class="rk-item" style="border-left-color:var(--' + tone + ')"><div class="row" data-act="openItem" data-v="' + esc(x.ID) + '">' + img
    + '<div class="meta"><div class="top"><span>' + esc(x.ブランド) + '・' + esc(x.ID) + '</span>' + st + '</div>'
    + '<div class="name">' + esc(x.型 || x.商品名 || '（モデル未設定）') + (x.持ち主 ? ' <span class="rk-st t-plum">' + esc(x.持ち主) + 'さんの商品</span>' : '') + '</div>'
    + (mon(x) ? priceLine(x) : '') + (money ? '<div class="money">' + money + '</div>' : '') + (warn ? '<div class="rk-warn">' + warn + '</div>' : '') + '</div></div>'
    + (a ? '<button class="rk-btn ' + a[2] + ' w" data-act="' + a[0] + '" data-v="' + esc(x.ID) + '">' + a[1] + '</button>' : '') + '</div>';
}

/* ---------- 商品画面 ---------- */
function stepsBar(it) {
  var idx = FLOW_OF[it.ステータス]; if (idx === undefined) idx = 0;
  return '<ol class="rk-steps">' + FLOW_LB.map(function (f, i) {
    return '<li class="' + (i < idx ? 'done' : (i === idx ? 'now' : '')) + '">' + FLOW_LB[i] + '</li>';
  }).join('') + '</ol>';
}
function renderItem() {
  var it = S.cur;
  if (!it) { S.view = 'list'; return render(); }
  topBar(esc(it.型 || it.商品名 || '商品'), true, '<span class="sub">' + esc(it.ID) + '</span>');
  var h = stepsBar(it);
  h += '<div class="rk-card" style="flex-direction:row;align-items:center;gap:10px"><div style="flex:1;min-width:0"><small style="color:var(--sub)">ブランド・モデル</small><div style="font-weight:900;font-size:16px">' + esc([it.ブランド, it.型].filter(String).join(' ') || '未入力') + '</div>'
    + (it.商品名 && norm(it.商品名) !== norm(it.型) ? '<small style="color:var(--sub);display:block;line-height:1.4">元の名前：' + esc(it.商品名) + '</small>' : '') + '</div>'
    + '<button class="rk-btn o" style="flex:none" data-act="openRename">' + ico('edit', 16) + '名前を変える</button></div>';
  if (it.ステータス !== '売却済') h += isTake(it)
    ? '<div class="rk-info t-blue" style="display:flex;align-items:center;gap:10px"><b style="flex:1">買取店に持っていく商品に入っています</b><button class="rk-btn o" style="flex:none" data-act="takeToggle" data-v="' + esc(it.ID) + '">外す</button></div>'
    : '<button class="rk-btn o w" data-act="takeToggle" data-v="' + esc(it.ID) + '">' + ico('list', 16) + '買取店に持っていく商品に入れる</button>';
  if (mon(it) || costEdit(it)) {
    var sp = sellPrice(it), pf = sp[0] !== '' ? sp[0] - n0(it.仕入値) - n0(it.材料費) - n0(it.手数料) - n0(it.送料) : '';
    h += '<div class="rk-card" style="gap:8px"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:8px">'
      + '<div><small style="color:var(--sub)">仕入れ値</small><div style="font-weight:900;font-size:19px;white-space:nowrap">' + (toN(it.仕入値) !== '' ? yen(n0(it.仕入値)) : '未入力') + '</div></div>'
      + '<div><small style="color:var(--sub)">売値' + (sp[1] ? '（' + sp[1] + '）' : '') + '</small><div style="font-weight:900;font-size:19px;white-space:nowrap">' + (sp[0] !== '' ? yen(sp[0]) : '未入力') + '</div></div></div>'
      + (costEdit(it) ? '<button class="rk-btn o" style="flex:none;padding:0 10px" data-act="editCost">' + ico('edit', 16) + '直す</button>' : '') + '</div>'
      + (pf !== '' ? '<small style="color:var(--sub)">' + (it.ステータス === '売却済' ? '残った利益 ' : '残る見込み ') + '<b style="color:' + (pf >= 0 ? 'var(--green)' : 'var(--red)') + '">' + yen(pf) + '</b>（材料費・手数料・送料を引いたあと）</small>' : '')
      + '</div>';
  }
  var P = itemPanel(it);
  h += P.html;
  if (stageOf(it.ステータス) >= 2) h += ecoBox(it, false);
  h += ownerCard(it);
  if (S.canAssign && stageOf(it.ステータス) >= 2 && (it.ステータス !== '売却済' || S.boss)) {
    var rp = String(it.リペア参加者 || it.リペア担当 || '').split(',').map(function (x) { return x.trim(); }).filter(String);
    h += '<div class="rk-card" style="flex-direction:row;align-items:center;justify-content:space-between;gap:10px"><div><small style="color:var(--sub)">リペアした人</small><div style="font-weight:900;font-size:15px">' + (rp.length ? esc(rp.join('・')) : 'まだいない') + '</div></div><button class="rk-btn o" data-act="openAssign">変える</button></div>';
  }
  if (S.canDelete && !S.more) h += '<button class="rk-btn d w" data-act="delItem">' + ico('x', 16) + 'この商品を削除する（二重に登録した・仕入れていない）</button>';
  h += '<button class="rk-btn w" data-act="toggleMore" style="background:none;border:none;color:var(--blue);justify-content:flex-start;padding:0">' + (S.more ? 'くわしい項目を閉じる' : 'くわしく見る（全部の項目・記録）') + '</button>';
  if (S.more) h += moreForm(it);
  $('#rk-main').innerHTML = h;
  if (!S.boss) {
    var locked = 0;
    Array.prototype.forEach.call($('#rk-main').querySelectorAll('[data-field]'), function (el) {
      var k = el.getAttribute('data-field');
      if (MKEYS.indexOf(k) >= 0 && !moneyEdit(it, k)) { el.disabled = true; el.style.background = '#F3F4F6'; locked++; }
    });
    if (locked) { var nt = document.createElement('small'); nt.style.cssText = 'color:var(--sub);display:block;margin-top:6px'; nt.textContent = '灰色の金額の欄は、はち だけが変えられます'; $('#rk-main').appendChild(nt); }
  }
  var bar = P.bar || '';
  foot(S.stack[S.stack.length - 1] || 'list', bar);
  if (S.more && S._histFor !== it.ID) { S._histFor = it.ID; loadHist(it.ID); }
}

/* 段階ごとの「次にやること」 */
function itemPanel(it) {
  var st = it.ステータス, ho = handoff(it), slots = slotsOf(it);
  var h = '', bar = '';
  var head = function (small, title, p) { return '<div class="rk-next"><small>' + small + '</small><h2>' + title + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; };

  if (ho) {
    var mineOld = ho.by === S.me;
    h += '<div class="rk-info t-amber"><b>' + esc(ho.by) + 'さんが ' + esc(ho.date) + ' にここまでやりました</b><br>期限 ' + esc(it.期限日 || '—') + '・先に受けた人が続きをやります</div>';
    h += '<div class="rk-card"><div><div style="font-size:12px;color:var(--sub);font-weight:700">終わったところ</div><div style="white-space:pre-wrap">' + esc(ho.done) + '</div></div>'
      + '<div><div style="font-size:12px;color:var(--sub);font-weight:700">残りの作業</div><div style="white-space:pre-wrap">' + esc(ho.left) + '</div></div>'
      + (ho.photo ? '<img src="' + thumb(ho.photo, 600) + '" style="width:100%;border-radius:10px" alt="途中の写真">' : '') + '</div>';
    var people = list(it.リペア参加者); if (people.indexOf(S.me) < 0 && !mineOld) people.push(S.me);
    if (canRepair()) {
      h += '<div class="rk-card"><div style="font-size:12px;color:var(--sub);font-weight:700">受けたときのリペアの取り分（利益の' + (S.config.報酬値 || 30) + '%）</div><div class="rk-pair">'
        + people.map(function (n) { return '<div class="rk-info ' + (n === S.me ? 't-blue' : 't-gray') + '" style="text-align:center">' + esc(n === S.me ? 'あなた' : n) + '<br><b style="font-size:20px">' + Math.round(100 / people.length) + '%</b></div>'; }).join('')
        + '</div><small style="color:var(--sub)">分け方を変えられるのは管理者だけです</small></div>';
      bar = '<button class="rk-btn a big w" data-act="takeOver" data-v="' + esc(it.ID) + '">' + (mineOld ? '続きをやる（1人の作業に戻る）' : '続きを受ける') + '</button>';
    }
    h += workList(it);
    return { html: h, bar: bar };
  }

  if (st === '購入済' || st === '仕入済') {
    var nb = filledCount(it.写真前, slots), marks = marksOf(it);
    h += head('次にやること ①', '直す前の写真を' + slots.length + '枚', '枠を押すと、カメラで撮るかアルバムから選ぶかを選べます。「アルバムからまとめて」で選ぶと、撮った順に枠へ入ります。');
    h += '<div class="rk-card">' + slotGrid(it, 'B') + '<div class="rk-two"><button class="rk-btn o" style="flex:1" data-act="shootOne" data-v="B">' + ico('cam', 18) + '撮る</button><button class="rk-btn p" style="flex:1" data-act="pickMany" data-v="B">' + ico('img', 18) + 'アルバムからまとめて</button></div>'
      + serialLine(it) + '</div>';
    h += ecoBox(it, true);
    h += head('次にやること ②', '直すところに丸を付ける', '丸の場所と内容が、リペアの人の作業リストになります。');
    h += '<div class="rk-card">' + (marks.length ? marks.map(markRow).join('') : '<div style="font-size:13px;color:var(--sub)">まだ丸がありません</div>')
      + '<button class="rk-btn o w" data-act="openMarks"' + (nb ? '' : ' disabled') + '>' + (marks.length ? '丸を直す' : '丸を付ける') + '</button>'
      + '<label style="display:flex;gap:8px;align-items:center;font-size:14px"><input type="checkbox" data-in="noRepair"' + (it.リペア箇所 === 'なし' ? ' checked' : '') + ' style="width:22px;height:22px"> 直すところはない</label></div>';
    h += '<div class="rk-card"><label class="rk-f"><span>商品の状態</span><select data-field="状態ランク">' + opts(RANK, it.状態ランク) + '</select></label>'
      + '<label class="rk-f"><span>リペアの人を指名する（空なら誰でも受けられる）</span><select data-field="リペア担当">' + opts([''].concat(S.masters.直す人 || []), it.リペア担当) + '</select></label></div>';
    var n2 = [];
    if (nb < slots.length) n2.push('写真あと' + (slots.length - nb) + '枚');
    if (!marks.length && it.リペア箇所 !== 'なし') n2.push('直すところの丸');
    if (it.仕入れ担当 === S.me || S.canDelete) h += '<button class="rk-btn d w" data-act="undoCreate" data-v="' + esc(it.ID) + '">間違えて登録したので取り消す</button>';
    bar = needLine(n2) + '<button class="rk-btn p big w" data-act="toPool" data-v="' + esc(it.ID) + '"' + (n2.length ? ' disabled' : '') + '>次へ：リペア待ちにする</button>';
  } else if (st === '未割当') {
    h += head('リペア待ち', 'この仕事の内容', it.リペア担当 ? esc(it.リペア担当) + 'さんが指名されています' : 'リペアの人なら誰でも受けられます');
    h += workList(it);
    h += '<div class="rk-card"><b style="font-size:14px">直す前の写真（押すと、大きく見る・撮り直す・選ぶ・入れ替える・消す）</b>' + slotGrid(it, 'B', !photoEditable(it)) + '</div>';
    if (canRepair() && (!it.リペア担当 || isMine(it))) bar = '<button class="rk-btn p big w" data-act="claim" data-v="' + esc(it.ID) + '">この仕事を受ける</button>';
  } else if (st === '作業中') {
    var mine = isMine(it);
    var na = filledCount(it.写真後, slots), fx = fixesOf(it), mk = marksOf(it);
    h += dueLine(it);
    if (it.差戻理由 && n0(it.差戻回数)) h += '<div class="rk-info t-red"><b>やり直し（' + n0(it.差戻回数) + '回目）</b><br>' + esc(it.差戻理由) + '</div>';
    h += workList(it);
    h += '<div class="rk-card"><b style="font-size:14px">直す前の写真（押すと、大きく見る・撮り直す・選ぶ・入れ替える・消す）</b>' + slotGrid(it, 'B', !photoEditable(it)) + '</div>';
    h += head('次にやること ①', '直したあとの写真を' + slots.length + '枚', '前の写真を薄く重ねたカメラで撮ると、同じ角度になります。');
    h += '<div class="rk-card">' + slotGrid(it, 'A', !photoEditable(it))
      + (photoEditable(it) ? '<div class="rk-two"><button class="rk-btn p" style="flex:1" data-act="camera" data-v="">' + ico('cam', 18) + '重ねて撮る</button><button class="rk-btn o" style="flex:1" data-act="pickMany" data-v="A">' + ico('img', 18) + 'アルバムからまとめて</button></div>' : '') + '</div>';
    h += head('次にやること ②', '直したところ', '丸ごとに、やったことと仕上がりを選びます。');
    h += '<div class="rk-card">' + fixSummary(it) + (mine || S.admin ? '<button class="rk-btn o w" data-act="openFixed">直したところを書く</button>' : '') + '</div>';
    if (na) h += '<button class="rk-btn w" data-act="openCompare">ビフォーアフターを見る</button>';
    var n3 = [];
    if (na < slots.length) n3.push('直したあとの写真あと' + (slots.length - na) + '枚');
    var undone = mk.filter(function (m) { var f = fx.filter(function (x) { return String(x.n) === String(m.n); })[0]; return !f || !f.result; }).length;
    if (undone) n3.push('仕上がり未記入の丸' + undone + 'つ');
    if (mine) bar = needLine(n3) + '<div class="two"><button class="rk-btn" data-act="pause" data-v="' + esc(it.ID) + '">今日はここまで</button>'
      + '<button class="rk-btn p" data-act="toInspect" data-v="' + esc(it.ID) + '"' + (n3.length ? ' disabled' : '') + '>確認待ちにする</button></div>';
  } else if (st === '要検品') {
    h += head('確認待ち', esc(it.リペア担当 || '') + 'さんの仕上がり', 'ビフォーアフターと直したところを見て決めます。');
    h += '<div class="rk-card">' + fixSummary(it) + (it.まとめ文 ? '<div class="rk-sum"><b>まとめ</b><div>' + esc(it.まとめ文) + '</div></div>' : '') + '</div>';
    h += '<button class="rk-btn o w" data-act="openCompare">ビフォーアフターを見る</button>';
    if (S.canCheck && iDid(it) && !S.boss) {
      h += '<div class="rk-card"><b style="font-size:14px">自分が直した商品です</b><small style="color:var(--sub)">ほかの人に確認してもらってください。</small></div>';
    } else if (S.canCheck) {
      S.checker = S.me;
      h += '<div class="rk-card"><div class="rk-f"><span>確認する人</span><div style="font-weight:900;font-size:15px">' + esc(S.me) + '</div></div></div>';
      bar = '<div class="two"><button class="rk-btn d" data-act="openReject">やり直してもらう</button><button class="rk-btn g" data-act="pass" data-v="' + esc(it.ID) + '">これでOK（販売へ）</button></div>';
    }
  } else if (stageOf(st) === 5) {
    var ch = channelOf(it);
    h += head('販売', ch ? (ch === '買取業者' && it.査定先 ? it.査定先 + 'に出している' : ch + 'で販売中') : 'どこで販売するかを選ぶ', '売れたら「売れた」を押して、売値を入れます。');
    {
      h += '<div class="rk-card"><div class="rk-f"><span>どこで販売？</span><div class="rk-pair">' + CHANNELS.map(function (c) {
        return '<button class="rk-pill' + (ch === c[0] ? ' on' : '') + '" data-act="setChannel" data-v="' + esc(c[0]) + '">' + esc(c[0]) + '</button>';
      }).join('') + '</div></div>'
        + (ch === '買取業者' ? '<div class="rk-two"><label class="rk-f"><span>どの業者？</span><select data-field="査定先">' + opts([''].concat(S.masters.売却先 || []), it.査定先) + '</select></label>' + (mon(it) ? '<label class="rk-f"><span>言われた金額（円）</span><input inputmode="numeric" data-field="査定額" value="' + esc(toN(it.査定額)) + '"></label>' : '') + '</div>' : '')
        + (mon(it) ? '<label class="rk-f"><span>予想売り値（円）</span><input inputmode="numeric" data-field="想定売値" value="' + esc(toN(it.想定売値)) + '"></label>' : '') + '</div>';
    }
    if (it.まとめ文) h += '<div class="rk-sum"><b>直したところ（出品・説明に使える文）</b><textarea readonly>' + esc(it.まとめ文) + '</textarea><button class="rk-btn o" data-act="copySum">コピーする</button></div>';
    if (mon(it)) h += similarBox(it);
    if (S.boss) bar = '<button class="rk-btn g big w" data-act="sold" data-v="' + esc(it.ID) + '">売れた</button>';
    else h += '<small style="color:var(--sub)">売れたら はち に伝えてください（「売れた」の入力は はち がします）</small>';
  } else if (st === '売却済') {
    h += head('売れた', yen(it.売却額) + '・' + esc(it.売却先 || ''), it.売却日 || '');
    if (mon(it)) h += payBox(it);
  }
  if (st === '要検品' || stageOf(st) >= 5) h += photoCard(it, '', st === '要検品');
  return { html: h, bar: bar };
}
function needFor(it, fields) {
  return fields.filter(function (f) { var v = it[f]; return v === '' || v === null || v === undefined; })
    .map(function (f) { return { 仕入値: '仕入れ値', 仕入先: '仕入先', 仕入日: '仕入日' }[f] || f; });
}
function needLine(n) { return n.length ? '<div class="need">あと：' + n.map(esc).join('・') + '</div>' : ''; }
function opts(arr, v) {
  var a = (arr || []).slice(); if (v && a.indexOf(v) < 0) a.push(v);
  return a.map(function (x) { return '<option value="' + esc(x) + '"' + (String(x) === String(v || '') ? ' selected' : '') + '>' + esc(x || '（なし）') + '</option>'; }).join('');
}
function buyFields(it) {
  if (!mon(it)) return '';
  return '<div class="rk-card"><div class="rk-two"><label class="rk-f"><span>仕入れ値（円）</span><input inputmode="numeric" data-field="仕入値" value="' + esc(toN(it.仕入値)) + '"></label>'
    + '<label class="rk-f"><span>予想売り値（円）</span><input inputmode="numeric" data-field="想定売値" value="' + esc(toN(it.想定売値)) + '"></label></div>'
    + '<div class="rk-two"><label class="rk-f"><span>仕入先</span><select data-field="仕入先">' + opts([''].concat(S.masters.仕入先 || []), it.仕入先) + '</select></label>'
    + '<label class="rk-f"><span>仕入日</span><input type="date" data-field="仕入日" value="' + esc(it.仕入日) + '"></label></div>'
    + '<div class="rk-two"><label class="rk-f"><span>仕入れた人</span><select data-field="仕入れ担当">' + opts([''].concat(S.masters.仕入れる人 || []), it.仕入れ担当) + '</select></label>'
    + '<label class="rk-f"><span>だれのお金？</span><select data-field="資金">' + opts([''].concat(FUNDERS), it.資金) + '</select></label></div></div>';
}
/* 確認・販売中・戻ってきた商品も、写真を差し替えられる（売れた商品は はち だけ） */
function photoEditable(it) { return it.ステータス !== '売却済' || !!S.boss; }
function photoCard(it, def, noCmp) {
  var sl = slotsOf(it), nb = filledCount(it.写真前, sl), na = filledCount(it.写真後, sl);
  var g = (S.phFor === it.ID && S.phTab) ? S.phTab : (def || (na ? 'A' : 'B'));
  return '<div class="rk-card"><div class="rk-chips"><button class="rk-chip' + (g === 'B' ? ' on' : '') + '" data-act="phTab" data-v="B">直す前（' + nb + '枚）</button>'
    + '<button class="rk-chip' + (g === 'A' ? ' on' : '') + '" data-act="phTab" data-v="A">直したあと（' + na + '枚）</button></div>'
    + slotGrid(it, g, !photoEditable(it)) + '<small style="color:var(--sub)">' + (photoEditable(it) ? '写真を押すと、大きく見る・撮り直す・選ぶ・入れ替える・消すができます' : '写真を押すと大きく見られます') + '</small>'
    + (nb && na && !noCmp ? '<button class="rk-btn o w" data-act="openCompare">ビフォーアフターを並べて見る</button>' : '')
    + bulkBtns(nb, na) + '</div>';
}
/* 写真をまとめて保存（直す前・直したあと・両方） */
function bulkBtns(nb, na) {
  var h = '';
  if (nb) h += '<button class="rk-btn o w" data-act="bulkSave" data-v="B">' + ico('img', 16) + '直す前の写真をまとめて保存（' + nb + '枚）</button>';
  if (na) h += '<button class="rk-btn o w" data-act="bulkSave" data-v="A">' + ico('img', 16) + '直したあとの写真をまとめて保存（' + na + '枚）</button>';
  if (nb && na) h += '<button class="rk-btn o w" data-act="bulkSave" data-v="BA">' + ico('img', 16) + '前と後を全部まとめて保存（' + (nb + na) + '枚）</button>';
  if (nb || na) h += '<button class="rk-btn p w" data-act="mkMercari">✨ メルカリ用の画像を作る（' + (na ? '直したあと' : '直す前') + 'の写真で）</button>';
  return h;
}
function bulkItems(it, v) {
  var out = [];
  if (v.indexOf('B') >= 0) galList(it, 'B').forEach(function (x, k) { out.push({ id: x.id, name: '前_' + (k + 1) + '_' + x.label }); });
  if (v.indexOf('A') >= 0) galList(it, 'A').forEach(function (x, k) { out.push({ id: x.id, name: '後_' + (k + 1) + '_' + x.label }); });
  return out;
}
function bulkLoad(id) {
  return new Promise(function (res, rej) {
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function () {
      try {
        var W = Math.min(im.naturalWidth || 1600, 2000), Hh = Math.round(W * im.naturalHeight / im.naturalWidth);
        var cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
        cv.getContext('2d').drawImage(im, 0, 0, W, Hh);
        cv.toBlob(function (b) { b ? res(b) : rej(new Error('画像に変換できませんでした')); }, 'image/jpeg', 0.92);
      } catch (e) { rej(e); }
    };
    im.onerror = function () { rej(new Error('読み込めませんでした')); };
    im.src = 'https://lh3.googleusercontent.com/d/' + id + '=w2000';
  });
}
function bulkCanShare(files) {
  try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: files.length ? files : [new File([''], 'a.jpg', { type: 'image/jpeg' })] })); } catch (e) { return false; }
}
function startBulk(v) {
  var it = S.cur; if (!it) return;
  var list = bulkItems(it, v);
  if (!list.length) { toast('保存できる写真がありません', true); return; }
  var o = { type: 'bulk', v: v, id: it.ID, total: list.length, done: 0, files: [], ng: [], ready: false };
  openOv(o);
  var idx = 0, run = 0;
  function safe(t) { return String(t).replace(/[\\/:*?"<>|\s]+/g, '_'); }
  function next() {
    if (S.ov !== o) return;
    if (idx >= list.length) { if (run === 0) { o.ready = true; renderOv(); } return; }
    var x = list[idx], k = idx; idx++; run++;
    bulkLoad(x.id).then(function (b) {
      o.files[k] = new File([b], safe(it.ID + '_' + x.name) + '.jpg', { type: 'image/jpeg' });
    }, function () { o.ng.push(x.name); }).then(function () {
      run--; o.done++; if (S.ov === o) renderOv(); next();
    });
  }
  next(); next(); next();
}
function ovBulk(o) {
  var label = o.v === 'B' ? '直す前の写真' : o.v === 'A' ? '直したあとの写真' : '直す前と直したあとの写真';
  var h = '<div class="rk-next"><small>' + esc(o.id) + '</small><h2>' + label + 'をまとめて保存</h2></div>';
  if (!o.ready) {
    h += '<p style="font-weight:800">写真を準備中… ' + o.done + ' / ' + o.total + '</p><small style="color:var(--sub)">終わると保存ボタンが出ます。そのまま待ってください</small>';
    return sheetWrap(h);
  }
  var files = o.files.filter(Boolean);
  if (o.ng.length) h += '<div class="rk-info t-red">読み込めなかった写真：' + esc(o.ng.join('、')) + '</div>';
  if (!files.length) return sheetWrap(h + '<p>保存できる写真がありませんでした</p>');
  if (bulkCanShare(files)) {
    h += '<button class="rk-btn p big w" data-act="bulkShare">' + ico('img', 20) + '写真アプリに保存する（' + files.length + '枚）</button>'
      + '<small style="color:var(--sub)">出てきた画面で「' + files.length + '枚の画像を保存」を押すと、写真アプリにまとめて入ります。LINEやメルカリにそのまま送ることもできます</small>';
  } else {
    h += '<button class="rk-btn p big w" data-act="bulkDl">' + ico('img', 20) + 'まとめてダウンロードする（' + files.length + '枚）</button>'
      + '<small style="color:var(--sub)">パソコンでは、1枚ずつ続けてダウンロードされます。「複数のファイルのダウンロード」の確認が出たら「許可」を押してください</small>';
  }
  return sheetWrap(h);
}
function slotGrid(it, g, ro) {
  var slots = allSlots(it), L = g === 'B' ? it.写真前 : it.写真後;
  return '<div class="rk-grid">' + slots.map(function (s, i) {
    var p = photo(L, s);
    var inner = p ? '<img class="ph" loading="lazy" src="' + thumb(p.id, 300) + '" alt="' + esc(s) + '">' : '<span class="ph"></span>';
    var tag = (s.indexOf('シリアル') >= 0 && it.シリアル && g === 'B') ? '<span class="tag">' + esc(it.シリアル) + '</span>' : '';
    return '<button class="rk-slot" ' + (ro ? 'data-act="viewPhoto"' : 'data-act="slot"') + ' data-g="' + g + '" data-v="' + esc(s) + '">' + inner + tag + '<span>' + (i + 1) + '. ' + esc(s) + (OPT_SLOTS.indexOf(s) >= 0 ? '（あれば）' : '') + '</span></button>';
  }).join('') + '</div>';
}
function serialLine(it) {
  var slot = slotsOf(it).filter(function (s) { return s.indexOf('シリアル') >= 0; })[0];
  if (!slot) return '';
  var p = photo(it.写真前, slot);
  if (!p) return '';
  if (it.シリアル) return '<div class="rk-info t-green">シリアル：<b>' + esc(it.シリアル) + '</b>　<button class="rk-btn" style="height:34px" data-act="editSerial">直す</button></div>';
  return '<div class="rk-info t-amber">シリアルの写真から番号を読み取れていません。<button class="rk-btn" style="height:34px;margin-left:6px" data-act="readSerial">読み取る</button><button class="rk-btn" style="height:34px;margin-left:6px" data-act="editSerial">手で入れる</button></div>';
}
function markRow(m) {
  return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #F3F4F6"><span class="rk-num">' + m.n + '</span><span style="flex:1;min-width:0"><b style="font-size:14px">' + esc(m.part || '場所未設定') + '</b><br><small style="color:var(--sub)">' + esc(m.text || '') + '（' + esc(m.s) + 'の写真）</small></span></div>';
}
function workList(it) {
  var mk = marksOf(it);
  if (!mk.length) return '<div class="rk-card"><b style="font-size:14px">作業リスト</b><div style="font-size:13px;color:var(--sub)">' + (it.リペア箇所 === 'なし' ? '直すところはなし（クリーニングのみ）' : '丸はまだ付いていません') + '</div></div>';
  return '<div class="rk-card"><b style="font-size:14px">作業リスト（丸の場所）</b>' + mk.map(function (m) {
    var p = photo(it.写真前, m.s);
    var crop = p ? '<span class="rk-crop" style="width:56px;flex:none;' + cropStyle(p.id, m) + '"></span>' : '';
    return '<div style="display:flex;align-items:center;gap:10px"><span class="rk-num">' + m.n + '</span>' + crop + '<span style="flex:1"><b style="font-size:14px">' + esc(m.part || '') + '</b><br><small style="color:var(--sub)">' + esc(m.text || '') + '</small></span></div>';
  }).join('') + '</div>';
}
function cropStyle(id, m) {
  /* 丸の中心を拡大して見せる */
  var z = Math.max(2, Math.min(6, 0.5 / Math.max(0.04, m.r || 0.12)));
  var px = m.x * 100, py = m.y * 100;
  return 'background-image:url(' + thumb(id, 800) + ');background-size:' + (z * 100) + '% auto;background-position:' + px + '% ' + py + '%';
}
function fixSummary(it) {
  var mk = marksOf(it), fx = fixesOf(it);
  if (!mk.length && !fx.length) return '<div style="font-size:13px;color:var(--sub)">まだ書かれていません</div>';
  var rows = mk.map(function (m) {
    var f = fx.filter(function (x) { return String(x.n) === String(m.n); })[0] || {};
    var r = RESULTS.filter(function (x) { return x[0] === f.result; })[0];
    return '<div style="display:flex;gap:10px;align-items:center"><span class="rk-num">' + m.n + '</span><span style="flex:1"><b style="font-size:14px">' + esc(m.part || m.text || '') + '</b><br><small style="color:var(--sub)">' + esc((f.did || []).join('・') || '未記入') + (f.redo ? '（やり直し）' : '') + '</small></span>'
      + (r ? '<span class="rk-st t-' + (r[2] === 'ok' ? 'green' : r[2] === 'mid' ? 'amber' : 'red') + '">' + r[1] + '</span>' : '<span class="rk-st t-gray">未記入</span>') + '</div>';
  });
  fx.filter(function (x) { return x.extra; }).forEach(function (f) {
    rows.push('<div style="font-size:13px">＋ ' + esc(f.part || '') + '：' + esc((f.did || []).join('・')) + '</div>');
  });
  return rows.join('');
}
function similarBox(it) {
  var key = it.ID;
  if (S._sim && S._sim.id === key) {
    var L = S._sim.list;
    if (!L.length) return '';
    return '<div class="rk-card"><b style="font-size:14px">同じモデルが売れた記録</b>' + L.slice(0, 5).map(function (x) {
      return '<div style="font-size:13px;display:flex;justify-content:space-between"><span>' + esc(x.売却日) + '・' + esc(x.売却先 || '') + '</span><b>' + yen(x.売却額) + '</b></div>';
    }).join('') + '</div>';
  }
  S._sim = { id: key, list: [] };
  call('findSimilar', [it.ブランド, it.型, it.商品名, it.ID], function (r) { S._sim = { id: key, list: r || [] }; if (S.view === 'item' && S.cur && S.cur.ID === key) softRender(); }, function () {});
  return '';
}
function payBox(it) {
  var sh = shares(it);
  var h = '<div class="rk-calc"><div><span>売値</span><b>' + yen(it.売却額) + '</b></div><div><span>手数料・送料</span><b>' + yen(n0(it.手数料) + n0(it.送料)) + '</b></div><div><span>利益（分ける前）</span><b style="color:' + (sh.before < 0 ? 'var(--red)' : 'var(--green)') + '">' + yen(sh.before) + '</b></div>';
  sh.parts.forEach(function (p) { h += '<div><span>リペア（' + esc(p.name) + '）' + p.pct + '%</span><b>' + yen(p.yen) + '</b></div>'; });
  h += '<div><span>仕入れ（' + esc(it.仕入れ担当 || '—') + '）</span><b>' + yen(sh.buy) + '</b></div>';
  if (sh.fund) h += '<div><span>資金（' + esc(it.資金) + '）</span><b>' + yen(sh.fund) + '</b></div>';
  h += '<div><span>はちに残る</span><b>' + yen(sh.left) + '</b></div></div>';
  if (S.boss) {
    h += '<div class="rk-card"><b style="font-size:14px">精算</b>'
      + '<div class="rk-two"><label class="rk-f"><span>リペアに払った</span><input inputmode="numeric" data-field="リペア精算済" value="' + esc(toN(it.リペア精算済)) + '"></label><label class="rk-f"><span>仕入れに払った</span><input inputmode="numeric" data-field="仕入れ精算済" value="' + esc(toN(it.仕入れ精算済)) + '"></label></div>'
      + (sh.fund ? '<label class="rk-f"><span>資金に払った</span><input inputmode="numeric" data-field="資金精算済" value="' + esc(toN(it.資金精算済)) + '"></label>' : '')
      + (sh.parts.length > 1 ? '<label class="rk-f"><span>リペアの分け方（例　' + esc(sh.parts.map(function (p) { return p.name + ':' + p.pct; }).join(',')) + '）空なら人数で同じ額</span><input data-field="リペア分け方" value="' + esc(it.リペア分け方) + '"></label>' : '')
      + '<button class="rk-btn o w" data-act="payAll">取り分を全額払った（精算済みにする）</button></div>';
  }
  return h;
}

/* くわしい項目（全部） */
var MORE = [['ブランド', 'text'], ['型', 'text'], ['素材', MAT], ['状態ランク', RANK], ['所在', 'places'], ['仕入れ担当', 'text'], ['仕入先', 'text'], ['仕入日', 'date'],
  ['仕入値', 'num'], ['想定売値', 'num'], ['資金', FUNDERS], ['リペア担当', 'text'], ['着手日', 'date'], ['期限日', 'date'], ['材料費', 'num'],
  ['査定先', 'text'], ['査定額', 'num'], ['売却先', 'text'], ['売却日', 'date'], ['売却額', 'num'], ['手数料', 'num'], ['送料', 'num'], ['シリアル', 'text'], ['備考', 'area']];
var MONEY = ['仕入値', '想定売値', '資金', '材料費', '査定額', '売却額', '手数料', '送料'];
function moreForm(it) {
  var h = '<div class="rk-card">';
  MORE.forEach(function (m) {
    var k = m[0], t = m[1];
    if (!mon(it) && MONEY.indexOf(k) >= 0) return;
    var v = it[k];
    var input;
    if (Array.isArray(t)) input = '<select data-field="' + k + '">' + opts([''].concat(t), v) + '</select>';
    else if (t === 'places') input = '<select data-field="' + k + '">' + opts([''].concat(['自分の手元', 'リペアの人が持ってる', '発送中', 'メルカリに出品中', 'ヤフオクに出品中', '持っていく予定', '買取業者にある', '売れて発送ずみ']), v) + '</select>';
    else if (t === 'area') input = '<textarea data-field="' + k + '">' + esc(v) + '</textarea>';
    else input = '<input ' + (t === 'date' ? 'type="date"' : (t === 'num' ? 'inputmode="numeric"' : '')) + ' data-field="' + k + '" value="' + esc(t === 'num' ? toN(v) : v) + '">';
    h += '<label class="rk-f"><span>' + k + '</span>' + input + '</label>';
  });
  var stl = ['購入済', '仕入済', '未割当', '作業中', '要検品', '出品中', '査定中', '返送待ち', '保留'].concat(S.boss || it.ステータス === '売却済' ? ['売却済'] : []);
  var stLock = it.ステータス === '売却済' && !S.boss;
  h += '<label class="rk-f"><span>状態を手で変える</span><select data-act-change="status"' + (stLock ? ' disabled' : '') + '>' + opts(stl, it.ステータス) + '</select></label>';
  if (PREV[it.ステータス] && !stLock) h += '<button class="rk-btn o w" data-act="stepBack">一つ前（' + esc(PREV[it.ステータス]) + '）に戻す</button>';
  if (S.canDelete) h += '<button class="rk-btn d w" data-act="delItem">この商品を削除する</button>';
  h += '</div><div class="rk-card"><b style="font-size:14px">やったことの記録</b><div id="rk-hist">' + (S._hist ? histHtml(S._hist) : '読み込み中') + '</div>'
    + '<div class="rk-two"><input id="rk-note" placeholder="やったことを一言で" style="flex:1;height:44px;border:1px solid #D1D5DB;border-radius:10px;padding:0 12px"><button class="rk-btn" data-act="addNote">書く</button></div></div>';
  return h;
}
function histHtml(L) { return (L || []).map(function (x) { return '<div class="rk-log"><span>' + esc(x.日時) + '　' + esc(x.操作者) + '</span>' + esc(x.内容) + '</div>'; }).join('') || '<div style="font-size:13px;color:var(--sub)">記録はまだありません</div>'; }
function loadHist(id) {
  S._hist = null;
  call('getHistory', [id], function (L) { S._hist = L; var el = $('#rk-hist'); if (el) el.innerHTML = histHtml(L); }, function () {});
}

/* ---------- 新規登録 ---------- */
function renderNew() {
  topBar('商品を登録', true, meBtn());
  var d = S.draft || (S.draft = { ブランド: (S.masters.ブランド || [])[0] || '', 型: '', 仕入値: '', 想定売値: '', 仕入先: '', 仕入日: S.today, 仕入れ担当: S.me, 資金: 'はち', 状態ランク: '' });
  function step(n, key, title, hint, body, ok) {
    return '<div class="rk-card rk-step' + (ok ? ' ok' : '') + '" data-step="' + key + '"><div class="sh"><i>' + (ok ? ico('check', 16) : n) + '</i><b>' + title + '</b><em>' + (ok ? '入力ずみ' : 'ひっす') + '</em></div>' + (hint ? '<small>' + hint + '</small>' : '') + body + '</div>';
  }
  var h = ecoArrived();
  h += '<div class="rk-guide"><b>エコオク以外で買った商品を登録します</b><span>①〜④の4つを入れて、いちばん下の「登録する」を押すだけです。写真はこのあと撮ります。</span></div>';
  h += step(1, 'brand', 'ブランドを押す', '', '<div class="rk-chips wrap">' + (S.masters.ブランド || []).map(function (b) {
    return '<button class="rk-chip' + (norm(b) === norm(d.ブランド) ? ' on' : '') + '" data-act="draftBrand" data-v="' + esc(b) + '">' + esc(b) + '</button>';
  }).join('') + '<button class="rk-chip" style="border-style:dashed;color:var(--blue)" data-act="addBrand">＋ ほかのブランド</button></div>', !!d.ブランド);
  if (d.型) h += ecoDupWarn(d);
  h += step(2, 'model', 'モデルを選ぶ', '押すと一覧が出ます。ひらがなで打っても探せます（例：ねゔぁ → ネヴァーフル）', '<button class="rk-btn w big" style="justify-content:space-between" data-act="openModel" data-v="draft"><span>' + esc(d.型 || 'ここを押してモデルを選ぶ') + '</span>' + ico('search', 18) + '</button>', !!d.型);
  h += step(3, 'price', '仕入れ値を入れる', '払った金額の合計（落札額＋手数料＋送料）。数字だけでOK', '<label class="rk-f"><input inputmode="numeric" data-draft="仕入値" placeholder="例　45000" value="' + esc(d.仕入値) + '"></label>', toN(d.仕入値) !== '');
  h += step(4, 'from', 'どこで買ったか', '', '<label class="rk-f"><select data-draft="仕入先">' + opts([''].concat(S.masters.仕入先 || []), d.仕入先) + '<option value="__add">＋ ほかの買った所を足す</option></select></label>', !!d.仕入先);
  h += '<details class="rk-card rk-opt"' + (S._newMore ? ' open' : '') + '><summary data-act="newMore">そのほか（入れなくてもOK）<small>仕入れた日：' + esc(d.仕入日 || '') + '・仕入れた人：' + esc(d.仕入れ担当 || '') + '・お金：' + esc(d.資金 || '') + '</small></summary>'
    + '<div class="rk-two"><label class="rk-f"><span>商品の状態</span><select data-draft="状態ランク">' + opts([''].concat(RANK), d.状態ランク) + '</select></label><label class="rk-f"><span>予想売り値（円）</span><input inputmode="numeric" data-draft="想定売値" value="' + esc(d.想定売値) + '"></label></div>'
    + '<div class="rk-two"><label class="rk-f"><span>仕入れた日</span><input type="date" data-draft="仕入日" value="' + esc(d.仕入日) + '"></label><label class="rk-f"><span>仕入れた人</span><select data-draft="仕入れ担当">' + opts(S.masters.仕入れる人 || [], d.仕入れ担当) + '</select></label></div>'
    + '<label class="rk-f"><span>だれのお金で買った？</span><select data-draft="資金">' + opts(FUNDERS, d.資金) + '</select></label>'
    + '<label class="rk-f"><span>だれの商品？（代理で仕入れたときは持ち主を選ぶ）</span>' + ownerSel('data-draft="持ち主"', d.持ち主) + '</label></details>';
  h += ecoHow();
  $('#rk-main').innerHTML = h;
  newFoot();
}
var ECO_BM = "javascript:(function(){fetch('https://api.github.com/repos/toasovieunei888-bot/finbook-assets/commits/main',{headers:{Accept:'application/vnd.github.sha'},cache:'no-store'}).then(function(r){return r.text()}).catch(function(){return ''}).then(function(s){var e=document.createElement('script');e.src='https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@'+(/^[0-9a-f]{40}$/.test(s)?s:'main')+'/ecoring-import.js';document.body.appendChild(e)})})()";
function ecoHow() {
  return '<details class="rk-card rk-opt"><summary>エコリングで買った商品は、写真ごとまとめて入れられます（パソコン）</summary>'
    + '<ol style="margin:8px 0 0 18px;padding:0;font-size:14px;line-height:1.8">'
    + '<li>パソコンのChromeで、下の青いボタンを上のブックマークバーまで引っぱって置く（最初の1回だけ）</li>'
    + '<li>エコオクにログインして「ご請求」の画面を開く</li>'
    + '<li>ブックマークバーの「リペア管理に送る」を押す</li>'
    + '<li>落札した商品は、ここ（登録の画面）のいちばん上に出てくる。入力はいらない。自分が仕入れた商品を押して「登録する」を押すだけ</li></ol>'
    + '<a href="' + esc(ECO_BM) + '" onclick="alert(\'このボタンは、ブックマークバーに引っぱって置いてから、エコオクの画面で押します\');return false;" style="display:inline-block;margin-top:10px;padding:10px 16px;border-radius:10px;background:#2563EB;color:#fff;font-weight:700;text-decoration:none">リペア管理に送る</a>'
    + '<small style="display:block;color:var(--sub);margin-top:6px">ブックマークバーが出ていないときは「Ctrl」と「Shift」と「B」を同時に押す</small></details>';
}
/* ---------- エコオクの仕入れの振り分け ---------- */
function fmtDay(k) { var p = String(k || '').split('-'); return p.length === 3 ? Number(p[1]) + '/' + Number(p[2]) : String(k || '日付なし'); }
/* 手で登録ずみの商品と、エコオクの落札を自動でつなげる。
   モデル名が同じで、手で登録した日がエコオクの落札日の3日前〜30日後のもの。近い日を優先、1つの商品は1回だけ */
function ecoKey(s) { return norm(String(s || '').split(/[\s　(（]/)[0]).replace(/ー/g, ''); }
function ecoBase(k) { return k.replace(/[0-9a-z]+$/, ''); }
function ecoMatchAll(E) {
  var used = {}, pick = {};
  var list = E.wait.slice().sort(function (a, b) { return String(a.仕入日).localeCompare(String(b.仕入日)); });
  [false, true].forEach(function (loose) {
    list.forEach(function (x) {
      if (pick[x.落札番号]) return;
      var nn = norm(x.商品名).replace(/ー/g, ''), best = null, bg = 999;
      E.cands.forEach(function (c) {
        if (used[c.ID] || !c.仕入日 || !x.仕入日) return;
        var g = dayDiff(x.仕入日, c.仕入日); if (g < -3 || g > 30) return;
        var k = ecoKey(c.型); if (loose) k = ecoBase(k);
        if (k.length < 2 || nn.indexOf(k) < 0) return;
        var score = Math.abs(g) + (/エコ/.test(c.仕入先 || '') ? 0 : 10);
        if (score < bg) { bg = score; best = c; }
      });
      if (best) { used[best.ID] = 1; pick[x.落札番号] = 'l:' + best.ID; }
    });
  });
  E.wait.forEach(function (x) { if (!pick[x.落札番号]) pick[x.落札番号] = 'own'; });
  return pick;
}
function ecoSel(attr, v, cands, x, bulk) {
  var names = (S.masters.担当 || []).slice();
  if (v && v.indexOf('o:') === 0 && names.indexOf(v.slice(2)) < 0) names.push(v.slice(2));
  var h = '<select ' + attr + '>' + (bulk ? '<option value="">（1件ずつ選ぶ）</option>' : '');
  h += '<option value="own"' + (v === 'own' ? ' selected' : '') + '>うちの商品として入れる</option>';
  h += names.map(function (n) { return '<option value="o:' + esc(n) + '"' + (v === 'o:' + n ? ' selected' : '') + '>' + esc(n) + ' さんの商品として入れる</option>'; }).join('');
  h += '<option value="add">＋ ほかの人の名前を入れる</option>';
  if (!bulk) {
    var near = cands.filter(function (c) { return x && c.仕入日 && x.仕入日 && Math.abs(dayDiff(c.仕入日, x.仕入日)) <= 10; });
    if (v && v.indexOf('l:') === 0 && !near.some(function (c) { return 'l:' + c.ID === v; })) near = near.concat(cands.filter(function (c) { return 'l:' + c.ID === v; }));
    if (near.length) h += '<optgroup label="手で登録ずみの商品とつなげる（写真だけ足す）">' + near.map(function (c) {
      return '<option value="l:' + esc(c.ID) + '"' + (v === 'l:' + c.ID ? ' selected' : '') + '>' + esc(c.ID + ' ' + (c.型 || '') + '（' + fmtDay(c.仕入日) + '）') + '</option>';
    }).join('') + '</optgroup>';
  }
  h += '<option value="skip"' + (v === 'skip' ? ' selected' : '') + '>取り込まない</option></select>';
  return h;
}
function ecoSkipBox(E) {
  if (!E.skip || !E.skip.length) return '';
  return '<details class="rk-card rk-opt"><summary>取り込まないにした商品（' + E.skip.length + '件）</summary>' + E.skip.map(function (x) {
    return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:13px"><span>' + esc(fmtDay(x.仕入日) + '　' + x.商品名) + '</span><button class="rk-btn" style="height:34px" data-act="ecoBack" data-v="' + esc(x.落札番号) + '">戻す</button></div>';
  }).join('') + '</details>';
}
function bookRankBefore(it) { var e = S.ecoInfo && it.落札番号 ? S.ecoInfo[String(it.落札番号)] : null; return (e && e.ランク) ? String(e.ランク) : String(it.状態ランク || '').charAt(0); }
function bookRankAfter(it) { return String(it.仕上がりランク || '').charAt(0); }
function bookMid(u) { var m = String(u || '').match(/m\d{6,}/); return m ? m[0] : ''; }
function bookProfit(it) { return n0(it.売却額) - n0(it.仕入値) - n0(it.材料費) - n0(it.手数料) - n0(it.送料); }
function bookDays(it) { var a = new Date(String(it.仕入日 || '').slice(0, 10)), b = new Date(String(it.売却日 || '').slice(0, 10)); return (isNaN(a) || isNaN(b)) ? '' : Math.round((b - a) / 864e5); }
function bookStrip(title, arr) {
  if (!arr.length) return '<div class="grp"><span>' + title + '</span><div class="none">写真なし</div></div>';
  return '<div class="grp"><span>' + title + '（' + arr.length + '枚）</span><div class="strip">' + arr.map(function (p) {
    return p.u ? '<button data-act="bookPhoto" data-u="' + esc(p.u) + '"><img loading="lazy" src="' + esc(p.u) + '" alt="" onerror="this.parentNode.remove()"></button>'
      : '<button data-act="bookPhoto" data-id="' + esc(p.id) + '"><img loading="lazy" src="' + thumb(p.id, 240) + '" alt=""></button>';
  }).join('') + '</div></div>';
}
function bookCard(it) {
  var B = it.写真前 || [], A = it.写真後 || [];
  var eco = B.filter(function (p) { return /^エコ\d+$/.test(p.s); }), bef = B.filter(function (p) { return !/^エコ\d+$/.test(p.s); });
  var mid = bookMid(it.メルカリURL), mer = [];
  if (mid) for (var i = 1; i <= 6; i++) mer.push({ u: 'https://static.mercdn.net/item/detail/orig/photos/' + mid + '_' + i + '.jpg' });
  var r0 = bookRankBefore(it), r1 = bookRankAfter(it), pf = bookProfit(it), d = bookDays(it), cost = n0(it.材料費) + n0(it.手数料) + n0(it.送料);
  var order = 'SABCDE', up = r0 && r1 && order.indexOf(r1.charAt(0)) >= 0 && order.indexOf(r1.charAt(0)) < order.indexOf(r0.charAt(0));
  var fx = marksOf(it).map(function (m) { var f = fixesOf(it).filter(function (x) { return String(x.n) === String(m.n); })[0] || {}; return (m.part || m.text || '') + ((f.did || []).length ? '（' + f.did.join('・') + '）' : ''); })
    .concat(fixesOf(it).filter(function (x) { return x.extra; }).map(function (f) { return (f.part || '') + ((f.did || []).length ? '（' + f.did.join('・') + '）' : ''); })).filter(String);
  var h = '<div class="rk-bk"><div class="ttl"><b>' + esc([it.ブランド, it.型 || it.商品名].filter(String).join(' ')) + '<br><small>' + esc(it.ID) + '・' + esc(String(it.売却日 || '').slice(0, 10)) + ' 売れた・' + esc(it.売却先 || '売り先未入力') + (d !== '' ? '・' + d + '日で売れた' : '') + '</small></b>'
    + '<button class="rk-btn o" style="height:34px;font-size:12px!important" data-act="bookOpen" data-v="' + esc(it.ID) + '">詳しく</button></div>';
  h += '<div class="flow"><span>仕入れ時</span><span class="rk">' + esc(r0 || '?') + '</span><span>→ 直したあと</span>' + (r1 ? '<span class="rk' + (up ? ' up' : '') + '">' + esc(r1) + '</span>' : '<span class="rk none">未入力</span>') + '</div>';
  h += '<div class="money"><div><span>仕入れ値</span><b>' + yen(n0(it.仕入値)) + '</b></div><div><span>売れた値段</span><b>' + yen(n0(it.売却額)) + '</b></div><div><span>残った利益</span><b style="color:' + (pf >= 0 ? 'var(--green)' : 'var(--red)') + '">' + yen(pf) + '</b></div></div>';
  h += '<div class="none">材料費・手数料・送料 ' + yen(cost) + (n0(it.仕入値) ? '・仕入れ値の ' + Math.round(n0(it.売却額) / n0(it.仕入値) * 100) + '% で売れた' : '') + '</div>';
  h += '<div class="none"><b style="color:#374151">直したところ：</b>' + (fx.length ? esc(fx.join('、')) : '記録なし') + '</div>';
  h += bookStrip('エコオク（仕入れた時）', eco) + bookStrip('直す前', bef) + bookStrip('直したあと', A) + (mid ? bookStrip('メルカリ（出品した写真）', mer) : '<div class="grp"><span>メルカリ</span><div class="none">下にメルカリの商品URLを入れると、出品した写真が出ます</div></div>');
  h += '<div class="edit"><label class="rk-f"><span>直したあとの状態</span><select data-book="仕上がりランク" data-id="' + esc(it.ID) + '">' + opts([''].concat(RANK), RANK.filter(function (x) { return x.charAt(0) === r1; })[0] || '') + '</select></label>'
    + '<label class="rk-f" style="flex:1.4"><span>メルカリの商品URL</span><input data-book="メルカリURL" data-id="' + esc(it.ID) + '" inputmode="url" placeholder="https://jp.mercari.com/item/m…" value="' + esc(it.メルカリURL || '') + '"></label></div>';
  return h + '</div>';
}
/* ---------- 買取店に持っていく商品（人ごとに仕分け） ---------- */
var TAKE = '持っていく予定';
function isTake(x) { return !!x && String(x.所在 || '').indexOf(TAKE) === 0 && x.ステータス !== '売却済'; }
function carrierOf(x) { var m = /^持っていく予定（(.+)）$/.exec(String(x.所在 || '')); return m ? m[1] : ''; }
function takeVal(name) { return TAKE + (name ? '（' + name + '）' : ''); }
function frontPhoto(x) {
  return photo(x.写真後, '前') || photo(x.写真前, '前') || (x.写真後 && x.写真後[0]) || (x.写真前 && x.写真前[0]) || null;
}
var CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
function takeList(who) {
  return S.items.filter(function (x) { return isTake(x) && (who === undefined || carrierOf(x) === who); })
    .sort(function (a, b) { return String(a.ID).localeCompare(String(b.ID), 'ja', { numeric: true }); });
}
function takePeople() {
  var P = []; try { P = JSON.parse(store('takePeople') || '[]'); } catch (x) { P = []; }
  takeList().forEach(function (x) { var c = carrierOf(x); if (c && P.indexOf(c) < 0) P.push(c); });
  return P;
}
function setTakePeople(P) { store('takePeople', JSON.stringify(P)); }
function takeText(who) {
  var L = takeList(who), sum = 0, brands = [];
  L.forEach(function (x) { if (x.ブランド && brands.indexOf(x.ブランド) < 0) brands.push(x.ブランド); });
  var t = '【' + (brands.length === 1 ? brands[0] + ' ' : '') + '買取一覧' + (who ? '（' + who + '）' : '') + '】\n';
  L.forEach(function (x, i) {
    var no = i < 20 ? CIRC.charAt(i) : '(' + (i + 1) + ')';
    t += '\n' + no + ' ' + (x.型 || x.商品名 || '') + (brands.length > 1 && x.ブランド ? '（' + x.ブランド + '）' : '') + '\n';
    var parts = [];
    if (mon(x) && toN(x.仕入値) !== '') { parts.push(n0(x.仕入値).toLocaleString() + '円'); sum += n0(x.仕入値); }
    if (x.シリアル) parts.push(x.シリアル);
    parts.push(x.ID);
    t += parts.join('　') + '\n';
  });
  t += '\n合計：' + L.length + '点';
  if (sum) t += '\n合計金額：' + sum.toLocaleString() + '円';
  return t;
}
function takeImg(x, size) {
  var ph = frontPhoto(x);
  var st = 'width:' + size + 'px;height:' + size + 'px;border-radius:12px;flex:none;background:#F3F4F6';
  return ph ? '<img loading="lazy" src="' + thumb(ph.id, 500) + '" alt="' + esc(x.型 || '') + 'の正面" style="' + st + ';object-fit:cover">' : '<span style="' + st + ';display:grid;place-items:center;font-size:12px;color:var(--sub)">写真なし</span>';
}
function takeMeta(x) {
  var meta = [];
  if (mon(x) && toN(x.仕入値) !== '') meta.push('仕入れ ' + yen(n0(x.仕入値)));
  if (x.シリアル) meta.push(esc(x.シリアル));
  meta.push(esc(x.ID));
  return '<div style="font-size:13px;color:var(--sub);line-height:1.5;margin-top:2px">' + esc(x.ブランド || '') + '<br>' + meta.join('／') + '</div><div style="margin-top:4px"><span class="rk-st t-' + (TONE[x.ステータス] || 'gray') + '">' + lb(x.ステータス) + '</span></div>';
}
function takeCard(x, no, P) {
  var c = carrierOf(x), on = !!(S.tsel && S.tsel[x.ID]);
  var chips = [''].concat(P).map(function (n) {
    var cur = n === c;
    return '<button class="rk-chip' + (cur ? ' on' : '') + '" style="min-height:36px;padding:0 12px" data-act="takeSet" data-v="' + esc(x.ID) + '" data-p="' + esc(n) + '"' + (cur ? ' aria-pressed="true"' : '') + '>' + (n ? esc(n) : 'まだ決めない') + '</button>';
  }).join('');
  return '<div class="rk-card" style="gap:8px;padding:10px;' + (on ? 'outline:3px solid var(--blue);outline-offset:-3px' : '') + '">'
    + '<div style="display:flex;align-items:center;gap:10px">'
    + '<label style="flex:none;display:grid;place-items:center;width:40px;height:96px;cursor:pointer"><input type="checkbox" data-act="takeCheck" data-v="' + esc(x.ID) + '"' + (on ? ' checked' : '') + ' style="width:24px;height:24px" aria-label="' + esc(x.型 || x.ID) + 'を選ぶ"></label>'
    + '<span data-act="openItem" data-v="' + esc(x.ID) + '" style="cursor:pointer;display:flex">' + takeImg(x, 96) + '</span>'
    + '<div style="flex:1;min-width:0"><b style="color:var(--blue)">' + no + '</b> <b style="font-size:16px">' + esc(x.型 || x.商品名 || '名前なし') + '</b>' + takeMeta(x) + '</div>'
    + '<button class="rk-icon" style="flex:none" data-act="takeToggle" data-v="' + esc(x.ID) + '" aria-label="持っていく商品から外す">' + ico('x', 20) + '</button></div>'
    + '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><small style="color:var(--sub);font-weight:700">持っていく人</small>' + chips + '</div></div>';
}
function candCard(x) {
  return '<div class="rk-card" style="flex-direction:row;align-items:center;gap:12px;padding:10px">'
    + '<span data-act="openItem" data-v="' + esc(x.ID) + '" style="cursor:pointer;display:flex">' + takeImg(x, 80) + '</span>'
    + '<div style="flex:1;min-width:0"><b style="font-size:16px">' + esc(x.型 || x.商品名 || '名前なし') + '</b>' + takeMeta(x) + '</div>'
    + '<button class="rk-btn p" style="flex:none;padding:0 12px" data-act="takeToggle" data-v="' + esc(x.ID) + '">＋入れる</button></div>';
}
function renderTake() {
  topBar('買取店に持っていく商品', !window.RK_START, window.RK_START ? meBtn() : '');
  navBar('home');
  if (!S.tsel) S.tsel = {};
  var P = takePeople(), all = takeList(), sumAll = 0;
  all.forEach(function (x) { if (mon(x)) sumAll += n0(x.仕入値); });
  var money = S.canMoney || S.owner;
  var h = '<div class="rk-kpis"><div class="rk-kpi"><span>持っていく</span><b>' + all.length + '点</b></div>'
    + (money ? '<div class="rk-kpi"><span>仕入れの合計</span><b>' + yen(sumAll) + '</b></div>' : '') + '</div>';
  /* 持っていく人 */
  var names = (S.masters.担当 || []).filter(function (n) { return P.indexOf(n) < 0; });
  h += '<div class="rk-card" style="gap:8px"><b style="font-size:15px">持っていく人</b>'
    + '<div style="display:flex;gap:6px;flex-wrap:wrap">' + (P.length ? P.map(function (n) { return '<span class="rk-chip on" style="display:inline-flex;align-items:center;gap:6px">' + esc(n) + '<button data-act="takeRmPerson" data-v="' + esc(n) + '" aria-label="' + esc(n) + 'を外す" style="border:0;background:none;color:inherit;font-size:18px;line-height:1;padding:0 2px;cursor:pointer">×</button></span>'; }).join('') : '<small style="color:var(--sub)">まだいません。下で足してください</small>') + '</div>'
    + '<div style="display:flex;gap:8px"><select data-take-person style="flex:1;min-height:44px;border-radius:10px;border:1px solid var(--line);padding:0 10px;font:inherit">' + '<option value="">名前を選ぶ</option>' + names.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('') + '<option value="__new">＋ 名前を入れる</option></select>'
    + '<button class="rk-btn o" style="flex:none" data-act="takeAddPerson">足す</button></div></div>';
  /* 人ごと */
  var groups = P.concat(['']);
  groups.forEach(function (g) {
    var L = takeList(g);
    if (!L.length && g === '') return;
    var sum = 0; L.forEach(function (x) { if (mon(x)) sum += n0(x.仕入値); });
    h += '<h2 class="rk-h2">' + (g ? esc(g) + 'さんが持っていく' : 'まだ決めていない') + '　' + L.length + '点' + (money && L.length ? '・' + yen(sum) : '') + '</h2>';
    if (!L.length) { h += '<div class="rk-empty" style="padding:14px">まだありません。商品の「持っていく人」で ' + esc(g) + ' を押すと入ります</div>'; return; }
    h += L.map(function (x, i) { return takeCard(x, i < 20 ? CIRC.charAt(i) : String(i + 1), P); }).join('');
    h += '<div class="rk-two"><button class="rk-btn o" style="flex:1" data-act="takeCopy" data-v="' + esc(g) + '">' + ico('list', 16) + 'この分の文をコピー</button>'
      + '<button class="rk-btn g" style="flex:1" data-act="takeDone" data-v="' + esc(g) + '">持っていった</button></div>';
  });
  if (all.length) h += '<button class="rk-btn o w" style="margin-top:10px" data-act="takeCopy" data-v="*">' + ico('list', 16) + '全部の文をコピー（LINEに貼れる形）</button>'
    + '<button class="rk-btn d w" style="margin-top:4px" data-act="takeClear">全部外す（持っていくのをやめた）</button>';
  else h += '<div class="rk-empty">まだ入っていません。下の商品から「＋入れる」を押してください。</div>';
  /* 候補 */
  var fo = S.tf || 'sell';
  var C = S.items.filter(function (x) {
    if (isTake(x) || x.ステータス === '売却済' || x.ステータス === '取消') return false;
    if (fo === 'sell') return stageOf(x.ステータス) >= 4;
    if (fo === 'hand') return x.所在 === '自分の手元' || !x.所在;
    return true;
  });
  var q = norm(S.q);
  if (q) C = C.filter(function (x) { return norm([x.ID, x.ブランド, x.型, x.商品名, x.シリアル].join(' ')).indexOf(q) >= 0; });
  h += '<h2 class="rk-h2">ここから選んで入れる</h2>';
  h += '<label class="rk-search">' + ico('search', 20) + '<input data-in="q" placeholder="ブランド・モデル・ID・シリアルで探す" value="' + esc(S.q) + '" aria-label="探す"></label>';
  h += '<div class="rk-chips">' + [['sell', 'リペア確認・販売中'], ['hand', '手元にある'], ['all', '全部']].map(function (c) { return '<button class="rk-chip' + (fo === c[0] ? ' on' : '') + '" data-act="takeFilter" data-v="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>';
  h += C.length ? C.slice(0, 80).map(candCard).join('') + (C.length > 80 ? '<div class="rk-empty">ほかに ' + (C.length - 80) + '件。探す欄で絞ってください</div>' : '') : '<div class="rk-empty">当てはまる商品がありません</div>';
  $('#rk-main').innerHTML = h;
  /* チェックした商品をまとめて動かす */
  var ids = Object.keys(S.tsel).filter(function (k) { return S.tsel[k] && isTake(findItem(k)); });
  if (ids.length) {
    foot('home', '<div style="display:flex;flex-direction:column;gap:6px;width:100%"><b style="font-size:14px">チェックした ' + ids.length + '点を</b><div style="display:flex;gap:6px;flex-wrap:wrap">'
      + P.map(function (n) { return '<button class="rk-btn p" style="flex:1 1 auto" data-act="takeMove" data-p="' + esc(n) + '">' + esc(n) + 'へ</button>'; }).join('')
      + '<button class="rk-btn o" style="flex:1 1 auto" data-act="takeMove" data-p="">まだ決めないへ</button><button class="rk-btn" style="flex:none" data-act="takeUncheck">選ぶのをやめる</button></div></div>');
  }
}
function takeSaveMany(L, patchOf, done) {
  var i = 0; busy(true, '送信中');
  (function next() {
    if (i >= L.length) { busy(false); done && done(); render(); return; }
    var x = L[i++];
    call('saveItem', [patchOf(x), S.me], function (r) { putItem(r); next(); }, function (e) { busy(false); toast(x.ID + ' で止まりました：' + e.message, true); render(); });
  })();
}

function renderBook() {
  topBar('売れた商品のビフォーアフター', true, '');
  navBar('home');
  if (!S.owner) { $('#rk-main').innerHTML = '<div class="rk-empty">パスワードを入れた人だけが見られます</div>'; return; }
  if (S.ecoInfo === undefined) { S.ecoInfo = null; call('ecoInfo', [S.me], function (m) { S.ecoInfo = m || {}; if (S.view === 'book') softRender(); }, function () { S.ecoInfo = {}; }); }
  var q = norm(S.bq || ''), all = S.items.filter(function (x) { return x.ステータス === '売却済' && toN(x.売却額) !== ''; });
  var L = all.filter(function (x) { return !q || norm([x.ID, x.ブランド, x.型, x.商品名, x.売却先, x.シリアル].join(' ')).indexOf(q) >= 0; });
  var so = S.bsort || 'new';
  L.sort(function (a, b) { if (so === 'profit') return bookProfit(b) - bookProfit(a); if (so === 'low') return bookProfit(a) - bookProfit(b); return String(b.売却日 || '').localeCompare(String(a.売却日 || '')); });
  var h = '<label class="rk-search">' + ico('search', 20) + '<input data-bq placeholder="ブランド・モデル・管理番号で絞る（決定で反映）" value="' + esc(S.bq || '') + '" aria-label="絞り込み"></label>';
  h += '<div class="rk-chips">' + [['new', '新しい順'], ['profit', '利益が多い順'], ['low', '利益が少ない順']].map(function (x) { return '<button class="rk-chip' + (so === x[0] ? ' on' : '') + '" data-act="bookSort" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  var g = {}; L.forEach(function (x) { var k = (bookRankBefore(x) || '?') + ' → ' + (bookRankAfter(x) || '未入力'); (g[k] = g[k] || []).push(x); });
  var tot = L.reduce(function (a, x) { return a + bookProfit(x); }, 0);
  h += '<div class="rk-bsum"><b>' + L.length + '件・残った利益 合計 ' + yen(tot) + '（1件あたり ' + yen(L.length ? Math.round(tot / L.length) : 0) + '）</b>'
    + '<table><tr><th>状態の変化</th><th>件数</th><th>平均の売値</th><th>平均の利益</th></tr>' + Object.keys(g).sort().map(function (k) {
      var a = g[k], s = a.reduce(function (t, x) { return t + n0(x.売却額); }, 0), p = a.reduce(function (t, x) { return t + bookProfit(x); }, 0);
      return '<tr><td>' + esc(k) + '</td><td>' + a.length + '</td><td>' + yen(Math.round(s / a.length)) + '</td><td>' + yen(Math.round(p / a.length)) + '</td></tr>';
    }).join('') + '</table><small style="color:var(--sub)">仕入れ時の状態はエコオクのランク（なければ登録した時の状態）。直したあとの状態は各商品の下で選びます</small></div>';
  h += L.length ? L.map(bookCard).join('') : '<div class="rk-empty">売れた商品がありません</div>';
  $('#rk-main').innerHTML = h;
}
function renderEco() {
  topBar('エコオクの仕入れ', true, '');
  var E = S.eco;
  if (!E) {
    foot('home', '');
    $('#rk-main').innerHTML = '<div class="rk-empty">読み込んでいます</div>';
    call('ecoPending', [S.me], function (r) { S.eco = r; S.ecoPick = ecoMatchAll(r); if (S.view === 'eco') render(); },
      function (e) { $('#rk-main').innerHTML = '<div class="rk-empty bad">' + esc(e.message) + '</div>'; });
    return;
  }
  if (!E.wait.length) {
    foot('home', '');
    $('#rk-main').innerHTML = '<div class="rk-empty">振り分け待ちの商品はありません<br><small>エコオクの画面で「リペア管理に送る」を押すと、ここに入ります</small></div>' + ecoSkipBox(E);
    return;
  }
  var cand = {}; E.cands.forEach(function (c) { cand[c.ID] = c; });
  var P = S.ecoPick, n = { own: 0, link: 0, other: 0, skip: 0 };
  E.wait.forEach(function (x) { var v = P[x.落札番号] || 'own'; if (v === 'skip') n.skip++; else if (v.indexOf('l:') === 0) n.link++; else if (v.indexOf('o:') === 0) n.other++; else n.own++; });
  var h = '<div class="rk-info t-blue"><b>全部「うちの商品」で取り込みます。</b>違うものだけ「外す」を押すか、「だれの商品」を変えてください。<br>'
    + '手で登録ずみの商品と同じものは、自動で「つなげる」になっています（写真と落札番号だけ足すので二重になりません）。</div>';
  h += '<div class="rk-kpis"><div class="rk-kpi"><span>新しく登録</span><b>' + n.own + '件</b></div><div class="rk-kpi"><span>登録ずみとつなげる</span><b>' + n.link + '件</b></div><div class="rk-kpi"><span>ほかの人・外す</span><b>' + n.other + '・' + n.skip + '件</b></div></div>';
  h += '<div class="rk-card"><label class="rk-f"><span>仕入れた人（新しく登録する商品）</span><select data-eco-buyer="1">' + opts(S.masters.担当 || [], S.ecoBuyer || S.me) + '</select></label></div>';
  var days = {};
  E.wait.forEach(function (x) { (days[x.仕入日] = days[x.仕入日] || []).push(x); });
  Object.keys(days).sort().reverse().forEach(function (d) {
    h += '<div style="font-weight:900;font-size:15px;margin-top:6px">' + esc(fmtDay(d)) + ' に落札（' + days[d].length + '件）</div>';
    h += days[d].map(function (x) {
      var v = P[x.落札番号] || 'own', skip = v === 'skip';
      var src = x.サムネ ? String(x.サムネ).split('?')[0].replace('assets.ecoauc.com', 'resize.ecoauc.com') + '?w=200&h=200' : '';
      var img = src ? '<img class="rk-th" loading="lazy" src="' + esc(src) + '" alt="">' : '<span class="rk-th">写真なし</span>';
      var tag = skip ? '<span class="rk-st t-gray">外す</span>'
        : v.indexOf('l:') === 0 ? '<span class="rk-st t-green">' + esc(v.slice(2)) + ' とつなげる</span>'
        : v.indexOf('o:') === 0 ? '<span class="rk-st t-plum">' + esc(v.slice(2)) + 'さんの商品</span>'
        : '<span class="rk-st t-blue">うちの商品（新しく登録）</span>';
      var old = v === 'own' && dayDiff(x.仕入日, S.today) > 21 ? '<div class="rk-warn">3週間以上前の落札で、手で登録した商品が見つかりません。売れた・違う商品なら外してください</div>' : '';
      var lc = v.indexOf('l:') === 0 && cand[v.slice(2)] ? '<small style="color:var(--sub)">' + esc(cand[v.slice(2)].型 + '・' + fmtDay(cand[v.slice(2)].仕入日) + ' 登録・' + cand[v.slice(2)].ステータス) + '</small>' : '';
      return '<div class="rk-item" style="border-left-color:var(--' + (skip ? 'gray' : 'blue') + ');' + (skip ? 'opacity:.55' : '') + '"><div class="row">' + img + '<div class="meta"><div class="top"><span>' + esc(x.ブランド) + '・ランク ' + esc(x.ランク) + '</span>' + tag + '</div>'
        + '<div class="name" style="font-size:14px">' + esc(String(x.商品名).replace(/^\s*[\(（][^)）]*[\)）]\s*/, '')) + '</div><div class="money">' + (x.仕入値 !== '' ? '仕入れ ' + yen(x.仕入値) + '・' : '') + '写真 ' + x.写真数 + '枚</div>' + lc + old + '</div></div>'
        + '<div class="rk-two" style="padding:0 12px 12px;align-items:end"><label class="rk-f" style="flex:1"><span>変える</span>' + ecoSel('data-eco="' + esc(x.落札番号) + '"', v, E.cands, x) + '</label>'
        + '<button class="rk-btn ' + (skip ? 'o' : 'd') + '" style="height:46px" data-act="ecoToggle" data-v="' + esc(x.落札番号) + '">' + (skip ? '戻す' : '外す') + '</button></div></div>';
    }).join('');
  });
  h += ecoSkipBox(E);
  $('#rk-main').innerHTML = h;
  var go = E.wait.length - n.skip;
  foot('home', '<button class="rk-btn p big w" data-act="ecoGo">' + go + '件を取り込む' + (n.skip ? '（' + n.skip + '件は外す）' : '') + '</button>');
}
/* エコオクで落札した商品は自動で登録ずみ。登録画面では、まだ届いていないエコオクの商品を先に見せる */
function ecoOpen() { return (S.items || []).filter(function (x) { return x.落札番号 && (x.ステータス === '購入済' || x.ステータス === '仕入済'); }); }
/* エコオクで落札した、まだ登録していない商品。登録の画面を開いたときだけ出す */
function ecoPoolLoad() {
  if (S._poolLoading) return; S._poolLoading = true;
  call('ecoPending', [S.me], function (r) { S._poolLoading = false; S.ecoPool = r; if (S.view === 'new') softRender(); },
    function () { S._poolLoading = false; S.ecoPool = { wait: [] }; });
}
function ecoArrived() {
  if (!S.ecoPool) { ecoPoolLoad(); return '<div class="rk-card"><small style="color:var(--sub)">エコオクで落札した商品を読み込んでいます…</small></div>'; }
  var W = S.ecoPool.wait || []; if (!W.length) return '';
  var days = {}; W.forEach(function (x) { (days[x.仕入日] = days[x.仕入日] || []).push(x); });
  var h = '<div class="rk-card" style="border:2px solid var(--blue)"><b style="font-size:16px">エコオクで落札した商品から選ぶ</b>'
    + '<small style="color:var(--sub)">エコオクで仕入れた商品は入力しなくていいです。自分が仕入れた商品を押して「登録する」を押すと、写真・仕入れ値・ランクが入ります。</small>';
  Object.keys(days).sort().reverse().slice(0, 10).forEach(function (k) {
    h += '<div style="font-weight:900;font-size:14px;margin-top:6px">' + esc(fmtDay(k)) + ' に落札（' + days[k].length + '件）</div><div class="rk-grid">' + days[k].map(function (x) {
      var src = x.サムネ ? String(x.サムネ).split('?')[0].replace('assets.ecoauc.com', 'resize.ecoauc.com') + '?w=300&h=300' : '';
      var on = S.ecoSel === x.落札番号;
      return '<button class="rk-slot" style="' + (on ? 'outline:3px solid var(--blue)' : '') + '" data-act="ecoPick" data-v="' + esc(x.落札番号) + '">' + (src ? '<img class="ph" loading="lazy" src="' + esc(src) + '" alt="">' : '') + '<span>' + esc(String(x.商品名).replace(/^\s*[\(（][^)）]*[\)）]\s*/, '').replace(/LOUIS VUITTON|ルイヴィトン|ヴィトン/g, '').trim().slice(0, 24)) + '</span></button>';
    }).join('') + '</div>';
    var sel = days[k].filter(function (x) { return x.落札番号 === S.ecoSel; })[0];
    if (sel) h += '<div class="rk-card" style="background:var(--soft,#F3F6FB)"><b>' + esc(String(sel.商品名).replace(/^\s*[\(（][^)）]*[\)）]\s*/, '')) + '</b>'
      + '<small style="color:var(--sub)">' + esc(fmtDay(sel.仕入日)) + ' 落札・ランク ' + esc(sel.ランク) + (sel.仕入値 !== '' ? '・仕入れ ' + yen(sel.仕入値) : '') + '・写真 ' + sel.写真数 + '枚</small>'
      + '<label class="rk-f"><span>だれの商品？</span>' + ownerSel('data-eco-owner="1"', S.ecoOwner || '') + '</label>'
      + '<button class="rk-btn p big w" data-act="ecoReg">この商品を登録する</button></div>';
  });
  return h + '</div>';
}
function ecoDupWarn(d) {
  var k = norm(d.型).replace(/ー/g, ''); if (k.length < 2 || !S.ecoPool) return '';
  var hit = (S.ecoPool.wait || []).filter(function (x) { return norm(x.商品名).replace(/ー/g, '').indexOf(k) >= 0; });
  if (!hit.length) return '';
  return '<div class="rk-warn"><b>エコオクで落札したこの商品ではないですか？</b>同じなら、下を押して上から登録してください（写真も入ります）。<div class="rk-chips wrap" style="margin-top:6px">'
    + hit.map(function (x) { return '<button class="rk-chip" data-act="ecoPick" data-v="' + esc(x.落札番号) + '">' + esc(fmtDay(x.仕入日) + ' ' + String(x.商品名).replace(/^\s*[\(（][^)）]*[\)）]\s*/, '').slice(0, 20)) + '</button>'; }).join('') + '</div></div>';
}
function newFootLight() {
  var need = newNeed(), nd = root.querySelector('#rk-bottom .need'), bt = root.querySelector('#rk-bottom [data-act="createItem"]');
  if (!nd || !bt) return;
  nd.textContent = need.length ? 'あと ' + need.length + ' つ：' + need.map(function (x) { return x[1]; }).join('・') : '全部入りました';
  nd.style.color = need.length ? '' : 'var(--green)';
  bt.className = need.length ? 'rk-btn big w' : 'rk-btn p big w'; bt.style.cssText = need.length ? 'background:#E5E7EB;color:#6B7280' : '';
}
function newNeed() {
  var d = S.draft || {}, need = [];
  if (!d.ブランド) need.push(['brand', 'ブランド']); if (!d.型) need.push(['model', 'モデル']); if (toN(d.仕入値) === '') need.push(['price', '仕入れ値']); if (!d.仕入先) need.push(['from', 'どこで買ったか']);
  return need;
}
function newFoot() {
  var need = newNeed();
  foot('new', need.length
    ? '<div class="need">あと ' + need.length + ' つ：' + need.map(function (x) { return x[1]; }).join('・') + '</div><button class="rk-btn big w" style="background:#E5E7EB;color:#6B7280" data-act="createItem">登録する</button>'
    : '<div class="need" style="color:var(--green)">全部入りました</div><button class="rk-btn p big w" data-act="createItem">登録する</button>');
  var fc = $('#rk-bottom').firstElementChild; $('#rk-main').style.paddingBottom = ((fc ? fc.offsetHeight : 0) + 20) + 'px';
}

/* ---------- 月のまとめ ---------- */
function renderSummary() {
  var ym = S.ym || (S.ym = String(S.today || '').slice(0, 7));
  topBar(Number(ym.slice(5)) + (S.owner ? '月のまとめ' : '月の自分の分'), false, '<button class="rk-btn" style="height:38px" data-act="month" data-v="-1">‹ 前</button><button class="rk-btn" style="height:38px;margin-left:4px" data-act="month" data-v="1">次 ›</button>');
  navBar('summary');
  var R = S.report;
  if (!R || R.ym !== ym) {
    $('#rk-main').innerHTML = '<div class="rk-empty">集計しています</div>';
    call('monthReport', [ym, S.me], function (r) { S.report = r; if (S.view === 'summary') render(); });
    return;
  }
  if (R.personal) {
    var me = R.me;
    var ph = '<div class="rk-kpis" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="rk-kpi"><span>この月の自分の取り分</span><b style="color:var(--green)">' + yen(me ? me.pay : 0) + '</b></div>'
      + '<div class="rk-kpi"><span>まだもらっていない</span><b style="color:var(--amber)">' + yen(me ? me.left : 0) + '</b></div></div>';
    ph += '<div class="rk-card"><b style="font-size:15px">内訳（売れた商品ごと）</b>' + (me && me.lines.length ? me.lines.map(function (l) {
      return '<div class="rk-pay"><div class="who"><b>' + esc(l.id + ' ' + (l.nm || '')) + '</b><small>' + esc(l.kind) + '</small></div><b' + (l.yen < 0 ? ' style="color:var(--red)"' : '') + '>' + yen(l.yen) + '</b></div>';
    }).join('') + (me.total < 0 ? '<small style="color:var(--sub)">合計がマイナスなので、この月は0円です</small>' : '') : '<div style="font-size:13px;color:var(--sub)">この月に売れた自分の商品はありません</div>') + '</div>';
    $('#rk-main').innerHTML = ph; return;
  }
  var h = '<div class="rk-kpis" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="rk-kpi"><span>利益</span><b style="color:var(--green)">' + yen(R.利益) + '</b></div><div class="rk-kpi"><span>売れた数</span><b>' + R.件数 + '件</b></div>'
    + '<div class="rk-kpi"><span>在庫にある金額（今）</span><b>' + yen(R.在庫原価) + '</b></div><div class="rk-kpi"><span>利益率</span><b>' + R.利益率 + '%</b></div></div>';
  h += '<div class="rk-card"><b style="font-size:15px">人ごとに払う金額</b>' + (R.people.length ? R.people.map(function (p) {
    var kinds = {}; p.lines.forEach(function (l) { kinds[l.kind] = (kinds[l.kind] || 0) + 1; });
    return '<div class="rk-pay"><div class="who"><b>' + esc(p.name) + '</b><small>' + Object.keys(kinds).map(function (k) { return k + kinds[k] + '件'; }).join('・') + (p.total < 0 ? '（合計マイナスのため0円）' : '') + '</small></div><b>' + yen(p.pay) + '</b>'
      + (p.left > 0 ? '<span class="rk-st t-amber">まだ ' + yen(p.left) + '</span>' : '<span class="rk-st t-green">払った</span>') + '</div>';
  }).join('') : '<div style="font-size:13px;color:var(--sub)">この月に売れた商品はありません</div>')
    + '<button class="rk-btn k w" data-act="copyReport">振込用にコピーする</button></div>';
  var RD = R.代理;
  if (RD && (RD.売れた || RD.代行料 || RD.在庫件数)) {
    h += '<div class="rk-card"><b style="font-size:15px">ほかの人の商品（代理で仕入れ）</b><small style="color:var(--sub)">上の利益には入れていません</small>'
      + '<div class="rk-pay"><div class="who"><b>こっちの利益（代行料）</b><small>この月に仕入れた分</small></div><b style="color:var(--green)">' + yen(RD.代行料) + '</b></div>'
      + '<div class="rk-pay"><div class="who"><b>売れた</b><small>売上 ' + yen(RD.売上) + '</small></div><b>' + RD.売れた + '件</b></div>'
      + Object.keys(RD.人).map(function (n) { var q = RD.人[n]; return '<div class="rk-pay"><div class="who"><b>' + esc(n) + ' さんの利益</b><small>' + q.件数 + '件売れた</small></div><b>' + yen(q.利益) + '</b></div>'; }).join('')
      + '<div class="rk-pay"><div class="who"><b>まだ売れていない</b></div><b>' + RD.在庫件数 + '件</b></div></div>';
  }
  if (R.赤字.length) h += '<div class="rk-card"><b style="font-size:15px">赤字の商品</b><small style="color:var(--sub)">仕入れした人から引く・翌月に持ち越さない</small>' + R.赤字.map(function (x) {
    return '<div style="display:flex;justify-content:space-between;font-size:14px"><span>' + esc(x.id + ' ' + x.name) + '</span><b style="color:var(--red)">' + yen(x.yen) + '</b></div>';
  }).join('') + '</div>';
  $('#rk-main').innerHTML = h;
}

/* ========== 重ねて出す画面 ========== */
var HS = [], SILENT = 0;
function navPush(k) { try { history.pushState({ rk: HS.length + 1 }, ''); HS.push(k); } catch (e) {} }
function navPop(k) { var i = HS.lastIndexOf(k); if (i < 0) return; var n = HS.length - i; HS.length = i; SILENT++; try { history.go(-n); } catch (e) { SILENT--; } }
function navReset() { if (!HS.length) return; var n = HS.length; HS.length = 0; SILENT++; try { history.go(-n); } catch (e) { SILENT--; } }
window.addEventListener('popstate', function () {
  if (SILENT > 0) { SILENT--; return; }
  var k = HS.pop(); if (!k) return;
  if (k === 'cam') { camStop(); render(); }
  else if (k === 'ov') { S.ov = null; renderOv(); render(); }
  else if (k === 'who') { if (S.me && S.known) { S.view = S._prevView || 'home'; render(); } }
  else if (k === 'item') { itemBack(); }
});
function itemBack() { S.view = S.stack.pop() || 'list'; if (S.view === 'item') S.view = 'list'; S.cur = null; S.more = false; S._hist = null; render(); }
function openOv(o) { if (!S.ov) navPush('ov'); S.ov = o; renderOv(); }
function closeOv() { if (S.ov) navPop('ov'); S.ov = null; renderOv(); render(); }
function renderOv() {
  var box = $('#rk-ov');
  var o = S.ov;
  if (!o) { box.innerHTML = ''; return; }
  var f = { slotMenu: ovSlotMenu, rename: ovRename, photoCheck: ovPhotoCheck, marks: ovMarks, fixed: ovFixed, compare: ovCompare, model: ovModel, sold: ovSold, pause: ovPause, reject: ovReject, viewPhoto: ovViewPhoto, imp: ovImport, clean: ovClean, del: ovDel, assign: ovAssign, bulk: ovBulk }[o.type];
  box.innerHTML = f ? f(o) : '';
}
function ovHead(title, right) {
  return '<header class="rk-top"><button class="rk-icon" data-act="closeOv" aria-label="閉じる">' + ico('back', 24) + '</button><h1>' + title + '</h1>' + (right || '') + '</header>';
}
/* 名前を変える（エコオクで「アルマ」とだけ入った商品を「アルマPM」などに直す） */
function renCands(it, brand, cur) {
  var src = String(it.商品名 || ''), nn = norm(src), out = [];
  function add(v) { v = String(v || '').trim(); if (v && out.indexOf(v) < 0 && v !== cur) out.push(v); }
  var SZ = /^[\s　]*(PPM|PM|MM|GM|GMM|BB|NM|MINI|ミニ|ナノ|NANO|\d{2})(?![A-Za-z0-9])/i;
  [cur, it.型].forEach(function (b) { if (!b) return; var i = src.indexOf(b); if (i >= 0) { var m = src.slice(i + b.length).match(SZ); if (m) add(b + m[1].toUpperCase()); } });
  (S.types || []).forEach(function (t) {
    if (norm(t.ブランド) !== norm(brand)) return;
    var k = norm(t.型名);
    if (k.length >= 2 && (nn.indexOf(k) >= 0 || (cur && k.indexOf(norm(cur)) === 0 && k !== norm(cur)))) add(t.型名);
  });
  return out.slice(0, 12);
}
function ovSlotMenu(o) {
  var it = S.cur, p = photo(o.g === 'B' ? it.写真前 : it.写真後, o.s);
  var h = '<div class="rk-next"><small>' + esc(it.ID) + '・' + (o.g === 'B' ? '直す前' : '直したあと') + '</small><h2>' + esc(o.s) + '</h2></div>';
  if (p) h += '<button data-act="slotBig" style="border:none;padding:0;background:none;width:100%;cursor:pointer"><img src="' + thumb(p.id, 800) + '" style="width:100%;max-height:42vh;object-fit:contain;border-radius:12px;background:#F3F4F6;display:block" alt=""><small style="color:var(--sub)">写真を押すと大きくなり、左右にスライドして全部見られます</small></button>';
  if (o.swap) {
    var L = o.g === 'B' ? it.写真前 : it.写真後;
    h += '<div class="rk-f"><span>どの枠と入れ替えますか？（押すとその枠の写真と入れ替わります）</span><div style="display:flex;flex-wrap:wrap;gap:6px">'
      + allSlots(it).filter(function (x) { return x !== o.s; }).map(function (x) { return '<button class="rk-chip" data-act="slotSwapTo" data-v="' + esc(x) + '">' + esc(x) + (photo(L, x) ? '' : '（空き）') + '</button>'; }).join('') + '</div></div>';
    h += '<button class="rk-btn w" data-act="slotSwap">やめる</button>';
    return sheetWrap(h);
  }
  if (!p) {
    h += '<div class="rk-two"><button class="rk-btn p big w" data-act="slotCam">' + ico('cam', 18) + '撮る</button>'
      + '<button class="rk-btn p big w" data-act="slotAlbum">' + ico('img', 18) + '写真を選ぶ</button></div>';
    if (o.g === 'A' && navigator.mediaDevices && photo(it.写真前, o.s)) h += '<button class="rk-btn o w" data-act="slotShoot" data-g="A" data-s="' + esc(o.s) + '">' + ico('cam', 16) + '直す前の写真に重ねて撮る</button>';
    return sheetWrap(h);
  }
  h += '<button class="rk-btn o w" data-act="slotBig">' + ico('img', 16) + '大きく見る</button>';
  h += '<div class="rk-two"><button class="rk-btn p big w" data-act="slotCam">' + ico('cam', 18) + '撮り直す</button>'
    + '<button class="rk-btn p big w" data-act="slotAlbum">' + ico('img', 18) + '写真を選ぶ</button></div>';
  if (o.g === 'A' && navigator.mediaDevices && photo(it.写真前, o.s)) h += '<button class="rk-btn o w" data-act="slotShoot" data-g="A" data-s="' + esc(o.s) + '">' + ico('cam', 16) + '直す前の写真に重ねて撮る</button>';
  h += '<button class="rk-btn o w" data-act="slotSwap">' + ico('swap', 16) + '別の枠と入れ替える</button>';
  h += '<button class="rk-btn d w" data-act="slotDel">' + ico('x', 16) + 'この写真を消す</button>';
  return sheetWrap(h);
}
function ovRename(o) {
  var it = S.cur, c = renCands(it, o.ブランド, o.型);
  var h = '<div class="rk-next"><small>' + esc(it.ID) + '</small><h2>名前を変える</h2>' + (it.商品名 ? '<p>元の名前：' + esc(it.商品名) + '</p>' : '') + '</div>';
  h += '<label class="rk-f"><span>ブランド</span><select data-ren="ブランド">' + opts([''].concat(S.masters.ブランド || []), o.ブランド) + '</select></label>';
  h += '<label class="rk-f"><span>モデル名（サイズまで入れる。例：アルマPM、スピーディ30）</span><input id="rk-renin" data-ren="型" value="' + esc(o.型) + '"></label>';
  if (c.length) h += '<div class="rk-f"><span>候補（押すと入ります）</span><div style="display:flex;flex-wrap:wrap;gap:6px">' + c.map(function (v) { return '<button class="rk-chip" data-act="renPick" data-v="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div></div>';
  h += '<button class="rk-btn p big w" data-act="renOk">この名前にする</button>';
  return sheetWrap(h);
}
function sheetWrap(inner) { return '<div class="rk-sheet-bg" data-act="closeOv"></div><div class="rk-sheet"><button class="rk-icon rk-x" data-act="closeOv" aria-label="閉じる">' + ico('x', 22) + '</button><div class="grab"></div>' + inner + '</div>'; }

/* --- まとめて選んだ写真の確認（2枚押すと入れ替え） --- */
function ovPhotoCheck(o) {
  var h = '<div class="rk-ov">' + ovHead('写真の確認', '<span class="sub">' + esc(S.cur.ID) + '</span>') + '<div class="rk-main">';
  h += '<div class="rk-info t-blue">撮った時間の順に、決まった順番の枠へ入れました。違うところは、2枚を続けて押すと入れ替わります。</div>';
  h += '<div class="rk-grid">' + o.slots.map(function (s, i) {
    var f = o.files[i];
    var inner = f ? '<img class="ph" src="' + f.url + '" alt="">' : '<span class="ph"></span>';
    return '<button class="rk-slot' + (o.sel === i ? ' sel' : '') + '" data-act="swap" data-v="' + i + '">' + inner + '<span>' + (i + 1) + '. ' + esc(s) + (OPT_SLOTS.indexOf(s) >= 0 ? '（あれば）' : '') + '</span></button>';
  }).join('') + '</div>';
  if (o.sel !== null && o.sel !== undefined) h += '<div class="rk-info t-amber"><b>' + (o.sel + 1) + '. ' + esc(o.slots[o.sel]) + ' を選んでいます：</b>入れ替える写真をもう1枚押す</div>';
  if (o.extra) h += '<div class="rk-info t-red">枠より多い' + o.extra + '枚は入れていません</div>';
  h += '</div><div class="rk-bar"><button class="rk-btn p big w" data-act="photoCheckOk">この並びで決める（送信）</button></div></div>';
  return h;
}

/* --- 丸を付ける --- */
function ovMarks(o) {
  var it = S.cur, slots = allSlots(it).filter(function (s) { return photo(it.写真前, s); });
  if (!o.slot || slots.indexOf(o.slot) < 0) o.slot = slots[0];
  var p = photo(it.写真前, o.slot);
  var mk = o.marks;
  var h = '<div class="rk-ov">' + ovHead('直すところに丸', '<span class="sub">' + esc(it.ID) + '</span>') + '<div class="rk-main">';
  h += '<div class="rk-chips">' + slots.map(function (s) {
    var n = mk.filter(function (m) { return m.s === s; }).length;
    return '<button class="rk-chip' + (s === o.slot ? ' on' : '') + '" data-act="markSlot" data-v="' + esc(s) + '">' + esc(s) + (n ? ' ' + n : '') + '</button>';
  }).join('') + '</div>';
  h += '<div class="rk-canvas" id="rk-mk" data-act="markTap"><img src="' + thumb(p.id, 1000) + '" alt="">'
    + mk.filter(function (m) { return m.s === o.slot; }).map(function (m) {
      return '<span class="rk-circ' + (o.selN === m.n ? ' sel' : '') + '" style="left:' + (m.x * 100) + '%;top:' + (m.y * 100) + '%;width:' + (m.r * 200) + '%;aspect-ratio:1"><i>' + m.n + '</i></span>';
    }).join('') + '</div>';
  h += '<div style="font-size:12px;color:var(--sub);text-align:center">写真を押すと丸が付きます。丸を押すと選べます</div>';
  var sel = mk.filter(function (m) { return m.n === o.selN; })[0];
  if (sel) {
    h += '<div class="rk-card"><div style="display:flex;align-items:center;gap:8px"><span class="rk-num">' + sel.n + '</span><b style="flex:1">この丸</b><button class="rk-btn d" style="height:38px" data-act="markDel">消す</button></div>'
      + '<label class="rk-f"><span>大きさ</span><input type="range" class="rk-range" min="4" max="40" value="' + Math.round(sel.r * 100) + '" data-in="markR"></label>'
      + '<label class="rk-f"><span>場所</span><select data-in="markPart">' + opts([''].concat(PARTS), sel.part) + '</select></label>'
      + '<label class="rk-f"><span>どんな状態？</span><input data-in="markText" value="' + esc(sel.text) + '" placeholder="例　角の擦れ（色はげ）"></label></div>';
  }
  h += '<div class="rk-card">' + (mk.length ? mk.map(markRow).join('') : '<div style="font-size:13px;color:var(--sub)">まだ丸がありません</div>') + '</div>';
  h += '<p style="margin:0;font-size:12px;color:var(--sub)">丸を付けた場所は、直したあとの写真にも同じ位置で出ます。</p></div>';
  h += '<div class="rk-bar"><button class="rk-btn p big w" data-act="marksOk">これで決める</button></div></div>';
  return h;
}

/* --- 直したところ --- */
function manualCases(part) {
  if (typeof window.D === 'undefined' || !window.D) return [];
  var PM = { '持ち手': /持ち手|肩紐|ハンドル|ショルダー/, 'コバ': /フチ|パイピング|合わせ目|コバ/, '内装': /内装|内袋|ポケット|カード段|小銭|内側|裏地/,
    '金具': /ボタン|鋲|ホック|南京錠|プレート|引き手|紐通し|金具/, '底・角': /底面|角|擦れ/, '外装全体': /全体|本体/, 'ファスナー': /ファスナー/, 'ロゴ周り': /ロゴ|イニシャル|刻印|箔押し/ };
  var re = PM[part]; if (!re) return [];
  var mat = S.cur.素材;
  return window.D.filter(function (x) { return re.test(x.p || '') || (part === 'コバ' && x.m === 'コバ') || (part === '内装' && x.m === '内装') || (part === '金具' && x.m === '金具'); })
    .sort(function (a, b) { return (a.m === mat ? 0 : 1) - (b.m === mat ? 0 : 1); }).slice(0, 4);
}
function ovFixed(o) {
  var it = S.cur, mk = marksOf(it);
  var h = '<div class="rk-ov">' + ovHead('直したところ', '<span class="sub">' + esc(it.ID) + '</span>') + '<div class="rk-main">';
  mk.forEach(function (m) {
    var f = o.fx.filter(function (x) { return String(x.n) === String(m.n); })[0];
    if (!f) { f = { n: m.n, s: m.s, part: m.part, text: m.text, did: [], result: '' }; o.fx.push(f); }
    var pb = photo(it.写真前, m.s), pa = photo(it.写真後, m.s);
    var tags = DID.slice();
    (f.did || []).forEach(function (d) { if (tags.indexOf(d) < 0) tags.push(d); });
    h += '<section class="rk-card"><div style="display:flex;align-items:center;gap:10px"><span class="rk-num">' + m.n + '</span><b style="flex:1">' + esc(m.part || '') + '　' + esc(m.text || '') + '</b>'
      + (pb ? '<span class="rk-crop" style="width:44px;' + cropStyle(pb.id, m) + '"></span>' : '') + (pa ? '<span class="rk-crop" style="width:44px;' + cropStyle(pa.id, m) + '"></span>' : '') + '</div>'
      + (f.redo ? '<div class="rk-warn">ここはやり直し</div>' : '')
      + '<div style="display:flex;flex-wrap:wrap;gap:6px">' + tags.map(function (t) { return '<button class="rk-tag' + ((f.did || []).indexOf(t) >= 0 ? ' on' : '') + '" data-act="fxDid" data-n="' + m.n + '" data-v="' + esc(t) + '">' + esc(t) + '</button>'; }).join('')
      + '<button class="rk-tag" data-act="fxAddDid" data-n="' + m.n + '">＋ ほか</button></div>';
    var cases = manualCases(m.part);
    if (cases.length) h += '<div style="font-size:12px;color:var(--sub)">マニュアルの手順から選ぶ：</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + cases.map(function (c) {
      var name = c.sym + '（' + c.m + '）';
      return '<button class="rk-tag' + ((f.did || []).indexOf(name) >= 0 ? ' on' : '') + '" data-act="fxDid" data-n="' + m.n + '" data-v="' + esc(name) + '" data-case="' + esc(c.id) + '">' + esc(name) + '</button>';
    }).join('') + '</div>';
    h += '<div class="rk-res">' + RESULTS.map(function (r) { return '<button class="' + r[2] + (f.result === r[0] ? ' on' : '') + '" data-act="fxRes" data-n="' + m.n + '" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div></section>';
  });
  o.fx.filter(function (x) { return x.extra; }).forEach(function (f, i) {
    h += '<section class="rk-card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">丸の外：' + esc(f.part) + '</b><button class="rk-btn d" style="height:36px" data-act="fxDelExtra" data-v="' + i + '">消す</button></div><div style="font-size:14px">' + esc((f.did || []).join('・')) + '</div></section>';
  });
  h += '<button class="rk-btn w" style="border-style:dashed" data-act="fxExtra">＋ 丸の外で直したところを足す</button>';
  var text = o.sumEdited ? o.sum : makeSummary(o.fx, mk);
  o.sum = text;
  h += '<div class="rk-sum"><b>まとめ（出品・報告にそのまま使える文）</b><textarea data-in="sum">' + esc(text) + '</textarea><small style="color:var(--sub)">自動で作ります。書き直してもかまいません</small></div>';
  h += '</div><div class="rk-bar"><button class="rk-btn p big w" data-act="fixedOk">保存する</button></div></div>';
  return h;
}
function makeSummary(fx, mk) {
  var parts = [];
  mk.forEach(function (m) {
    var f = fx.filter(function (x) { return String(x.n) === String(m.n); })[0];
    if (!f || !f.result) return;
    var what = (m.text || m.part || 'この部分');
    var how = (f.did || []).filter(function (d) { return d.indexOf('（') < 0; }).join('と') || (f.did || []).join('と');
    if (f.result === '直った') parts.push(what + 'を' + (how ? how + 'で' : '') + '修復しました。');
    else if (f.result === '軽くなった') parts.push(what + 'は' + (how ? how + 'で' : '') + '目立たなくなっています（完全には消えていません）。');
    else parts.push(what + 'は直していません（直らない状態です）。');
  });
  fx.filter(function (x) { return x.extra && (x.did || []).length; }).forEach(function (f) { parts.push((f.part || 'ほかの部分') + 'も' + f.did.join('と') + 'をしています。'); });
  return parts.join('');
}

/* --- ビフォーアフター --- */
function ovCompare(o) {
  var it = S.cur, slots = allSlots(it).filter(function (s) { return photo(it.写真前, s) && photo(it.写真後, s); });
  if (!slots.length) return '<div class="rk-ov">' + ovHead('ビフォーアフター') + '<div class="rk-empty">前と後の両方がそろった写真がまだありません</div></div>';
  if (!o.slot || slots.indexOf(o.slot) < 0) {
    var withMark = slots.filter(function (s) { return marksOf(it).some(function (m) { return m.s === s; }); });
    o.slot = withMark[0] || slots[0];
  }
  var pb = photo(it.写真前, o.slot), pa = photo(it.写真後, o.slot), pos = o.pos === undefined ? 50 : o.pos;
  var mk = marksOf(it).filter(function (m) { return m.s === o.slot; });
  var circles = mk.map(function (m) { return '<span class="rk-circ" style="left:' + (m.x * 100) + '%;top:' + (m.y * 100) + '%;width:' + (m.r * 200) + '%;aspect-ratio:1"><i>' + m.n + '</i></span>'; }).join('');
  var h = '<div class="rk-ov">' + ovHead('ビフォーアフター', '<span class="sub">' + esc(it.ID) + '</span>') + '<div class="rk-main">';
  h += '<div class="rk-pair" style="background:#E5E7EB;border-radius:10px;padding:3px;gap:3px"><button class="rk-btn" style="height:38px;border:none;' + (o.mode !== 'side' ? '' : 'background:transparent') + '" data-act="cmpMode" data-v="slide">スライドで比べる</button><button class="rk-btn" style="height:38px;border:none;' + (o.mode === 'side' ? '' : 'background:transparent') + '" data-act="cmpMode" data-v="side">並べて比べる</button></div>';
  if (o.mode === 'side') {
    var all = marksOf(it);
    h += all.length ? '<div class="rk-pair">' + all.map(function (m) {
      var b = photo(it.写真前, m.s), a = photo(it.写真後, m.s);
      return '<div class="rk-card" style="padding:10px;gap:6px"><b style="font-size:13px"><span style="color:var(--mark)">' + m.n + '</span> ' + esc(m.text || m.part || '') + '</b><div class="rk-pair" style="gap:6px">'
        + '<div><div class="rk-crop" style="' + (b ? cropStyle(b.id, m) : '') + '"></div><div style="font-size:11px;text-align:center;color:var(--sub)">前</div></div>'
        + '<div><div class="rk-crop" style="' + (a ? cropStyle(a.id, m) : '') + '"></div><div style="font-size:11px;text-align:center;color:var(--sub)">後</div></div></div></div>';
    }).join('') + '</div>' : '<div class="rk-empty">丸がない商品です</div>';
  } else {
    h += '<div class="rk-chips">' + slots.map(function (s) { return '<button class="rk-chip' + (s === o.slot ? ' on' : '') + '" data-act="cmpSlot" data-v="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
    h += '<div class="rk-cmp" id="rk-cmp"><img src="' + thumb(pa.id, 1000) + '" alt="後">'
      + '<div class="bf" id="rk-cmp-bf" style="clip-path:inset(0 ' + (100 - pos) + '% 0 0)"><img src="' + thumb(pb.id, 1000) + '" alt="前"></div>' + circles
      + '<span class="line" id="rk-cmp-line" style="left:' + pos + '%"></span><span class="lb" style="left:10px;background:rgba(17,24,39,.8)">前</span><span class="lb" style="right:10px;background:var(--green)">後</span></div>';
    h += '<input type="range" class="rk-range" min="0" max="100" value="' + pos + '" data-in="cmpPos" aria-label="前と後の境目">';
    h += '<div style="font-size:12px;color:var(--sub);text-align:center">左右に動かして見比べる</div>';
  }
  h += '</div><div class="rk-bar"><button class="rk-btn k big w" data-act="saveCompare">比較の画像を保存（出品・報告用）</button></div></div>';
  return h;
}

/* --- モデルを選ぶ --- */
function ovModel(o) {
  var brand = o.brand;
  var q = norm(o.q || '');
  var used = {};
  S.items.forEach(function (x) { var k = norm(x.ブランド) + '|' + norm(x.型); used[k] = (used[k] || 0) + 1; });
  var cand = S.types.filter(function (t) { return (!brand || norm(t.ブランド) === norm(brand)) && (!q || norm(t.型名).indexOf(q) >= 0); })
    .sort(function (a, b) { return (used[norm(b.ブランド) + '|' + norm(b.型名)] || 0) - (used[norm(a.ブランド) + '|' + norm(a.型名)] || 0); });
  var h = '<div class="rk-ov">' + ovHead('モデルを選ぶ') + '<div class="rk-main">';
  h += '<div class="rk-chips">' + (S.masters.ブランド || []).map(function (b) { return '<button class="rk-chip' + (norm(b) === norm(brand) ? ' on' : '') + '" data-act="modelBrand" data-v="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') + '</div>';
  h += '<label class="rk-search" style="border:2px solid var(--blue)">' + ico('search', 20) + '<input id="rk-mq" data-in="modelQ" value="' + esc(o.q || '') + '" placeholder="モデル名を打つ（ひらがなでもOK）" aria-label="モデルを探す"></label>';
  h += '<div style="font-size:12px;color:var(--sub);font-weight:700">候補（よく使う順）</div><div class="rk-card" style="padding:0;overflow:hidden;gap:0" id="rk-mlist">' + modelList(cand) + '</div>';
  h += '<div class="rk-card"><b>候補にないとき</b><span style="font-size:13px;color:#374151">上の欄にモデル名を打ってから、下のボタンを押すと新しく登録できます。予測変換で別の言葉になっていないか確認してください。</span><button class="rk-btn o w" data-act="modelNew">「' + esc(o.q || '') + '」を新しく登録する</button></div>';
  h += '</div></div>';
  return h;
}
function modelList(cand) {
  if (!cand.length) return '<div style="padding:14px;font-size:13px;color:var(--sub)">見つかりません</div>';
  return cand.slice(0, 30).map(function (t) {
    return '<button class="rk-opt" data-act="modelPick" data-b="' + esc(t.ブランド) + '" data-v="' + esc(t.型名) + '"><span><b>' + esc(t.型名) + '</b><small>' + esc([t.ブランド, t.素材, t.目安 ? '目安 ' + yen(t.目安) : ''].filter(String).join('・')) + '</small></span></button>';
  }).join('');
}

/* --- 売れた --- */
function ovSold(o) {
  var it = S.cur, d = o.d;
  var sellers = ['メルカリ', 'ヤフオク'].concat((S.masters.売却先 || []).filter(function (s) { return s !== 'メルカリ' && s !== 'ヤフオク'; })).slice(0, 6);
  var x = {}; Object.keys(it).forEach(function (k) { x[k] = it[k]; });
  Object.keys(d).forEach(function (k) { x[k] = d[k]; });
  var sh = shares(x);
  var h = '<div><div class="rk-next"><small>' + esc(it.ブランド + '・' + it.ID) + '</small><h2>' + esc(it.型 || it.商品名) + 'が売れた</h2></div></div>';
  h += '<div class="rk-f"><span>どこに売れた？</span><div class="rk-chips" style="flex-wrap:wrap">' + sellers.map(function (s) { return '<button class="rk-chip' + (d.売却先 === s ? ' on' : '') + '" data-act="soldTo" data-v="' + esc(s) + '">' + esc(s) + '</button>'; }).join('')
    + '<select data-sold="売却先" style="height:36px;border-radius:999px;border:1px solid var(--line);padding:0 10px;font-size:13px">' + opts([''].concat(S.masters.売却先 || []), sellers.indexOf(d.売却先) < 0 ? d.売却先 : '') + '</select></div></div>';
  h += '<div class="rk-two"><label class="rk-f"><span>売れた金額（円）</span><input inputmode="numeric" data-sold="売却額" value="' + esc(d.売却額) + '"></label><label class="rk-f"><span>手数料（円）</span><input inputmode="numeric" data-sold="手数料" value="' + esc(d.手数料) + '"></label></div>';
  h += '<div class="rk-two"><label class="rk-f"><span>送料（円）</span><input inputmode="numeric" data-sold="送料" value="' + esc(d.送料) + '"></label><label class="rk-f"><span>売れた日</span><input type="date" data-sold="売却日" value="' + esc(d.売却日) + '"></label></div>';
  h += '<div class="rk-calc" id="rk-soldcalc">' + soldCalc(sh, x) + '</div>';
  var ok = d.売却先 && toN(d.売却額) !== '';
  h += '<button class="rk-btn g big w" data-act="soldOk"' + (ok ? '' : ' disabled') + '>売却済みにする</button>';
  return sheetWrap(h);
}
function soldCalc(sh, x) {
  var h = '<div><span>利益</span><b style="color:' + (sh.before < 0 ? 'var(--red)' : 'var(--green)') + '">' + yen(sh.before) + '</b></div>';
  sh.parts.forEach(function (p) { h += '<div><span>リペア（' + esc(p.name) + '）</span><b>' + yen(p.yen) + '</b></div>'; });
  h += '<div><span>仕入れ（' + esc(x.仕入れ担当 || '—') + '）</span><b>' + yen(sh.buy) + '</b></div>';
  if (sh.fund) h += '<div><span>資金（' + esc(x.資金) + '）</span><b>' + yen(sh.fund) + '</b></div>';
  h += '<div><span>はちに残る</span><b>' + yen(sh.left) + '</b></div>';
  return h;
}

/* --- 今日はここまで --- */
function ovAssign(o) {
  var it = S.cur, ms = S.masters || {}, job = ms.仕事 || {};
  var cand = (ms.担当 || []).filter(function (n) { var j = job[n] || '両方'; return j === 'リペア' || j === '両方'; });
  o.names.forEach(function (n) { if (cand.indexOf(n) < 0) cand.unshift(n); });
  var h = '<div class="rk-next"><small>' + esc(it.ID) + '</small><h2>リペアした人を変える</h2><p>押した人がリペアした人になります。2人以上選ぶと、リペアの取り分を人数で分けます。</p></div>';
  h += '<div style="display:flex;flex-wrap:wrap;gap:8px">' + cand.map(function (n) {
    var i = o.names.indexOf(n);
    return '<button class="rk-tag' + (i >= 0 ? ' on' : '') + '" data-act="asgTog" data-v="' + esc(n) + '">' + (i >= 0 ? (i + 1) + '. ' : '') + esc(n) + '</button>';
  }).join('') + '</div>';
  h += '<small style="color:var(--sub)">今：' + (o.names.length ? esc(o.names.join('・')) : 'だれもいない') + '</small>';
  h += '<button class="rk-btn p big w" data-act="asgOk">これで決める</button>';
  return sheetWrap(h);
}
function ovPause(o) {
  var h = '<div class="rk-next"><small>' + esc(S.cur.ID) + '</small><h2>今日はここまで</h2><p>書いた内容は、続きを受ける人がいちばん上で見ます。</p></div>';
  h += '<label class="rk-f"><span>終わったところ</span><textarea data-pause="done" placeholder="例　持ち手のコバ塗り（1回目）、内装のベタつき除去">' + esc(o.done || '') + '</textarea></label>';
  h += '<label class="rk-f"><span>残りの作業</span><textarea data-pause="left" placeholder="例　コバ塗り2回目と磨き、底の角の補色">' + esc(o.left || '') + '</textarea></label>';
  h += o.photo ? '<img src="' + thumb(o.photo, 600) + '" style="width:100%;border-radius:10px" alt="">' : '<button class="rk-btn o w" data-act="pausePhoto">' + ico('cam', 18) + '今の状態の写真を撮る（なくてもOK）</button>';
  var ok = String(o.done || '').trim() && String(o.left || '').trim();
  h += '<button class="rk-btn a big w" data-act="pauseOk"' + (ok ? '' : ' disabled') + '>続きの仕事にする</button>';
  return sheetWrap(h);
}

/* --- やり直し --- */
function ovReject(o) {
  var it = S.cur, mk = marksOf(it);
  var h = '<div class="rk-next"><small>' + esc(it.ID) + '</small><h2>やり直してもらう</h2></div>';
  if (mk.length) h += '<div class="rk-f"><span>やり直す丸</span><div style="display:flex;flex-wrap:wrap;gap:6px">' + mk.map(function (m) { return '<button class="rk-tag' + (o.marks.indexOf(m.n) >= 0 ? ' on' : '') + '" data-act="rejMark" data-v="' + m.n + '">' + m.n + ' ' + esc(m.text || m.part || '') + '</button>'; }).join('') + '</div></div>';
  h += '<label class="rk-f"><span>理由</span><select data-rej="reason">' + opts([''].concat(S.reject || ['色ムラがある', 'ツヤが足りない', '拭き残し・汚れ残り', '削りすぎ', '写真が不鮮明', '別の箇所が未対応']), o.reason) + '</select></label>';
  h += '<label class="rk-f"><span>ひとこと</span><input data-rej="note" value="' + esc(o.note || '') + '"></label>';
  h += '<button class="rk-btn d big w" data-act="rejectOk"' + (o.reason ? '' : ' disabled') + '>やり直しで戻す</button>';
  return sheetWrap(h);
}
/* --- 名前・モデルの整理 --- */
var CLEAN_KINDS = [['モデル', 'モデル'], ['担当', '人の名前'], ['ブランド', 'ブランド'], ['仕入先', '仕入先'], ['売却先', '売り先'], ['deleted', '削除した商品']];
function nameUsage(kind) {
  var F = { '担当': ['仕入れ担当', 'リペア担当', '検品者', '資金'], 'ブランド': ['ブランド'], '仕入先': ['仕入先'], '売却先': ['売却先', '査定先'] }[kind] || [];
  var u = {};
  S.items.forEach(function (x) {
    if (kind === 'モデル') { var k = x.ブランド + '|' + x.型; u[k] = (u[k] || 0) + 1; return; }
    F.forEach(function (f) { if (x[f]) u[x[f]] = (u[x[f]] || 0) + 1; });
    if (kind === '担当') list(x.リペア参加者).forEach(function (n) { if (n !== x.リペア担当) u[n] = (u[n] || 0) + 1; });
  });
  return u;
}
function nameList(kind) {
  if (kind === 'モデル') return S.types.map(function (t) { return { v: t.型名, b: t.ブランド, label: t.型名, sub: t.ブランド }; });
  return (S.masters[kind] || []).map(function (n) { return { v: n, label: n, sub: kind === '担当' ? (S.masters.仕事 || {})[n] || '' : '' }; });
}
/* 似ている名前の組（「ほーりー」と「ホーリー」、「ルイ・ヴィトン」と「ルイヴィトン」など） */
function similarGroups() {
  var out = [];
  ['担当', 'ブランド', '仕入先', '売却先', 'モデル'].forEach(function (kind) {
    var g = {};
    nameList(kind).forEach(function (x) { var k = (x.b ? norm(x.b) + '|' : '') + (kind === '担当' ? norm(x.v).replace(/[0-9]+$/, '') : norm(x.v)); (g[k] = g[k] || []).push(x); });
    Object.keys(g).forEach(function (k) { if (g[k].length > 1) out.push({ kind: kind, items: g[k] }); });
  });
  return out;
}
function ovClean(o) {
  var kind = o.kind || 'モデル';
  var h = '<div class="rk-ov">' + ovHead('名前・モデルの整理') + '<div class="rk-main">';
  h += '<div class="rk-chips">' + CLEAN_KINDS.map(function (k) { return '<button class="rk-chip' + (k[0] === kind ? ' on' : '') + '" data-act="cleanKind" data-v="' + k[0] + '">' + k[1] + '</button>'; }).join('') + '</div>';
  if (kind === 'deleted') {
    h += '<div class="rk-info t-gray">削除した商品は一覧と集計から消えています。シートには残っているので、元に戻せます。</div>';
    h += S.deleted.length ? S.deleted.map(function (x) {
      return '<div class="rk-card" style="flex-direction:row;align-items:center;gap:10px"><span style="flex:1;min-width:0"><b>' + esc(x.ID + ' ' + (x.型 || '')) + '</b><br><small style="color:var(--sub)">' + esc([x.ブランド, x.date + ' ' + (x.by || '') + 'が削除', x.reason].filter(String).join('・')) + '</small></span><button class="rk-btn o" style="height:40px" data-act="restoreItem" data-v="' + esc(x.ID) + '">元に戻す</button></div>';
    }).join('') : '<div class="rk-empty">削除した商品はありません</div>';
    return h + '</div></div>';
  }
  var sim = similarGroups().filter(function (g) { return g.kind === kind; });
  if (sim.length) {
    h += '<div class="rk-card"><b style="font-size:14px">似ている名前</b><small style="color:var(--sub)">残す方の「これにまとめる」を押すと、もう一方を使っている商品も書き換えて、一方を消します</small>';
    sim.forEach(function (g) {
      var use = nameUsage(kind);
      h += '<div style="border-top:1px solid var(--line);padding-top:8px;display:flex;flex-direction:column;gap:6px">' + g.items.map(function (x) {
        var n = use[kind === 'モデル' ? x.b + '|' + x.v : x.v] || 0;
        var others = g.items.filter(function (y) { return y !== x; }).map(function (y) { return y.v; });
        return '<div style="display:flex;align-items:center;gap:8px"><span style="flex:1"><b>' + esc(x.label) + '</b> <small style="color:var(--sub)">' + esc(x.sub || '') + '・' + n + '件で使用</small></span>'
          + '<button class="rk-btn o" style="height:38px;font-size:13px!important" data-act="cleanMergeInto" data-k="' + esc(kind) + '" data-v="' + esc(x.v) + '" data-b="' + esc(x.b || '') + '" data-from="' + esc(others.join('||')) + '">これにまとめる</button></div>';
      }).join('') + '</div>';
    });
    h += '</div>';
  }
  var use2 = nameUsage(kind);
  var q = norm(o.q || '');
  var L = nameList(kind).filter(function (x) { return !q || norm(x.v + ' ' + (x.b || '')).indexOf(q) >= 0; });
  h += '<label class="rk-search">' + ico('search', 20) + '<input data-in="cleanQ" value="' + esc(o.q || '') + '" placeholder="名前で探す"></label>';
  h += '<div class="rk-card" style="padding:0;gap:0;overflow:hidden">' + L.map(function (x) {
    var n = use2[kind === 'モデル' ? x.b + '|' + x.v : x.v] || 0;
    return '<div class="rk-opt" style="cursor:default"><span><b>' + esc(x.label) + '</b><small>' + esc([x.sub, n + '件で使用'].filter(String).join('・')) + '</small></span>'
      + '<span style="display:flex;gap:6px"><button class="rk-btn" style="height:36px;font-size:13px!important" data-act="cleanMerge" data-k="' + esc(kind) + '" data-v="' + esc(x.v) + '" data-b="' + esc(x.b || '') + '">まとめる</button>'
      + '<button class="rk-btn d" style="height:36px;font-size:13px!important" data-act="cleanDel" data-k="' + esc(kind) + '" data-v="' + esc(x.v) + '" data-b="' + esc(x.b || '') + '" data-n="' + n + '">削除</button></span></div>';
  }).join('') + '</div>';
  return h + '</div></div>';
}
/* --- 商品の削除 --- */
var DEL_REASONS = ['同じ商品を2回登録した', '仕入れていない（買えなかった・やめた）', '間違えて登録した', 'その他'];
function ovDel(o) {
  var it = S.cur;
  var h = '<div class="rk-next"><small>' + esc(it.ID) + '</small><h2>この商品を削除する</h2><p>一覧と集計から消えます。シートには残るので、「名前・モデルの整理」の「削除した商品」から元に戻せます。</p></div>';
  h += '<div style="display:flex;flex-direction:column;gap:6px">' + DEL_REASONS.map(function (r) { return '<button class="rk-pill' + (o.reason === r ? ' on' : '') + '" style="text-align:left;padding:0 14px" data-act="delReason" data-v="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div>';
  h += '<button class="rk-btn d big w" data-act="delOk"' + (o.reason ? '' : ' disabled') + '>削除する</button>';
  return sheetWrap(h);
}
/* 写真を大きく見る：左右にスライドして、前・後ろ・横…を順番に見られる */
function galList(it, g) {
  var L = (g === 'B' ? it.写真前 : it.写真後) || [], sl = allSlots(it), out = [];
  sl.forEach(function (s) { var p = photo(L, s); if (p) out.push({ id: p.id, label: s }); });
  L.forEach(function (p) { if (sl.indexOf(p.s) < 0) out.push({ id: p.id, label: p.s }); });
  return out;
}
function openGallery(g, slot) {
  var it = S.cur; if (!it) return;
  var list = galList(it, g), i = 0;
  list.forEach(function (x, k) { if (x.label === slot) i = k; });
  if (!list.length) return;
  var o = { type: 'viewPhoto', list: list, i: i, g: g };
  if (S.ov) { S.ov = o; renderOv(); } else openOv(o);
}
function ovViewPhoto(o) {
  var list = o.list || [{ id: o.id, url: o.url, label: '' }], i = Math.min(o.i || 0, list.length - 1), it = S.cur;
  var h = '<div class="rk-ov rk-gal" style="background:#000;padding:0;overflow:hidden;display:flex;flex-direction:column">';
  h += '<div style="display:flex;align-items:center;gap:8px;padding:12px 12px 8px;color:#fff">'
    + '<b id="rk-galcap" style="flex:1;font-size:15px">' + (list.length > 1 ? (i + 1) + ' / ' + list.length + '　' : '') + esc(list[i].label || '') + '</b>'
    + '<button class="rk-btn" data-act="closeOv" style="height:40px;background:#fff;color:#111827;flex:none">' + ico('x', 18) + '閉じる</button></div>';
  if (o.g && it) {
    var nb = galList(it, 'B').length, na = galList(it, 'A').length;
    if (nb && na) h += '<div style="display:flex;gap:6px;padding:0 12px 8px"><button class="rk-chip' + (o.g === 'B' ? ' on' : '') + '" data-act="galTab" data-v="B">直す前（' + nb + '）</button><button class="rk-chip' + (o.g === 'A' ? ' on' : '') + '" data-act="galTab" data-v="A">直したあと（' + na + '）</button></div>';
  }
  h += '<div id="rk-galx" style="flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none">'
    + list.map(function (x, k) {
      return '<div style="flex:0 0 100%;width:100%;height:100%;scroll-snap-align:center;scroll-snap-stop:always;display:flex;align-items:center;justify-content:center">'
        + '<img ' + (Math.abs(k - i) <= 1 ? 'src' : 'data-src') + '="' + esc(x.url || thumb(x.id, 1600)) + '" style="max-width:100%;max-height:100%;object-fit:contain" alt="' + esc(x.label || '') + '"></div>';
    }).join('') + '</div>';
  if (list.length > 1) h += '<div style="display:flex;gap:10px;padding:10px 12px calc(12px + env(safe-area-inset-bottom))"><button class="rk-btn w" data-act="galGo" data-v="-1" style="background:#fff;color:#111827">‹ 前の写真</button><button class="rk-btn w" data-act="galGo" data-v="1" style="background:#fff;color:#111827">次の写真 ›</button></div>';
  setTimeout(galInit, 0);
  return h + '</div>';
}
function galInit() {
  var x = $('#rk-galx'), o = S.ov; if (!x || !o || o.type !== 'viewPhoto') return;
  var list = o.list || [];
  x.scrollLeft = (o.i || 0) * x.clientWidth;
  var t = null;
  x.addEventListener('scroll', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      if (!S.ov || S.ov.type !== 'viewPhoto') return;
      var k = Math.round(x.scrollLeft / Math.max(1, x.clientWidth)); k = Math.max(0, Math.min(list.length - 1, k));
      S.ov.i = k;
      var cap = $('#rk-galcap'); if (cap && list[k]) cap.textContent = (list.length > 1 ? (k + 1) + ' / ' + list.length + '　' : '') + (list[k].label || '');
      [k - 1, k, k + 1].forEach(function (j) { var im = x.children[j] && x.children[j].querySelector('img[data-src]'); if (im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); } });
    }, 80);
  }, { passive: true });
}
function ovImport(o) { return window.RK_IMPORT ? window.RK_IMPORT.render(o, S) : ''; }

/* ========== カメラ（前の写真を薄く重ねる） ========== */
var CAM = null;
function openCamera(startSlot) {
  var it = S.cur, slots = allSlots(it);
  var i = startSlot ? slots.indexOf(startSlot) : slots.findIndex(function (s) { return !photo(it.写真後, s); });
  if (i < 0) i = 0;
  CAM = { i: i, slots: slots, alpha: 30, stream: null };
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) navPush('cam');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { CAM = null; pickOne('A', slots[i]); return; }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }).then(function (st) {
    CAM.stream = st; drawCam();
  }).catch(function () { CAM = null; navPop('cam'); toast('カメラが使えないので、普通の撮影で撮ります'); pickOne('A', slots[i]); });
}
function drawCam() {
  var it = S.cur, s = CAM.slots[CAM.i], pb = photo(it.写真前, s), pa = photo(it.写真後, s);
  var mk = marksOf(it).filter(function (m) { return m.s === s; });
  $('#rk-cam').innerHTML = '<div class="rk-cam"><div style="display:flex;align-items:center;padding:12px 12px 6px 4px;gap:4px"><button class="rk-icon" style="color:#fff" data-act="camClose" aria-label="閉じる">' + ico('x', 24) + '</button>'
    + '<div style="flex:1"><div style="font-size:12px;color:#D1D5DB">直したあと ' + (CAM.i + 1) + ' / ' + CAM.slots.length + (pa ? '（撮影済み）' : '') + '</div><b style="font-size:18px">' + esc(s) + '</b></div>'
    + '<button class="rk-btn" style="height:36px;background:#1F2937;border-color:#374151;color:#fff;font-size:12px!important" data-act="camAlpha">重ね ' + CAM.alpha + '%</button></div>'
    + '<div class="vw"><video id="rk-video" autoplay playsinline muted></video>'
    + (pb ? '<img class="ghost" style="opacity:' + (CAM.alpha / 100) + '" src="' + thumb(pb.id, 1000) + '" alt="">' : '')
    + mk.map(function (m) { return '<span class="rk-circ" style="left:' + (m.x * 100) + '%;top:' + (m.y * 100) + '%;width:' + (m.r * 200) + '%;aspect-ratio:1"><i>' + m.n + '</i></span>'; }).join('')
    + '<div class="hint">前の写真を薄く重ねています。形と丸に合わせて撮ると、同じ角度になります</div></div>'
    + '<div class="ctl"><button class="sm" data-act="camPrev">前の枠</button><button class="shut" data-act="camShot" aria-label="撮る"></button><button class="sm" data-act="camNext">次の枠</button></div></div>';
  var v = $('#rk-video'); v.srcObject = CAM.stream; v.play && v.play();
}
function camStop() {
  if (CAM && CAM.stream) CAM.stream.getTracks().forEach(function (t) { t.stop(); });
  CAM = null; $('#rk-cam').innerHTML = '';
}
function closeCamera() { navPop('cam'); camStop(); render(); }
function camShot() {
  var v = $('#rk-video'); if (!v || !v.videoWidth) return;
  /* 画面に見えている範囲（object-fit:cover）と同じ形で切り出す */
  var box = v.getBoundingClientRect(), vw = v.videoWidth, vh = v.videoHeight;
  var scale = Math.max(box.width / vw, box.height / vh);
  var sw = box.width / scale, sh = box.height / scale, sx = (vw - sw) / 2, sy = (vh - sh) / 2;
  var MAX = 1600, k = Math.min(1, MAX / Math.max(sw, sh));
  var cv = document.createElement('canvas'); cv.width = Math.round(sw * k); cv.height = Math.round(sh * k);
  cv.getContext('2d').drawImage(v, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
  var data = cv.toDataURL('image/jpeg', 0.82).split(',')[1];
  var slot = CAM.slots[CAM.i];
  busy(true, slot + ' を送信中');
  uploadOne('A', slot, data, 'image/jpeg', function () {
    busy(false);
    if (CAM.i < CAM.slots.length - 1) { CAM.i++; drawCam(); }
    else { closeCamera(); toast('全部撮れました'); }
  });
}

/* ========== 写真の送信 ========== */
function shrink(file, done) {
  var MAX = 1600, Q = 0.82, img = new Image(), url = URL.createObjectURL(file);
  img.onload = function () {
    URL.revokeObjectURL(url);
    var sc = Math.min(1, MAX / Math.max(img.width, img.height));
    var cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    done(cv.toDataURL('image/jpeg', Q).split(',')[1], 'image/jpeg');
  };
  img.onerror = function () { URL.revokeObjectURL(url); var fr = new FileReader(); fr.onload = function () { done(String(fr.result).split(',')[1], file.type); }; fr.readAsDataURL(file); };
  img.src = url;
}
/* 1枚送って、その商品の写真欄に入れて保存する */
function uploadOne(g, slot, data, mime, next) {
  var it = S.cur;
  call('uploadPhoto', [{ mime: mime, data: data, itemId: it.ID, slot: (g === 'B' ? '前_' : '後_') + slot }], function (fid) {
    var key = g === 'B' ? '写真前' : '写真後';
    var L = (S.cur[key] || []).filter(function (p) { return p.s !== slot; }).concat([{ s: slot, id: fid }]);
    var patch = { ID: it.ID }; patch[key] = L;
    save(patch, function () {
      if (g === 'B' && slot.indexOf('シリアル') >= 0 && !S.cur.シリアル) readSerial(fid);
      next && next();
    });
  }, function (e) { busy(false); toast(slot + ' の写真を送れなかった：' + e.message, true); });
}
function readSerial(fid) {
  call('readSerial', [fid], function (r) {
    if (r && r.text) { save({ ID: S.cur.ID, シリアル: r.text }); toast('シリアル ' + r.text + ' を読み取りました'); }
    else toast('シリアルを読み取れませんでした。手で入れてください', true);
  }, function () {});
}
var PICK = null;
function pickOne(g, slot) { PICK = { g: g, slot: slot }; var f = $('#rk-file'); f.removeAttribute('capture'); f.click(); }
/* カメラをすぐ開く（iPhone・Android どちらも） */
function pickCam(g, slot) { PICK = { g: g, slot: slot }; var f = $('#rk-file'); f.setAttribute('capture', 'environment'); f.click(); }   /* カメラかアルバムかを選べる */
function onFile(e) {
  var file = e.target.files && e.target.files[0]; e.target.value = '';
  if (!file || !PICK) return;
  var p = PICK; PICK = null;
  if (S.ov && S.ov.type === 'slotMenu') closeOv();
  if (p.type === 'pause') {
    busy(true, '送信中');
    shrink(file, function (data, mime) {
      call('uploadPhoto', [{ mime: mime, data: data, itemId: S.cur.ID, slot: '途中_' + Date.now() }], function (fid) { busy(false); S.ov.photo = fid; renderOv(); }, function (er) { busy(false); toast(er.message, true); });
    });
    return;
  }
  busy(true, p.slot + ' を送信中');
  shrink(file, function (data, mime) { uploadOne(p.g, p.slot, data, mime, function () { busy(false); toast(p.slot + ' を入れました'); }); });
}
var MANY = null;
function pickMany(g) { MANY = { g: g }; $('#rk-files').click(); }
function onFiles(e) {
  var files = Array.prototype.slice.call(e.target.files || []); e.target.value = '';
  if (!files.length || !MANY) return;
  var g = MANY.g; MANY = null;
  files.sort(function (a, b) { return (a.lastModified || 0) - (b.lastModified || 0); });   /* 撮った順 */
  var slots = allSlots(S.cur);
  var extra = Math.max(0, files.length - slots.length);
  files = files.slice(0, slots.length);
  openOv({ type: 'photoCheck', g: g, slots: slots, sel: null, extra: extra,
    files: files.map(function (f) { return { file: f, url: URL.createObjectURL(f) }; }) });
}
function sendChecked(o) {
  var jobs = [];
  o.slots.forEach(function (s, i) { if (o.files[i]) jobs.push({ slot: s, file: o.files[i].file }); });
  var key = o.g === 'B' ? '写真前' : '写真後';
  var L = (S.cur[key] || []).slice();
  var k = 0, it = S.cur;
  closeOv();
  function next() {
    if (k >= jobs.length) {
      var patch = { ID: it.ID }; patch[key] = L;
      busy(true, '保存中');
      save(patch, function () {
        busy(false); toast(jobs.length + '枚を入れました');
        var ser = L.filter(function (p) { return p.s.indexOf('シリアル') >= 0; })[0];
        if (o.g === 'B' && ser && !S.cur.シリアル) readSerial(ser.id);
      });
      return;
    }
    var j = jobs[k];
    busy(true, '写真を送信中 ' + (k + 1) + '/' + jobs.length);
    shrink(j.file, function (data, mime) {
      call('uploadPhoto', [{ mime: mime, data: data, itemId: it.ID, slot: (o.g === 'B' ? '前_' : '後_') + j.slot }], function (fid) {
        L = L.filter(function (p) { return p.s !== j.slot; }).concat([{ s: j.slot, id: fid }]);
        k++; next();
      }, function (e) { busy(false); toast(j.slot + ' を送れなかった：' + e.message + '（ここまでの分は保存します）', true); var patch = { ID: it.ID }; patch[key] = L; save(patch); });
    });
  }
  next();
}

/* ========== 保存 ========== */
function save(patch, ok) {
  call('saveItem', [patch, S.me], function (it) {
    putItem(it);
    if (!S.ov) softRender();
    ok && ok(it);
  }, function (e) { busy(false); toast('保存できなかった：' + e.message, true); });
}
function act(fn, id, extra, msg) {
  busy(true, '送信中');
  call(fn, [id, S.me].concat(extra || []), function (it) {
    busy(false); if (it && it.ID) putItem(it);
    if (msg) toast(msg);
    render();
  }, function (e) { busy(false); toast(e.message, true); });
}
function findItem(id) { return S.items.filter(function (x) { return x.ID === id; })[0]; }

/* ========== 操作 ========== */
var H = {
  dlgOk: function () { var inp = $('#rk-dlgin'), v = inp ? inp.value : ''; var d = dlgClose(); if (d && d.cb) d.cb(d.input ? String(v).trim() : true); },
  dlgNo: function () { var d = dlgClose(); if (d && d.no) d.no(); },
  pw: function () {
    var v = ($('#rk-pw').value || '').trim();
    if (v !== PASSWORD) { $('#rk-pwng').style.display = 'block'; return; }
    store('pwOK', '1'); $('#rk-gate').innerHTML = ''; S.me = store('actor') || ''; load();
  },
  pickMe: function (d) { navPop('who'); S.me = d.v; store('actor', d.v); S.view = window.RK_START || 'home'; $('#rk-gate').innerHTML = ''; load(); },
  rmName: function (d) {
    ask('「' + d.v + '」を名前の一覧から消しますか？\n（商品の記録に残っている名前はそのままです）', function () {
    busy(true, '消しています');
    call('removePerson', [d.v, S.me], function (m) { busy(false); S.masters = m; render(); toast('「' + d.v + '」を消しました'); }, function (e) { busy(false); toast(e.message, true); });
    });
  },
  renName: function (d) {
    askText('「' + d.v + '」の新しい名前を入れてください。\nすでにある名前（例：ほーりー）を入れると、その人にまとめます。', d.v, function (nv) {
      if (!nv || nv === d.v) return;
      var same = (S.masters.担当 || []).indexOf(nv) >= 0;
      var go = function () {
        busy(true, '書き換えています');
        call('renamePerson', [d.v, nv, S.me], function (m) { busy(false); S.masters = m; render(); toast(same ? '「' + nv + '」にまとめました' : '「' + nv + '」に変えました'); }, function (e) { busy(false); toast(e.message, true); });
      };
      if (same) ask('「' + d.v + '」を「' + nv + '」にまとめます。\n「' + d.v + '」の商品・リペアの記録は全部「' + nv + '」になります。よいですか？', go); else go();
    });
  },
  rmPin: function (d) {
    ask(d.v + ' のパスワードを消しますか？\n次に ' + d.v + ' を選んだ人が、新しいパスワードを決めます。', function () {
    busy(true, '消しています');
    call('resetOwnerPin', [d.v, S.me], function () { busy(false); toast(d.v + ' のパスワードを消しました'); }, function (e) { busy(false); toast(e.message, true); });
    });
  },
  addMe: function () {
    askText('あなたの名前を入れる（名簿と同じ書き方で）', '', function (v) {
      if (!v) return;
      askText('どちらの仕事をしますか？\n1 = 仕入れ\n2 = リペア\n3 = 両方', '2', function (a) {
        var job = a === '1' ? '仕入れ' : (a === '3' ? '両方' : 'リペア');
        busy(true, '追加中');
        call('addMaster', ['担当', v, job], function () { busy(false); H.pickMe({ v: v }); }, function (e) { busy(false); toast(e.message, true); });
      });
    });
  },
  pinGo: function () {
    var v = ($('#rk-pin').value || '').trim(); if (v.length < 4) { toast('4文字以上で入れてください', true); return; }
    busy(true, '確認中');
    call('ownerLogin', [S.me, v], function (r) { busy(false); store('tk_' + S.me, r.token); $('#rk-gate').innerHTML = ''; if (r.first) toast('パスワードを決めました'); load(); }, function (e) { busy(false); toast(e.message, true); });
  },
  pinOther: function () { $('#rk-gate').innerHTML = ''; S.me = ''; S.view = 'who'; render(); },
  changeMe: function () { if (S.view !== 'who') { S._prevView = (S.view === 'item' ? 'home' : S.view); if (S.view === 'item') { S.cur = null; S.stack = []; navReset(); } navPush('who'); } S.view = 'who'; render(); },
  whoBack: function () { navPop('who'); S.view = S._prevView || 'home'; render(); },
  reload: function () { load(); },
  go: function (d) { if (S.ov) { S.ov = null; renderOv(); } navReset(); if (d.v === 'new') { S.ecoPool = null; S.ecoSel = ''; } if (d.v === 'new' && S.view !== 'new') S._prevNew = (S.view === 'item' ? 'list' : S.view); S.view = d.v; S.stack = []; S.cur = null; S.more = false; if (d.v === 'list' && S.filter === undefined) S.filter = 'all'; render(); },
  back: function () {
    if (S.view === 'item') { navPop('item'); itemBack(); return; }
    if (S.view === 'new') { S.draft = null; S.view = S._prevNew || 'home'; render(); return; }
    if (S.view === 'eco') { S.view = 'home'; render(); return; }
    if (S.view === 'book') { S.view = 'home'; render(); return; }
    S.view = 'home'; render();
  },
  filter: function (d) { S.filter = d.v; S.view = 'list'; render(); },
  chip: function (d) { S.filter = d.v; render(); },
  takeFilter: function (d) { S.tf = d.v; S._keepScroll = window.scrollY; render(); },
  takeToggle: function (d) {
    var it = findItem(d.v); if (!it) return;
    var on = isTake(it);
    if (S.tsel) delete S.tsel[it.ID];
    busy(true, '送信中'); S._keepScroll = window.scrollY;
    save({ ID: it.ID, 所在: on ? '自分の手元' : TAKE }, function () { busy(false); toast(on ? '持っていく商品から外しました' : '持っていく商品に入れました'); });
  },
  takeSet: function (d) {
    var it = findItem(d.v); if (!it || carrierOf(it) === d.p) return;
    busy(true, '送信中'); S._keepScroll = window.scrollY;
    save({ ID: it.ID, 所在: takeVal(d.p) }, function () { busy(false); toast(d.p ? d.p + 'さんの分にしました' : 'まだ決めないにしました'); });
  },
  takeCheck: function (d, e) { if (!S.tsel) S.tsel = {}; S.tsel[d.v] = !S.tsel[d.v]; S._keepScroll = window.scrollY; render(); },
  takeUncheck: function () { S.tsel = {}; S._keepScroll = window.scrollY; render(); },
  takeMove: function (d) {
    var L = Object.keys(S.tsel || {}).filter(function (k) { return S.tsel[k]; }).map(findItem).filter(isTake);
    if (!L.length) return;
    S._keepScroll = window.scrollY;
    takeSaveMany(L, function (x) { return { ID: x.ID, 所在: takeVal(d.p) }; }, function () { S.tsel = {}; toast(L.length + '点を' + (d.p ? d.p + 'さんの分' : 'まだ決めない') + 'にしました'); });
  },
  takeAddPerson: function () {
    var el = root.querySelector('[data-take-person]'), v = el ? el.value : '';
    var add = function (n) { n = String(n || '').trim(); if (!n) return; var P = takePeople(); if (P.indexOf(n) < 0) P.push(n); setTakePeople(P); render(); };
    if (v === '__new' || !v) { askText('持っていく人の名前を入れてください', '', add); return; }
    add(v);
  },
  takeRmPerson: function (d) {
    var L = takeList(d.v);
    var go = function () { var P = takePeople().filter(function (n) { return n !== d.v; }); setTakePeople(P);
      if (L.length) takeSaveMany(L, function (x) { return { ID: x.ID, 所在: TAKE }; }, function () { toast(d.v + 'さんの分を「まだ決めない」に戻しました'); });
      else render(); };
    if (L.length) ask(d.v + 'さんの ' + L.length + '点は「まだ決めない」に戻します。いいですか？', go); else go();
  },
  takeCopy: function (d) { copyText(takeText(d.v === '*' ? undefined : d.v)); },
  takeClear: function () {
    var L = takeList(); if (!L.length) return;
    ask(L.length + '点を全部「持っていく商品」から外しますか？', function () {
      S.tsel = {};
      takeSaveMany(L, function (x) { return { ID: x.ID, 所在: '自分の手元' }; }, function () { toast('全部外しました'); });
    });
  },
  takeDone: function (d) {
    var L = takeList(d.v); if (!L.length) return;
    askText((d.v ? d.v + 'さんの分 ' : '') + L.length + '点を「買取業者にある・査定中」にします。\nどこに持っていきましたか？（例：大吉、セカスト天神）', '', function (shop) {
      if (shop === null || shop === undefined) return;
      takeSaveMany(L, function (x) { var p = { ID: x.ID, 所在: '買取業者にある', ステータス: '査定中' }; if (shop) p.査定先 = shop; return p; }, function () { toast(L.length + '点を「持っていった」にしました'); });
    });
  },
  openItem: function (d) { var it = findItem(d.v); if (!it) return; if (S.ov) { navPop('ov'); S.ov = null; renderOv(); } navPush('item'); S.stack.push(S.view); S.cur = it; S.view = 'item'; S.more = false; S._hist = null; S._histFor = null; S._sim = null; render(); },
  open: function (d) { H.openItem(d); },
  toggleMore: function () { S.more = !S.more; S._keepScroll = window.scrollY; render(); },
  arrived: function (d) {
    var it = findItem(d.v);
    if (mon(it) && (toN(it.仕入値) === '' || !it.仕入先 || !it.仕入日)) { H.openItem(d); toast('仕入れ値・仕入先・仕入日を入れてから押してください', true); return; }
    busy(true, '送信中');
    save({ ID: d.v, ステータス: '仕入済', 所在: '自分の手元' }, function () { busy(false); toast('届いたにしました。次は写真です'); });
  },
  toPool: function (d) {
    var it = findItem(d.v), patch = { ID: d.v, ステータス: '未割当' };
    var mk = marksOf(it);
    if (mk.length) patch.リペア箇所 = mk.map(function (m) { return m.part; }).filter(String).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(',');
    busy(true, '送信中');
    save(patch, function () { busy(false); toast('リペア待ちにしました'); });
  },
  claim: function (d) { act('claimItem', d.v, [], '受けました。期限は4日（目安3日）。8日たつと他の人に回ります'); },
  takeOver: function (d) { act('takeOver', d.v, [], '続きを受けました'); },
  toInspect: function (d) { busy(true, '送信中'); save({ ID: d.v, ステータス: '要検品' }, function () { busy(false); toast('確認待ちにしました'); }); },
  pass: function (d) { act('inspectPass', d.v, [S.checker || S.me], 'OKにしました。次は販売です'); },
  pickChecker: function (d) { S.checker = d.v; S._keepScroll = window.scrollY; render(); },
  ecoSlot: function (d) { S.ecoSlot = d.v; S._keepScroll = window.scrollY; render(); },
  ecoPut: function (d) {
    var it = S.cur, L = (it.写真前 || []).slice(), e = photo(L, d.v); if (!e) return;
    var cur = ecoCur(it, L);
    L = L.filter(function (p) { return p.s !== cur; }); L.push({ s: cur, id: e.id });
    S.ecoSlot = allSlots(it).filter(function (s) { return !photo(L, s); })[0] || cur;
    busy(true); save({ ID: it.ID, 写真前: L }, function () { busy(false); toast(cur + ' に入れました'); });
  },
  ecoAuto: function () {
    var it = S.cur, L = (it.写真前 || []).slice(), used = {}, n = 0;
    allSlots(it).forEach(function (s) { var p = photo(L, s); if (p) used[p.id] = 1; });
    var E = ecoOf(it).filter(function (p) { return !used[p.id]; });
    allSlots(it).forEach(function (s) { if (photo(L, s) || !E.length) return; L.push({ s: s, id: E.shift().id }); n++; });
    if (!n) { toast('空いている枠がありません'); return; }
    busy(true); save({ ID: it.ID, 写真前: L }, function () { busy(false); toast(n + 'つの枠に入れました。違う写真は、枠を選んで入れ直せます'); });
  },
  openBook: function () { if (S.ov) { S.ov = null; renderOv(); } navReset(); S.view = 'book'; S.stack = []; S.cur = null; window.scrollTo(0, 0); render(); },
  bookSort: function (d) { S.bsort = d.v; render(); },
  bookPhoto: function (d, e) {
    var strip = e && e.target && e.target.closest('.strip'), list = [], i = 0;
    if (strip) Array.prototype.forEach.call(strip.querySelectorAll('[data-act="bookPhoto"]'), function (b, k) {
      var u = b.getAttribute('data-u'), id = b.getAttribute('data-id');
      if ((u && u === d.u) || (id && id === d.id)) i = list.length;
      list.push({ id: id || '', url: u || '', label: '' });
    });
    if (!list.length) list = [{ id: d.id || '', url: d.u || '', label: '' }];
    openOv({ type: 'viewPhoto', list: list, i: i });
  },
  galGo: function (d) { var x = $('#rk-galx'); if (x) x.scrollBy({ left: Number(d.v) * x.clientWidth, behavior: 'smooth' }); },
  galTab: function (d) { var it = S.cur; S.ov = { type: 'viewPhoto', list: galList(it, d.v), i: 0, g: d.v }; renderOv(); },
  bookOpen: function (d) { H.openItem({ v: d.v }); },
  openEco: function () { if (S.ov) { S.ov = null; renderOv(); } navReset(); S.eco = null; S.ecoPick = {}; S.view = 'eco'; S.stack = []; S.cur = null; render(); },
  ecoToggle: function (d) { S.ecoPick[d.v] = S.ecoPick[d.v] === 'skip' ? 'own' : 'skip'; S._keepScroll = window.scrollY; render(); },
  ecoBack: function (d) { busy(true); call('ecoSkip', [d.v, S.me, true], function () { busy(false); S.eco = null; render(); }, function (e) { busy(false); toast(e.message, true); }); },
  ecoGo: function () {
    var list = S.eco.wait.slice(), buyer = S.ecoBuyer || S.me, i = 0, ok = 0, ng = [];
    ask(list.length + '件を取り込みます。1件10〜20秒かかるので、終わるまでこの画面を開いたままにしてください。', function () {
    (function next() {
      if (i >= list.length) {
        busy(false);
        toast(ok + '件を取り込みました' + (ng.length ? '。できなかった ' + ng.length + '件：' + ng[0] : ''), !!ng.length);
        S.eco = null; S.ecoPick = {}; load(true); return;
      }
      var x = list[i++], v = S.ecoPick[x.落札番号] || 'own';
      busy(true, i + ' / ' + list.length + ' 件目（写真を取り込んでいます）');
      var done = function () { ok++; next(); }, fail = function (e) { ng.push(String(x.商品名).slice(0, 20) + '：' + e.message); next(); };
      if (v === 'skip') call('ecoSkip', [x.落札番号, S.me, false], done, fail);
      else if (v.indexOf('l:') === 0) call('ecoAccept', [x.落札番号, '', v.slice(2), buyer, S.me], done, fail);
      else call('ecoAccept', [x.落札番号, v.indexOf('o:') === 0 ? v.slice(2) : '', '', buyer, S.me], done, fail);
    })();
    });
  },
  ecoPick: function (d) { S.ecoSel = S.ecoSel === d.v ? '' : d.v; S.ecoOwner = ''; S._keepScroll = window.scrollY; render(); },
  ecoReg: function () {
    var no = S.ecoSel; if (!no) return;
    busy(true, '登録しています（写真も入れています）');
    call('ecoAccept', [no, S.ecoOwner || '', '', S.me, S.me], function (r) {
      call('getItem', [r.ID, S.me], function (it) {
        busy(false); S.ecoPool = null; S.ecoSel = ''; S.ecoOwner = ''; S.draft = null;
        S.items = (S.items || []).filter(function (x) { return x.ID !== it.ID; }); S.items.unshift(it);
        toast(it.ID + ' で登録しました'); S.view = 'home'; S.stack = []; H.openItem({ v: it.ID }); load(true);
      }, function (e) { busy(false); toast(e.message, true); load(true); });
    }, function (e) { busy(false); toast(e.message, true); });
  },
  stepBack: function () {
    var it = S.cur, p = PREV[it.ステータス]; if (!p) return;
    ask('「' + it.ステータス + '」から「' + p + '」に戻しますか？', function () {
    busy(true); save({ ID: it.ID, ステータス: p }, function () { busy(false); toast(p + ' に戻しました'); });
    });
  },
  setChannel: function (d) {
    var c = CHANNELS.filter(function (x) { return x[0] === d.v; })[0]; if (!c) return;
    busy(true); save({ ID: S.cur.ID, 所在: c[1], ステータス: '出品中' }, function () { busy(false); });
  },
  setStatus: function (d) { busy(true); save({ ID: S.cur.ID, ステータス: d.v }, function () { busy(false); }); },
  slot: function (d) {
    var it = S.cur, L = d.g === 'B' ? it.写真前 : it.写真後;
    openOv({ type: 'slotMenu', g: d.g, s: d.v });
  },
  slotShoot: function (d) {
    var it = S.cur, g = d.g, s = d.v || d.s, inMenu = S.ov && S.ov.type === 'slotMenu';
    if (g === 'A' && CAM === null && navigator.mediaDevices && photo(it.写真前, s)) {
      if (inMenu) { closeOv(); setTimeout(function () { openCamera(s); }, 400); } else openCamera(s);
      return;
    }
    /* 写真を選ぶ窓は、押したその場で開く（先に画面を戻すと、スマホでは選ぶ窓が開かなくなる）。窓は写真を選んだあとに閉じる */
    pickOne(g, s);
  },
  slotBig: function () { var o = S.ov; openGallery(o.g, o.s); },
  slotCam: function () { var o = S.ov; pickCam(o.g, o.s); },
  slotAlbum: function () { var o = S.ov; pickOne(o.g, o.s); },
  slotSwap: function () { S.ov.swap = !S.ov.swap; renderOv(); },
  slotSwapTo: function (d) {
    var o = S.ov, it = S.cur, key = o.g === 'B' ? '写真前' : '写真後', a = o.s, b = d.v;
    var L = (it[key] || []).map(function (p) { return { s: p.s === a ? b : (p.s === b ? a : p.s), id: p.id }; });
    closeOv(); busy(true, '入れ替えています');
    var patch = { ID: it.ID }; patch[key] = L;
    save(patch, function () { busy(false); toast('「' + a + '」と「' + b + '」を入れ替えました'); });
  },
  slotDel: function () {
    var o = S.ov, it = S.cur, key = o.g === 'B' ? '写真前' : '写真後', s = o.s;
    ask('「' + s + '」の写真（' + (o.g === 'B' ? '直す前' : '直したあと') + '）を削除しますか？', function () {
      closeOv(); busy(true, '削除しています');
      var patch = { ID: it.ID }; patch[key] = (it[key] || []).filter(function (p) { return p.s !== s; });
      save(patch, function () { busy(false); toast('「' + s + '」の写真を削除しました'); });
    }, { ok: '削除する', danger: true });
  },
  viewPhoto: function (d) { openGallery(d.g, d.v); },
  shootOne: function (d) { var it = S.cur, slots = allSlots(it), L = d.v === 'B' ? it.写真前 : it.写真後; var s = slots.filter(function (x) { return !photo(L, x); })[0] || slots[0]; pickOne(d.v, s); },
  pickMany: function (d) { pickMany(d.v); },
  camera: function () { openCamera(''); },
  camClose: closeCamera,
  camShot: camShot,
  camPrev: function () { if (CAM.i > 0) { CAM.i--; drawCam(); } },
  camNext: function () { if (CAM.i < CAM.slots.length - 1) { CAM.i++; drawCam(); } },
  camAlpha: function () { CAM.alpha = CAM.alpha >= 60 ? 0 : CAM.alpha + 15; drawCam(); },
  swap: function (d) {
    var o = S.ov, i = Number(d.v);
    if (o.sel === null || o.sel === undefined) { o.sel = i; }
    else { var t = o.files[o.sel]; o.files[o.sel] = o.files[i]; o.files[i] = t; o.sel = null; }
    renderOv();
  },
  photoCheckOk: function () { sendChecked(S.ov); },
  openMarks: function () { openOv({ type: 'marks', marks: JSON.parse(JSON.stringify(marksOf(S.cur))), slot: '', selN: null }); },
  markSlot: function (d) { S.ov.slot = d.v; S.ov.selN = null; renderOv(); },
  markDel: function () { var o = S.ov; o.marks = o.marks.filter(function (m) { return m.n !== o.selN; }); o.marks.forEach(function (m, i) { m.n = i + 1; }); o.selN = null; renderOv(); },
  marksOk: function () {
    var mk = S.ov.marks; closeOv(); busy(true, '保存中');
    save({ ID: S.cur.ID, 丸: mk, リペア箇所: mk.length ? '' : S.cur.リペア箇所 }, function () { busy(false); toast('丸を保存しました'); });
  },
  openFixed: function () { openOv({ type: 'fixed', fx: JSON.parse(JSON.stringify(fixesOf(S.cur))), sum: S.cur.まとめ文 || '', sumEdited: !!S.cur.まとめ文 }); },
  fxDid: function (d) {
    var f = S.ov.fx.filter(function (x) { return String(x.n) === String(d.n) && !x.extra; })[0]; if (!f) return;
    f.did = f.did || []; var i = f.did.indexOf(d.v);
    if (i >= 0) f.did.splice(i, 1); else f.did.push(d.v);
    if (d.case) { f.cases = f.cases || []; var j = f.cases.indexOf(d.case); if (i >= 0 && j >= 0) f.cases.splice(j, 1); else if (i < 0 && j < 0) f.cases.push(d.case); }
    if (!S.ov.sumEdited) S.ov.sum = ''; renderOv();
  },
  fxAddDid: function (d) { askText('やったことを入れる', '', function (v) { if (v) H.fxDid({ n: d.n, v: v }); }); },
  fxRes: function (d) { var f = S.ov.fx.filter(function (x) { return String(x.n) === String(d.n) && !x.extra; })[0]; f.result = d.v; f.redo = false; if (!S.ov.sumEdited) S.ov.sum = ''; renderOv(); },
  fxExtra: function () {
    askText('どこを直しましたか？（例　ファスナー）', '', function (part) {
      if (!part) return;
      askText('やったことは？（例　金具磨き）', '', function (did) { S.ov.fx.push({ extra: true, part: part, did: did ? [did] : [], result: '直った' }); renderOv(); });
    });
  },
  fxDelExtra: function (d) { var ex = S.ov.fx.filter(function (x) { return x.extra; }); var t = ex[Number(d.v)]; S.ov.fx = S.ov.fx.filter(function (x) { return x !== t; }); renderOv(); },
  fixedOk: function () {
    var o = S.ov; closeOv(); busy(true, '保存中');
    var cases = []; o.fx.forEach(function (f) { (f.cases || []).forEach(function (c) { if (cases.indexOf(c) < 0) cases.push(c); }); });
    save({ ID: S.cur.ID, 直したところ: o.fx, まとめ文: o.sum, 使用症例: cases.join(',') }, function () { busy(false); toast('直したところを保存しました'); });
  },
  copySum: function () { copyText(S.cur.まとめ文); },
  phTab: function (d) { S.phTab = d.v; S.phFor = S.cur.ID; S._keepScroll = window.scrollY; render(); },
  openCompare: function () { openOv({ type: 'compare', slot: '', pos: 50, mode: 'slide' }); },
  cmpSlot: function (d) { S.ov.slot = d.v; renderOv(); },
  cmpMode: function (d) { S.ov.mode = d.v; renderOv(); },
  saveCompare: function () { saveCompareImage(); },
  openModel: function (d) { openOv({ type: 'model', target: d.v, brand: d.v === 'draft' ? S.draft.ブランド : (S.cur && S.cur.ブランド), q: '' }); setTimeout(function () { var q = $('#rk-mq'); q && q.focus(); }, 50); },
  openModelReq: function () { var r = S.requests[S.requests.length - 1]; openOv({ type: 'model', target: 'none', brand: r ? r.brand : '', q: r ? r.name : '' }); },
  modelBrand: function (d) { S.ov.brand = d.v; renderOv(); },
  modelPick: function (d) {
    var o = S.ov, t = typeOf(d.b, d.v);
    if (o.target === 'draft') { S.draft.ブランド = d.b; S.draft.型 = d.v; if (t && t.目安 && !S.draft.想定売値) S.draft.想定売値 = t.目安; closeOv(); return; }
    if (o.target === 'item') { closeOv(); save({ ID: S.cur.ID, ブランド: d.b, 型: d.v, 商品名: d.v, 素材: (t && t.素材) || S.cur.素材 }); return; }
    closeOv();
  },
  modelNew: function () {
    var o = S.ov, name = (o.q || '').trim();
    if (!name) { toast('モデル名を打ってください', true); return; }
    if (!o.brand) { toast('先にブランドを選んでください', true); return; }
    ask('「' + o.brand + '」に「' + name + '」を新しく登録します。\n名前に間違いはないですか？（予測変換で別の言葉になっていないか確認）', function () {
    busy(true, '登録中');
    call('addType', [{ ブランド: o.brand, 型名: name }, S.me], function (r) {
      busy(false); S.types = r.types; S.requests = S.requests.filter(function (x) { return norm(x.name) !== norm(name); });
      H.modelPick({ b: o.brand, v: r.name });
    }, function (e) { busy(false); toast(e.message, true); });
    });
  },
  modelReq: function () {
    var o = S.ov, name = (o.q || '').trim();
    if (!name) { toast('モデル名を打ってから押してください', true); return; }
    call('requestType', [o.brand, name, S.me], function () { toast('はちに依頼しました。登録されるまで、近いモデルを選んでおいてください'); }, function (e) { toast(e.message, true); });
  },
  draftBrand: function (d) { S.draft.ブランド = d.v; S.draft.型 = ''; S._keepScroll = window.scrollY; render(); },
  addBrand: function () {
    askText('足すブランドの名前を入れてください（例：グッチ）', '', function (nv) { if (!nv) return;
    busy(true, '足しています');
    call('addMaster', ['ブランド', nv, '', S.me], function (m) { busy(false); S.masters = m; var hit = (m.ブランド || []).filter(function (b) { return norm(b) === norm(nv); })[0] || nv; S.draft.ブランド = hit; S.draft.型 = ''; S._keepScroll = window.scrollY; render(); toast('「' + hit + '」を足しました'); }, function (e) { busy(false); toast(e.message, true); });
    });
  },
  newMore: function () { S._newMore = !S._newMore; S._keepScroll = window.scrollY; render(); },
  createItem: function () {
    var miss = newNeed();
    if (miss.length) { var el = document.querySelector('[data-step="' + miss[0][0] + '"]'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(function () { el.classList.remove('flash'); }, 1600); } toast('「' + miss[0][1] + '」がまだです', true); return; }
    var d = S.draft, t = typeOf(d.ブランド, d.型);
    var data = { ステータス: '仕入済', 所在: '自分の手元', ブランド: d.ブランド, 型: d.型, 商品名: d.型, 素材: t ? t.素材 : '', 状態ランク: d.状態ランク,
      仕入値: toN(d.仕入値), 想定売値: toN(d.想定売値), 仕入先: d.仕入先, 仕入日: d.仕入日, 仕入れ担当: d.仕入れ担当, 資金: d.持ち主 ? '' : d.資金, 持ち主: d.持ち主 || '', 登録日: S.today };
    busy(true, '登録中');
    call('saveItem', [data, S.me], function (it) {
      busy(false); putItem(it); S.draft = null; S.cur = it; S.stack = ['list']; S.view = 'item'; toast(it.ID + ' を登録しました'); render();
    }, function (e) { busy(false); toast(e.message, true); });
  },
  sold: function (d) {
    var it = findItem(d.v); S.cur = it;
    var ch = channelOf(it), to = it.売却先 || (ch === '買取業者' ? (it.査定先 || '') : (ch === 'メルカリ' || ch === 'ヤフオク' ? ch : ''));
    var fee = toN(it.手数料);
    openOv({ type: 'sold', d: { 売却先: to, 売却額: toN(it.売却額) !== '' ? toN(it.売却額) : (ch === '買取業者' ? toN(it.査定額) : ''), 手数料: fee, 送料: toN(it.送料), 売却日: it.売却日 || S.today } });
    if (to) H.soldTo({ v: to });
  },
  soldTo: function (d) {
    var o = S.ov.d; o.売却先 = d.v;
    if (/メルカリ/.test(d.v) && o.手数料 === '' && toN(o.売却額) !== '') o.手数料 = Math.round(toN(o.売却額) * 0.1);
    if (!/メルカリ|ヤフオク/.test(d.v) && o.手数料 === '') o.手数料 = 0;
    renderOv();
  },
  soldOk: function () {
    var d = S.ov.d; closeOv(); busy(true, '保存中');
    save({ ID: S.cur.ID, ステータス: '売却済', 所在: '売れて発送ずみ', 売却先: d.売却先, 売却額: toN(d.売却額), 手数料: toN(d.手数料) === '' ? 0 : toN(d.手数料), 送料: toN(d.送料) === '' ? 0 : toN(d.送料), 売却日: d.売却日 },
      function () { busy(false); toast('売却済みにしました'); });
  },
  pause: function () { openOv({ type: 'pause', done: '', left: '', photo: '' }); },
  pausePhoto: function () { PICK = { type: 'pause' }; var f = $('#rk-file'); f.removeAttribute('capture'); f.click(); },
  pauseOk: function () {
    var o = S.ov; closeOv();
    act('pauseItem', S.cur.ID, [{ done: o.done, left: o.left, photo: o.photo }], '続きの仕事にしました');
  },
  openReject: function () { openOv({ type: 'reject', marks: [], reason: '', note: '' }); },
  rejMark: function (d) { var n = Number(d.v), m = S.ov.marks, i = m.indexOf(n); if (i >= 0) m.splice(i, 1); else m.push(n); renderOv(); },
  rejectOk: function () { var o = S.ov; closeOv(); act('inspectReject', S.cur.ID, [o.reason, o.note, o.marks], 'やり直しで戻しました'); },
  payAll: function () {
    var sh = shares(S.cur), p = { ID: S.cur.ID, リペア精算済: sh.rep, 仕入れ精算済: Math.max(0, sh.buy), 精算日: S.today };
    if (sh.fund) p.資金精算済 = sh.fund;
    busy(true); save(p, function () { busy(false); toast('精算済みにしました'); });
  },
  cancel: function () { ask('この商品を一覧から外しますか？（データは残ります）', function () { busy(true); call('cancelItem', [S.cur.ID, S.me], function () { busy(false); S.items = S.items.filter(function (x) { return x.ID !== S.cur.ID; }); S.cur = null; S.view = 'list'; render(); }, function (e) { busy(false); toast(e.message, true); }); }); },
  addNote: function () {
    var v = ($('#rk-note').value || '').trim(); if (!v) return;
    call('addNote', [S.cur.ID, S.cur.商品名, S.me, v], function () { loadHist(S.cur.ID); }, function (e) { toast(e.message, true); });
  },
  readSerial: function () { var p = photo(S.cur.写真前, slotsOf(S.cur).filter(function (s) { return s.indexOf('シリアル') >= 0; })[0]); if (p) { toast('読み取り中'); readSerial(p.id); } },
  editSerial: function () { askText('シリアル番号', S.cur.シリアル || '', function (v) { save({ ID: S.cur.ID, シリアル: v.toUpperCase() }); }); },
  month: function (d) {
    var p = S.ym.split('-'), dt = new Date(Number(p[0]), Number(p[1]) - 1 + Number(d.v), 1);
    S.ym = dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2); render();
  },
  copyReport: function () {
    var R = S.report; if (!R) return;
    copyText(R.ym + ' リペア・仕入れの振込\n' + R.people.map(function (p) { return p.name + '　' + Math.round(p.pay).toLocaleString('ja-JP') + '円' + (p.left > 0 ? '（未払い ' + Math.round(p.left).toLocaleString('ja-JP') + '円）' : '（払い済み）'); }).join('\n'));
  },
  openImport: function () { openOv({ type: 'imp' }); },
  openClean: function () { openOv({ type: 'clean', kind: similarGroups().length ? similarGroups()[0].kind : 'モデル', q: '' }); },
  cleanKind: function (d) { S.ov.kind = d.v; S.ov.q = ''; renderOv(); },
  editCost: function () {
    var it = S.cur;
    askText('正しい仕入れ値（円）を入れてください', toN(it.仕入値) !== '' ? String(n0(it.仕入値)) : '', function (v) {
      var n = toN(v);
      if (n === '') { toast('数字で入れてください（例：45000）', true); return; }
      busy(true, '仕入れ値を直しています');
      save({ ID: it.ID, 仕入値: n }, function (x) { busy(false); if (n0((x || S.cur).仕入値) === n0(n)) toast('仕入れ値を ' + yen(n0(n)) + ' にしました'); else toast('仕入れ値を変えられませんでした', true); });
    }, { ok: '直す', num: true });
  },
  openRename: function () { var it = S.cur; openOv({ type: 'rename', ブランド: it.ブランド || '', 型: it.型 || '' }); setTimeout(function () { var i = $('#rk-renin'); if (i) i.focus(); }, 60); },
  renPick: function (d) { S.ov.型 = d.v; renderOv(); },
  renBrand: function (d) { S.ov.ブランド = d.v; renderOv(); },
  renOk: function () {
    var o = S.ov, it = S.cur, inp = $('#rk-renin'), name = String((inp ? inp.value : o.型) || '').trim();
    if (!name) { toast('モデル名を入れてください', true); return; }
    closeOv(); busy(true, '名前を変えています');
    save({ ID: it.ID, ブランド: o.ブランド || it.ブランド, 型: name }, function () { busy(false); toast('「' + name + '」に変えました'); });
  },
  delItem: function () { openOv({ type: 'del', reason: DEL_REASONS[0] }); },
  openAssign: function () {
    var it = S.cur; openOv({ type: 'assign', names: String(it.リペア参加者 || it.リペア担当 || '').split(',').map(function (x) { return x.trim(); }).filter(String) });
  },
  asgTog: function (d) { var a = S.ov.names, i = a.indexOf(d.v); if (i >= 0) a.splice(i, 1); else a.push(d.v); renderOv(); },
  asgOk: function () {
    var it = S.cur, names = S.ov.names.slice();
    busy(true, '保存中');
    call('setRepairer', [it.ID, S.me, names], function (r) { busy(false); putItem(r); S.cur = findItem(it.ID) || r; closeOv(); toast('リペアした人を変えました'); }, function (e) { busy(false); toast(e.message, true); });
  },
  undoCreate: function (d) {
    var it = findItem(d.v); if (!it) return;
    ask(it.ID + '（' + (it.型 || '') + '）の登録を取り消しますか？', function () {
    busy(true, '取り消し中');
    call('undoCreate', [d.v, S.me], function () {
      busy(false); S.items = S.items.filter(function (x) { return x.ID !== d.v; });
      navPop('item'); S.cur = null; S.view = 'home'; S.stack = []; toast(d.v + ' の登録を取り消しました'); render();
    }, function (e) { busy(false); toast(e.message, true); });
    });
  },
  delReason: function (d) { S.ov.reason = d.v; renderOv(); },
  delOk: function () {
    var r = S.ov.reason; closeOv(); busy(true, '削除中');
    call('deleteItem', [S.cur.ID, S.me, r], function () {
      busy(false); var id = S.cur.ID;
      S.items = S.items.filter(function (x) { return x.ID !== id; });
      S.deleted.unshift({ ID: id, ブランド: S.cur.ブランド, 型: S.cur.型, date: S.today, by: S.me, reason: r });
      S.cur = null; S.view = S.stack.pop() || 'list'; toast(id + ' を削除しました'); render();
    }, function (e) { busy(false); toast(e.message, true); });
  },
  restoreItem: function (d) {
    busy(true, '元に戻しています');
    call('restoreItem', [d.v, S.me], function (it) { busy(false); putItem(it); S.deleted = S.deleted.filter(function (x) { return x.ID !== d.v; }); toast(d.v + ' を元に戻しました'); renderOv(); },
      function (e) { busy(false); toast(e.message, true); });
  },
  cleanDel: function (d) {
    if (Number(d.n) > 0) { toast('「' + d.v + '」は ' + d.n + '件で使われています。「まとめる」で正しい名前に寄せてください', true); return; }
    ask('「' + d.v + '」を削除しますか？', function () {
    cleanCall(d.k, d.v, '', d.b);
    });
  },
  cleanMerge: function (d) {
    var names = d.k === 'モデル' ? S.types.filter(function (t) { return norm(t.ブランド) === norm(d.b) && t.型名 !== d.v; }).map(function (t) { return t.型名; })
      : (S.masters[d.k] || []).filter(function (n) { return n !== d.v; });
    askText('「' + d.v + '」をどれにまとめますか？（残す方の名前をそのまま入れる）\n\n候補：' + names.slice(0, 30).join('、'), '', function (to) {
      if (!to) return;
      if (names.indexOf(to) < 0) { toast('「' + to + '」は一覧にありません。候補の名前をそのまま入れてください', true); return; }
      ask('「' + d.v + '」を使っている商品をすべて「' + to + '」に書き換えて、「' + d.v + '」を消します。よいですか？', function () { cleanCall(d.k, d.v, to, d.b); });
    });
  },
  cleanMergeInto: function (d) {
    var from = String(d.from || '').split('||').filter(String);
    ask('「' + from.join('」「') + '」を「' + d.v + '」にまとめます。使っている商品もすべて書き換えます。よいですか？', function () {
    var i = 0;
    (function next() {
      if (i >= from.length) return;
      cleanCall(d.k, from[i++], d.v, d.b, next);
    })();
    });
  },
  bulkSave: function (d) { startBulk(d.v); },
  mkMercari: function () {
    var it = S.cur; if (!it) return;
    var na = filledCount(it.写真後, slotsOf(it)), L = galList(it, na ? 'A' : 'B');
    if (!L.length) { toast('写真がありません', true); return; }
    var u = 'https://toasovieunei888-bot.github.io/finbook-assets/mercari-photo/?item=' + encodeURIComponent(it.ID)
      + '&ids=' + L.map(function (x) { return x.id; }).join(',') + '&l=' + encodeURIComponent(L.map(function (x) { return x.label; }).join(','));
    var w = window.open(u, '_blank'); if (!w) location.href = u;
  },
  bulkShare: function () {
    var o = S.ov; if (!o || o.type !== 'bulk') return;
    var files = o.files.filter(Boolean);
    navigator.share({ files: files }).then(function () { toast(files.length + '枚を渡しました'); }, function (e) {
      if (e && e.name === 'AbortError') return;
      toast('保存できませんでした：' + ((e && e.message) || ''), true);
    });
  },
  bulkDl: function () {
    var o = S.ov; if (!o || o.type !== 'bulk') return;
    o.files.filter(Boolean).forEach(function (f, i) {
      setTimeout(function () {
        var u = URL.createObjectURL(f), a = document.createElement('a');
        a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      }, i * 350);
    });
    toast('ダウンロードを始めました');
  },
  closeOv: function () { closeOv(); }
};

function cleanCall(kind, value, to, brand, next) {
  busy(true, '整理しています');
  call('cleanName', [kind, value, to, S.me, brand || ''], function (r) {
    busy(false);
    S.masters = r.masters; S.types = r.types;
    if (to) {
      var F = { 'モデル': ['型', '商品名'], '担当': ['仕入れ担当', 'リペア担当', '検品者', '資金'], 'ブランド': ['ブランド'], '仕入先': ['仕入先'], '売却先': ['売却先', '査定先'] }[kind] || [];
      S.items.forEach(function (x) {
        if (kind === 'モデル' && brand && norm(x.ブランド) !== norm(brand)) return;
        F.forEach(function (f) { if (x[f] === value) x[f] = to; });
        if (kind === '担当') x.リペア参加者 = list(x.リペア参加者).map(function (n) { return n === value ? to : n; }).filter(function (n, k, a) { return a.indexOf(n) === k; }).join(',');
      });
    }
    toast(to ? '「' + value + '」を「' + to + '」にまとめました（' + r.changed + 'か所）' : '「' + value + '」を削除しました');
    renderOv();
    next && next();
  }, function (e) { busy(false); toast(e.message, true); });
}

function copyText(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast('コピーしました'); }, function () { prompt('コピーしてください', t); });
  else prompt('コピーしてください', t);
}

/* 比較の画像を作る（前・後を左右に並べた1枚） */
function saveCompareImage() {
  var it = S.cur, o = S.ov, slot = o.slot;
  var pb = photo(it.写真前, slot), pa = photo(it.写真後, slot);
  if (!pb || !pa) return;
  var a = new Image(), b = new Image(), n = 0;
  a.crossOrigin = b.crossOrigin = 'anonymous';
  function done() {
    if (++n < 2) return;
    try {
      var W = 1000, h1 = Math.round(W * b.height / b.width);
      var cv = document.createElement('canvas'); cv.width = W * 2 + 20; cv.height = h1 + 60;
      var c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
      c.drawImage(b, 0, 60, W, h1); c.drawImage(a, W + 20, 60, W, h1);
      c.fillStyle = '#111827'; c.font = 'bold 36px sans-serif'; c.fillText('前', 20, 44); c.fillText('後', W + 40, 44);
      c.strokeStyle = '#F97316'; c.lineWidth = 6;
      marksOf(it).filter(function (m) { return m.s === slot; }).forEach(function (m) {
        [0, W + 20].forEach(function (ox) { c.beginPath(); c.arc(ox + m.x * W, 60 + m.y * h1, m.r * W, 0, Math.PI * 2); c.stroke(); });
      });
      var url = cv.toDataURL('image/jpeg', 0.9);
      openOv({ type: 'viewPhoto', id: '' }); $('#rk-ov').innerHTML = '<div class="rk-ov" style="background:#000;padding:16px;display:flex;flex-direction:column;gap:12px"><img src="' + url + '" style="width:100%" alt="比較画像"><div style="color:#fff;font-size:13px;text-align:center">画像を長押しして保存してください</div><button class="rk-btn w" data-act="closeOv">閉じる</button></div>';
    } catch (e) { toast('画像を作れませんでした。画面のスクリーンショットを使ってください', true); }
  }
  a.onload = b.onload = done; a.onerror = b.onerror = function () { toast('写真を読み込めませんでした', true); };
  b.src = 'https://lh3.googleusercontent.com/d/' + pb.id + '=w1000'; a.src = 'https://lh3.googleusercontent.com/d/' + pa.id + '=w1000';
}

/* クリック */
var WHY = {
  soldOk: 'どこに売れたかと、売れた金額を入れてから押してください',
  pauseOk: '「終わったところ」と「残りの作業」を書いてから押してください',
  rejectOk: 'やり直しの理由を選んでから押してください',
  delOk: '削除する理由を選んでから押してください',
  openMarks: '先に、直す前の写真を入れてください'
};
function undisable() {
  var L = root.querySelectorAll('.rk-btn[disabled], .rk-pill[disabled], .rk-chip[disabled]');
  for (var i = 0; i < L.length; i++) { L[i].removeAttribute('disabled'); L[i].setAttribute('aria-disabled', 'true'); }
}
function setOk(b, ok) { if (b) { b.removeAttribute('disabled'); b.setAttribute('aria-disabled', ok ? 'false' : 'true'); } }
function onClick(e) {
  var a = e.target.closest('[data-act]');
  if (!a || !root.contains(a)) return;
  var name = a.getAttribute('data-act');
  if (a.getAttribute('aria-disabled') === 'true') {
    e.preventDefault();
    var need = root.querySelector('.need');
    toast(WHY[name] || (need ? need.textContent.replace(/^あと：/, 'まだ足りないもの：') : '必要なところを入れてから押してください'), true);
    return;
  }
  if (name === 'markTap') { markTap(e, a); return; }
  var f = H[name];
  if (f) { e.preventDefault(); f(a.dataset, e); }
}
function markTap(e, el) {
  var o = S.ov, r = el.getBoundingClientRect();
  if (r.width < 20 || r.height < 20) return;   /* 写真がまだ読み込めていない */
  var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  /* 既存の丸の近くなら選ぶ */
  var hit = o.marks.filter(function (m) {
    if (m.s !== o.slot) return false;
    var dx = (m.x - x) * r.width, dy = (m.y - y) * r.height;
    return Math.sqrt(dx * dx + dy * dy) < Math.max(28, m.r * r.width);
  })[0];
  if (hit) { o.selN = hit.n; renderOv(); return; }
  var n = o.marks.length + 1;
  o.marks.push({ n: n, s: o.slot, x: x, y: y, r: 0.12, part: '', text: '' });
  o.selN = n; renderOv();
}
function onInput(e) {
  var t = e.target, k;
  if (S._ime || e.isComposing) { var ik = t.getAttribute && t.getAttribute('data-in'); if (ik === 'q' || ik === 'cleanQ') return; }
  if ((k = t.getAttribute('data-in'))) {
    if (k === 'q') { S.q = t.value; var pos = t.selectionStart; S._keepScroll = window.scrollY; render(); S._keepScroll = 0; var q = root.querySelector('[data-in="q"]'); if (q) { try { q.focus({ preventScroll: true }); } catch (x) { q.focus(); } try { q.setSelectionRange(pos, pos); } catch (x) {} } return; }
    if (k === 'modelQ') {
      S.ov.q = t.value;
      var o = S.ov, qq = norm(o.q);
      var cand = S.types.filter(function (tt) { return (!o.brand || norm(tt.ブランド) === norm(o.brand)) && (!qq || norm(tt.型名).indexOf(qq) >= 0); });
      $('#rk-mlist').innerHTML = modelList(cand);
      var nb = root.querySelector('[data-act="modelNew"]'); if (nb) nb.textContent = '「' + o.q + '」を新しく登録する';
      return;
    }
    if (k === 'markR') { sel().r = Number(t.value) / 100; var c = root.querySelector('.rk-circ.sel'); if (c) c.style.width = (sel().r * 200) + '%'; return; }
    if (k === 'markText') { sel().text = t.value; return; }
    if (k === 'cleanQ') { S.ov.q = t.value; var ps = t.selectionStart; renderOv(); var ci = root.querySelector('[data-in="cleanQ"]'); if (ci) { ci.focus(); try { ci.setSelectionRange(ps, ps); } catch (x) {} } return; }
    if (k === 'sum') { S.ov.sum = t.value; S.ov.sumEdited = true; return; }
    if (k === 'cmpPos') { S.ov.pos = Number(t.value); $('#rk-cmp-bf').style.clipPath = 'inset(0 ' + (100 - S.ov.pos) + '% 0 0)'; $('#rk-cmp-line').style.left = S.ov.pos + '%'; return; }
  }
  if ((k = t.getAttribute('data-sold'))) { S.ov.d[k] = t.value; var x = {}; Object.keys(S.cur).forEach(function (kk) { x[kk] = S.cur[kk]; }); Object.keys(S.ov.d).forEach(function (kk) { x[kk] = S.ov.d[kk]; }); $('#rk-soldcalc').innerHTML = soldCalc(shares(x), x); setOk(root.querySelector('[data-act="soldOk"]'), !!(S.ov.d.売却先 && toN(S.ov.d.売却額) !== '')); return; }
  if ((k = t.getAttribute('data-pause'))) { S.ov[k] = t.value; setOk(root.querySelector('[data-act="pauseOk"]'), !!(String(S.ov.done || '').trim() && String(S.ov.left || '').trim())); return; }
  if ((k = t.getAttribute('data-rej'))) { S.ov[k] = t.value; return; }
  if ((k = t.getAttribute('data-ren'))) { S.ov[k] = t.value; if (k === 'ブランド') renderOv(); return; }
  if ((k = t.getAttribute('data-draft'))) { S.draft[k] = t.value; if (S.view === 'new') newFootLight(); return; }
}
function sel() { var o = S.ov; return o.marks.filter(function (m) { return m.n === o.selN; })[0] || {}; }
function onChange(e) {
  var t = e.target, k;
  if ((k = t.getAttribute('data-field'))) {
    if (k === '持ち主' && t.value === '__add') {
      t.value = S.cur.持ち主 || '';
      askText('だれの商品ですか？（名前）', '', function (on) { if (on) save({ ID: S.cur.ID, 持ち主: on }); });
      return;
    }
    var p = { ID: S.cur.ID }; p[k] = ['仕入値', '想定売値', '査定額', '売却額', '手数料', '送料', '材料費', 'リペア精算済', '仕入れ精算済', '資金精算済', '代行料'].indexOf(k) >= 0 ? toN(t.value) : t.value;
    save(p); return;
  }
  if ((k = t.getAttribute('data-eco')) || t.getAttribute('data-eco-all')) {
    var val = t.value;
    var kk = k;
    if (val === 'add') { render(); askText('だれの商品ですか？（名前）', '', function (nm) { if (!nm) return; if (kk) S.ecoPick[kk] = 'o:' + nm; S._keepScroll = window.scrollY; render(); }); return; }
    if (k) S.ecoPick[k] = val;
    S._keepScroll = window.scrollY; render(); return;
  }
  if (t.getAttribute('data-bq') !== null && t.hasAttribute('data-bq')) { S.bq = t.value; S._keepScroll = 0; render(); return; }
  if ((k = t.getAttribute('data-book'))) {
    var bid = t.getAttribute('data-id'), bp = { ID: bid }; bp[k] = String(t.value).trim();
    call('saveItem', [bp, S.me], function (it) { putItem(it); toast('保存しました'); if (S.view === 'book') softRender(); }, function (e) { toast('保存できなかった：' + e.message, true); });
    return;
  }
  if (t.getAttribute('data-eco-buyer')) { S.ecoBuyer = t.value; return; }
  if (t.getAttribute('data-eco-owner')) {
    var ow = t.value;
    if (ow === '__add') { render(); askText('だれの商品ですか？（名前）', '', function (nm) { S.ecoOwner = nm || ''; S._keepScroll = window.scrollY; render(); }); return; }
    S.ecoOwner = ow; S._keepScroll = window.scrollY; render(); return;
  }
  if (t.getAttribute('data-act-change') === 'status') { save({ ID: S.cur.ID, ステータス: t.value }); return; }
  if (t.getAttribute('data-in') === 'noRepair') { save({ ID: S.cur.ID, リペア箇所: t.checked ? 'なし' : '' }); return; }
  if (t.getAttribute('data-in') === 'markPart') { sel().part = t.value; renderOv(); return; }
  if (t.getAttribute('data-in') === 'markR' || t.getAttribute('data-in') === 'markText') { renderOv(); return; }
  if ((k = t.getAttribute('data-draft'))) {
    if (k === '持ち主' && t.value === '__add') {
      t.value = S.draft.持ち主 || '';
      askText('だれの商品ですか？（名前）', '', function (dn) { S.draft.持ち主 = dn; S._keepScroll = window.scrollY; render(); });
      return;
    }
    if (k === '仕入先' && t.value === '__add') {
      t.value = S.draft.仕入先 || '';
      askText('どこで買いましたか？（例：エコリング、メルカリ）', '', function (nv) { if (!nv) return;
      busy(true, '足しています');
      call('addMaster', ['仕入先', nv, '', S.me], function (m) { busy(false); S.masters = m; var hit = (m.仕入先 || []).filter(function (b) { return norm(b) === norm(nv); })[0] || nv; S.draft.仕入先 = hit; S._keepScroll = window.scrollY; render(); toast('「' + hit + '」を足しました'); }, function (e) { busy(false); toast(e.message, true); }); });
      return;
    }
    S.draft[k] = t.value; if (isTyping(t)) { S._pend = true; newFootLight(); return; } S._keepScroll = window.scrollY; render(); return;
  }
  if (t.getAttribute('data-sold') === '売却先') { H.soldTo({ v: t.value }); return; }
  if ((k = t.getAttribute('data-rej'))) { S.ov[k] = t.value; renderOv(); return; }
}

/* ========== リペアマニュアル（直したところの候補に使う） ========== */
function loadManual() {
  var srcs = ['https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/repair-daicho-v21-data.js',
    'https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/repair-daicho-v21-data.js'];
  (function go(i) {
    if (i >= srcs.length) return;
    var el = document.createElement('script'); el.src = srcs[i]; el.onerror = function () { go(i + 1); };
    el.onload = function () { try { if (typeof D !== 'undefined') window.D = D; } catch (x) {} };
    document.head.appendChild(el);
  })(0);
}

window.RK = { S: S, call: call, render: render, save: save, putItem: putItem, openOv: openOv, closeOv: closeOv, toast: toast, busy: busy, esc: esc, yen: yen, toN: toN, norm: norm, H: H };
shell();
gate();
setTimeout(loadManual, 1200);
})();
