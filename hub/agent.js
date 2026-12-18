/* おかねの図書館 報酬受取登録（図書館の中で登録する画面） 2026-12-18
 * - Tally に飛ばず、この画面で登録する
 * - 前に登録した内容・打ちかけの内容が最初から入っている（打ち直し不要）
 * - 不備はその場で赤く出る。直すのはその欄だけ
 * 使い方：このファイルを読み込むだけ。ページ内の Tally（報酬受取登録）ボタンを押すと、この画面が開く。
 *         window.fbAgentReg() でも開ける。
 */
(function () {
  if (window.fbAgentReg) return;
  var API = 'https://finbook-agent-register.toasovie-unei888.workers.dev';
  var DOCS = {
    kiyaku: 'https://finbook888.com/usage-1',
    keiyaku: 'https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b23fff9ca2fd4c10753df2b_gyomu-itaku-keiyaku-20261218.pdf',
    pp: 'https://finbook888.com/privacy-1'
  };
  var F = [
    { k: '氏名', ph: '例）山田 花子', ac: 'name' },
    { k: 'フリガナ', ph: '例）ヤマダ ハナコ', kana: 1 },
    { k: 'メール', ph: '例）hanako@example.com', type: 'email', ac: 'email' },
    { k: '電話番号', ph: '例）09012345678', type: 'tel', ac: 'tel', num: 1 },
    { k: '生年月日', type: 'date', ac: 'bday' },
    { k: '住所', ph: '例）福岡県福岡市中央区天神1-2-3 ○○マンション101', ac: 'street-address' },
    { sec: '報酬の振込先' },
    { k: '銀行名', ph: '例）福岡銀行／ゆうちょ銀行', list: 1 },
    { k: '支店名', ph: '例）天神支店（ゆうちょは「〇一八」など漢数字の店名）' },
    { k: '口座種別', choice: ['普通', '当座'] },
    { k: '口座番号', ph: '7桁（例）1234567', type: 'tel', num: 1 },
    { k: '口座名義', ph: '例）ヤマダ ハナコ（通帳と同じカタカナ）', kana: 1 }
  ];
  var AGREE = [
    '個人情報の取扱いに同意します。',
    'プライバシーポリシーを確認しこれに同意します。',
    '紹介報酬の税務処理（確定申告等）を自己責任で行うことに同意します。',
    '私は反社会的勢力に該当せず、また反社会的勢力と一切の関係を有していません。',
    '利用規約および業務委託契約書を確認し、これに同意します。'
  ];
  var BANKS = ['ゆうちょ銀行', '三菱UFJ銀行', '三井住友銀行', 'みずほ銀行', 'りそな銀行', '楽天銀行', 'PayPay銀行', '住信SBIネット銀行', 'ソニー銀行', 'auじぶん銀行', 'GMOあおぞらネット銀行', 'イオン銀行', 'セブン銀行', '福岡銀行', '西日本シティ銀行', '北九州銀行', '佐賀銀行', '肥後銀行', '鹿児島銀行', '大分銀行', '宮崎銀行', '十八親和銀行', '筑邦銀行'];

  var memberId = '', st = { data: {}, agree: [0, 0, 0, 0, 0] }, root = null, busy = false;

  // ---------- 文字の整え ----------
  function z2h(s) { return String(s || '').replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }); }
  function digits(s) { return z2h(s).replace(/[^0-9]/g, ''); }
  // Tally の電話番号は +81 付き（818012345678）なので 0 始まりに戻す
  function telJP(s) { var t = digits(s); return /^81\d{9,10}$/.test(t) ? '0' + t.slice(2) : t; }
  function toKata(s) { return String(s || '').replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); }); }
  function check(k, v) {
    v = String(v || '').trim();
    if (!v) return '入力してください';
    if (k === 'フリガナ' && !/^[ァ-ヶー\s　]+$/.test(v)) return 'カタカナで入力してください';
    if (k === 'メール' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'メールアドレスの形が正しくありません';
    if (k === '電話番号') { var t = digits(v); if (t.length < 10 || t.length > 11) return '10〜11桁で入力してください（いまは' + t.length + '桁）'; }
    if (k === '生年月日' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return '日付を選んでください';
    if (k === '口座番号') { var a = digits(v); if (!/ゆうちょ/.test(st.data['銀行名'] || '') && a.length !== 7) return '7桁で入力してください（いまは' + a.length + '桁）'; }
    if (k === '口座名義' && !/^[ァ-ヶー\s　（）()．.\-]+$/.test(v)) return 'カタカナで入力してください（通帳の名義と同じ）';
    return '';
  }
  // 生年月日：Tally の書き方（2026/01/02 や 2026-1-2）を date 欄の形にそろえる
  function normDate(v) {
    var m = String(v || '').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
    return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : '';
  }

  // ---------- 打ちかけの保存（この端末の中だけ） ----------
  function dkey() { return 'fh_agent_draft_' + (memberId || 'x'); }
  function saveDraft() { try { localStorage.setItem(dkey(), JSON.stringify({ t: Date.now(), data: st.data, agree: st.agree })); } catch (e) {} }
  function loadDraft() { try { return JSON.parse(localStorage.getItem(dkey()) || 'null'); } catch (e) { return null; } }
  function clearDraft() { try { localStorage.removeItem(dkey()); } catch (e) {} }

  function token() {
    var ms = window.$memberstackDom;
    if (!ms || !ms.getMemberCookie) return Promise.resolve('');
    try { return Promise.resolve(ms.getMemberCookie()).then(function (t) { return t || ''; }); } catch (e) { return Promise.resolve(''); }
  }
  function api(path, body) {
    return token().then(function (tk) {
      body.token = tk;
      return fetch(API + path, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { j._s = r.status; return j; }); });
    });
  }

  // ---------- 画面 ----------
  var CSS = '#fhAg{position:fixed;inset:0;z-index:2147483000;background:rgba(10,40,70,.45);display:flex;align-items:flex-end;justify-content:center;font-family:"Hiragino Maru Gothic ProN","M PLUS Rounded 1c","Hiragino Sans",sans-serif;-webkit-text-size-adjust:100%}' +
    '#fhAg *{box-sizing:border-box}' +
    '#fhAg .pn{background:#F4FAFF;width:100%;max-width:520px;height:94vh;height:94dvh;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.25);animation:fhAgUp .28s ease-out}' +
    '@keyframes fhAgUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}' +
    '#fhAg .hd{background:linear-gradient(135deg,#2E96E2,#1C6FB8);color:#fff;padding:16px 18px 14px;position:relative}' +
    '#fhAg .hd b{display:block;font-size:20px;letter-spacing:.02em}#fhAg .hd small{font-size:12.5px;opacity:.92;display:block;margin-top:4px;line-height:1.5}' +
    '#fhAg .x{position:absolute;right:12px;top:12px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.22);color:#fff;font-size:20px;line-height:36px;cursor:pointer}' +
    '#fhAg .bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px 24px}' +
    '#fhAg .stt{border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.6;margin-bottom:14px;font-weight:700}' +
    '#fhAg .stt.ok{background:#E3F7EA;color:#17713A;border:2px solid #9FDDB4}#fhAg .stt.ng{background:#FFF1E0;color:#A35400;border:2px solid #FFC98A}#fhAg .stt.no{background:#FFE9EC;color:#B3233A;border:2px solid #FFB3BF}#fhAg .stt.ld{background:#fff;color:#567;border:2px dashed #BFD8EE}' +
    '#fhAg .stt span{display:block;font-weight:400;font-size:12.5px;margin-top:2px}' +
    '#fhAg .sec{font-size:15px;font-weight:800;color:#1C6FB8;margin:20px 2px 8px;display:flex;align-items:center;gap:6px}' +
    '#fhAg .f{background:#fff;border-radius:14px;padding:10px 12px 12px;margin-bottom:10px;border:2px solid #E1EEF9;transition:border-color .15s}' +
    '#fhAg .f.er{border-color:#FF7A8C;background:#FFF7F8}#fhAg .f.gd{border-color:#BFE6CC}' +
    '#fhAg label{display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:#24425E;margin-bottom:6px}' +
    '#fhAg label i{font-style:normal;font-size:11px;font-weight:700;color:#fff;background:#FF6B81;border-radius:6px;padding:1px 6px}#fhAg .f.gd label i{background:#3DB36A}' +
    '#fhAg input[type=text],#fhAg input[type=email],#fhAg input[type=tel],#fhAg input[type=date]{width:100%;font-size:17px;padding:11px 12px;border-radius:10px;border:1.5px solid #C9DDEE;background:#FBFDFF;color:#12324F;outline:none;-webkit-appearance:none;appearance:none;min-height:46px}' +
    '#fhAg input:focus{border-color:#2E96E2;box-shadow:0 0 0 3px rgba(46,150,226,.18)}' +
    '#fhAg .em{color:#D62A45;font-size:12.5px;font-weight:700;margin-top:6px;display:none}#fhAg .f.er .em{display:block}' +
    '#fhAg .ch{display:flex;gap:8px}#fhAg .ch button{flex:1;font-size:16px;font-weight:800;padding:11px 0;border-radius:10px;border:2px solid #C9DDEE;background:#fff;color:#567;cursor:pointer}#fhAg .ch button.on{background:#2E96E2;border-color:#2E96E2;color:#fff}' +
    '#fhAg .docs{display:flex;flex-direction:column;gap:6px;margin:4px 0 10px}#fhAg .docs a{display:block;background:#fff;border:2px solid #E1EEF9;border-radius:12px;padding:10px 12px;color:#1C6FB8;font-weight:800;font-size:14px;text-decoration:none}' +
    '#fhAg .ag{background:#fff;border-radius:14px;border:2px solid #E1EEF9;padding:4px 10px}#fhAg .ag.er{border-color:#FF7A8C}' +
    '#fhAg .ag div{display:flex;gap:10px;align-items:flex-start;padding:10px 2px;border-bottom:1px dashed #E1EEF9;font-size:13.5px;line-height:1.5;color:#24425E;cursor:pointer}#fhAg .ag div:last-child{border-bottom:0}' +
    '#fhAg .ag b{flex:0 0 24px;height:24px;border-radius:7px;border:2px solid #9DBBD6;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px}#fhAg .ag div.on b{background:#2E96E2;border-color:#2E96E2}' +
    '#fhAg .all{display:block;width:100%;margin:8px 0 0;font-size:14px;font-weight:800;color:#1C6FB8;background:#E8F3FC;border:0;border-radius:10px;padding:10px;cursor:pointer}' +
    '#fhAg .ft{padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #E1EEF9}' +
    '#fhAg .go{width:100%;font-size:18px;font-weight:900;color:#fff;background:linear-gradient(135deg,#FF9F2E,#FF7A1A);border:0;border-radius:14px;padding:15px;cursor:pointer;box-shadow:0 4px 0 #D9620B}' +
    '#fhAg .go[disabled]{background:#B9C9D8;box-shadow:0 4px 0 #9FB1C2}' +
    '#fhAg .nt{font-size:11.5px;color:#6A8299;text-align:center;margin-top:8px;line-height:1.5}' +
    '#fhAg .msg{font-size:13px;color:#D62A45;font-weight:700;text-align:center;margin-bottom:8px;display:none}' +
    '#fhAg .done{text-align:center;padding:40px 10px}#fhAg .done .ic{font-size:64px}#fhAg .done b{display:block;font-size:22px;color:#17713A;margin:10px 0}#fhAg .done p{font-size:14px;color:#456;line-height:1.7}';

  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function build() {
    if (!document.getElementById('fhAgCss')) { var s = document.createElement('style'); s.id = 'fhAgCss'; s.textContent = CSS; document.head.appendChild(s); }
    root = document.createElement('div'); root.id = 'fhAg';
    var html = '<div class="pn"><div class="hd"><b>💴 報酬受取登録</b><small>紹介やマイルの報酬を受け取るための登録です。<br>入れた内容は自動で残るので、途中でやめても続きから入れられます。</small><button class="x" data-a="x" aria-label="閉じる">×</button></div><div class="bd">';
    html += '<div class="stt ld" id="fhAgSt">登録状況を確認しています…</div>';
    html += '<div class="sec">👤 あなたの情報</div>';
    F.forEach(function (f) {
      if (f.sec) { html += '<div class="sec">🏦 ' + f.sec + '</div>'; return; }
      html += '<div class="f" data-k="' + f.k + '"><label>' + f.k + '<i>必須</i></label>';
      if (f.choice) html += '<div class="ch">' + f.choice.map(function (c) { return '<button type="button" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>';
      else html += '<input type="' + (f.type || 'text') + '" ' + (f.ph ? 'placeholder="' + h(f.ph) + '" ' : '') + (f.ac ? 'autocomplete="' + f.ac + '" ' : 'autocomplete="off" ') + (f.num ? 'inputmode="numeric" ' : '') + (f.list ? 'list="fhAgBanks" ' : '') + 'data-in="' + f.k + '">';
      html += '<div class="em"></div></div>';
    });
    html += '<datalist id="fhAgBanks">' + BANKS.map(function (b) { return '<option value="' + b + '">'; }).join('') + '</datalist>';
    html += '<div class="sec">📄 規約への同意</div><div class="docs"><a href="' + DOCS.kiyaku + '" target="_blank" rel="noopener">📘 利用規約を見る</a><a href="' + DOCS.keiyaku + '" target="_blank" rel="noopener">📗 業務委託契約書を見る</a><a href="' + DOCS.pp + '" target="_blank" rel="noopener">📙 プライバシーポリシーを見る</a></div>';
    html += '<div class="ag" id="fhAgAg">' + AGREE.map(function (t, i) { return '<div data-g="' + i + '"><b>✓</b><span>' + t + '</span></div>'; }).join('') + '</div><button type="button" class="all" data-a="all">✅ 5つすべてに同意する</button><div class="em" id="fhAgAgE" style="color:#D62A45;font-size:12.5px;font-weight:700;margin-top:6px;display:none">すべての項目に同意してください</div>';
    html += '</div><div class="ft"><div class="msg" id="fhAgMsg"></div><button class="go" data-a="go">この内容で登録する</button><div class="nt">入力中の内容はこのスマホの中にだけ一時保存されます</div></div></div>';
    root.innerHTML = html;
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';

    root.addEventListener('click', function (e) {
      if (e.target === root) return close();
      var a = e.target.closest('[data-a]'), c = e.target.closest('[data-c]'), g = e.target.closest('[data-g]');
      if (a && a.getAttribute('data-a') === 'x') return close();
      if (a && a.getAttribute('data-a') === 'all') { st.agree = [1, 1, 1, 1, 1]; paintAgree(); saveDraft(); return; }
      if (a && a.getAttribute('data-a') === 'go') return submit();
      if (a && a.getAttribute('data-a') === 'reload') { location.reload(); return; }
      if (c) { st.data['口座種別'] = c.getAttribute('data-c'); paintChoice(); mark('口座種別', true); saveDraft(); return; }
      if (g) { var i = +g.getAttribute('data-g'); st.agree[i] = st.agree[i] ? 0 : 1; paintAgree(); saveDraft(); }
    });
    root.addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-in'); if (!k) return;
      st.data[k] = e.target.value; saveDraft();
      var box = e.target.closest('.f'); if (box.classList.contains('er')) mark(k, true); // 直したらすぐ赤を消す
    });
    root.addEventListener('blur', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-in'); if (!k) return;
      var f = F.filter(function (x) { return x.k === k; })[0] || {};
      var v = e.target.value;
      if (f.kana) v = toKata(v).replace(/　/g, ' ').replace(/\s+/g, ' ').trim();
      if (f.num) v = k === '電話番号' ? telJP(v) : digits(v);
      if (k === 'メール') v = z2h(v).trim();
      if (v !== e.target.value) { e.target.value = v; st.data[k] = v; saveDraft(); }
      if (v) mark(k, true);
    }, true);
  }
  function paintChoice() {
    root.querySelectorAll('[data-c]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-c') === st.data['口座種別']); });
  }
  function paintAgree() {
    root.querySelectorAll('[data-g]').forEach(function (d) { d.classList.toggle('on', !!st.agree[+d.getAttribute('data-g')]); });
    var all = st.agree.every(Boolean);
    root.querySelector('#fhAgAg').classList.toggle('er', false);
    root.querySelector('#fhAgAgE').style.display = 'none';
    root.querySelector('[data-a=all]').style.display = all ? 'none' : 'block';
  }
  function fill() {
    F.forEach(function (f) {
      if (!f.k || f.choice) return;
      var el = root.querySelector('[data-in="' + f.k + '"]');
      if (el) el.value = st.data[f.k] || '';
    });
    paintChoice(); paintAgree();
  }
  // show=true のときはエラーを出す（false なら消すだけ）
  function mark(k, show, msg) {
    var box = root.querySelector('.f[data-k="' + k + '"]'); if (!box) return '';
    var m = msg != null ? msg : check(k, st.data[k]);
    box.classList.toggle('er', !!(show && m));
    box.classList.toggle('gd', !m);
    box.querySelector('.em').textContent = m ? '⚠️ ' + m : '';
    return m;
  }
  function status(j) {
    var el = root.querySelector('#fhAgSt'); if (!el) return;
    if (!j || !j.ok) { el.className = 'stt ld'; el.innerHTML = '登録状況を確認できませんでした<span>このまま入力して登録できます</span>'; return; }
    if (j.registered && !j.missing) { el.className = 'stt ok'; el.innerHTML = '✅ 登録済みです<span>前に登録した内容が入っています。変えたいところだけ直して、下のボタンを押してください。</span>'; }
    else if (j.registered && j.missing) { el.className = 'stt ng'; el.innerHTML = '🟠 直してほしいところがあります<span>' + h(j.missing) + '<br>赤くなっている欄だけ直して、下のボタンを押してください。</span>'; }
    else { el.className = 'stt no'; el.innerHTML = '🔴 まだ登録が終わっていません<span>報酬を受け取るには、この登録が必要です。</span>'; }
  }

  function submit() {
    if (busy) return;
    var first = null;
    F.forEach(function (f) { if (!f.k) return; if (mark(f.k, true) && !first) first = root.querySelector('.f[data-k="' + f.k + '"]'); });
    var agOk = st.agree.every(Boolean);
    if (!agOk) { root.querySelector('#fhAgAg').classList.add('er'); root.querySelector('#fhAgAgE').style.display = 'block'; if (!first) first = root.querySelector('#fhAgAg'); }
    var msg = root.querySelector('#fhAgMsg');
    if (first) {
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      msg.textContent = '赤くなっている所だけ直してください（ほかはそのまま残っています）'; msg.style.display = 'block';
      return;
    }
    msg.style.display = 'none';
    busy = true;
    var go = root.querySelector('.go'); go.disabled = true; go.textContent = '登録しています…';
    var data = {};
    F.forEach(function (f) { if (f.k) data[f.k] = String(st.data[f.k] || '').trim(); });
    api('/app/save', { data: data, agree: true }).then(function (j) {
      busy = false; go.disabled = false; go.textContent = 'この内容で登録する';
      if (j.ok) { clearDraft(); done(); return; }
      if (j.errors) {
        var f1 = null;
        Object.keys(j.errors).forEach(function (k) {
          if (k === 'agree') { root.querySelector('#fhAgAg').classList.add('er'); root.querySelector('#fhAgAgE').style.display = 'block'; return; }
          mark(k, true, j.errors[k]); if (!f1) f1 = root.querySelector('.f[data-k="' + k + '"]');
        });
        if (f1) f1.scrollIntoView({ behavior: 'smooth', block: 'center' });
        msg.textContent = '赤くなっている所だけ直してください（ほかはそのまま残っています）'; msg.style.display = 'block';
        return;
      }
      msg.textContent = j.error || '登録できませんでした。少し待ってもう一度押してください（入力した内容は残っています）'; msg.style.display = 'block';
    }).catch(function () {
      busy = false; go.disabled = false; go.textContent = 'この内容で登録する';
      msg.textContent = '通信できませんでした。電波のよい所でもう一度押してください（入力した内容は残っています）'; msg.style.display = 'block';
    });
  }
  function done() {
    var pn = root.querySelector('.pn');
    pn.querySelector('.bd').innerHTML = '<div class="done"><div class="ic">🎉</div><b>登録できました</b><p>報酬は、この口座に振り込まれます。<br>内容を変えたいときは、同じボタンから開けば<br>今の内容が入った状態で直せます。</p></div>';
    pn.querySelector('.ft').innerHTML = '<button class="go" data-a="reload" style="background:linear-gradient(135deg,#3DB36A,#23914F);box-shadow:0 4px 0 #1A7340">とじる</button>';
  }
  function close() {
    if (root) { root.remove(); root = null; }
    document.documentElement.style.overflow = '';
  }

  window.fbAgentReg = function () {
    if (root) return;
    var ms = window.$memberstackDom;
    var getM = ms && ms.getCurrentMember ? ms.getCurrentMember() : Promise.resolve(null);
    Promise.resolve(getM).then(function (r) {
      var m = r && r.data;
      memberId = (m && m.id) || '';
      st = { data: {}, agree: [0, 0, 0, 0, 0] };
      var dr = loadDraft();
      if (dr) { st.data = dr.data || {}; st.agree = dr.agree || st.agree; }
      if (!st.data['メール'] && m && m.auth && m.auth.email) st.data['メール'] = m.auth.email;
      build(); fill();
      api('/app/me', {}).then(function (j) {
        if (!root) return;
        status(j);
        if (j && j.ok && j.data) {
          var d = j.data;
          if (d['生年月日']) d['生年月日'] = normDate(d['生年月日']);
          if (d['口座種別']) d['口座種別'] = /当座/.test(d['口座種別']) ? '当座' : '普通';
          if (d['電話番号']) d['電話番号'] = telJP(d['電話番号']);
          if (d['口座番号']) { d['口座番号'] = digits(d['口座番号']); if (d['口座番号'].length === 6 && !/ゆうちょ/.test(d['銀行名'] || '')) d['口座番号'] = '0' + d['口座番号']; } // Tally で消えた先頭の0を戻す
          // 打ちかけ（この端末）があればそちらを優先、空いている欄だけ前の登録で埋める
          Object.keys(d).forEach(function (k) { if (!String(st.data[k] || '').trim()) st.data[k] = d[k]; });
          // 同意は本人が毎回チェックする（新しい業務委託契約書への同意を、勝手に入れないため）
          fill();
          // 前の登録で不備がある欄は、開いた時点で赤くする
          F.forEach(function (f) { if (f.k && st.data[f.k]) mark(f.k, true); });
        }
      }).catch(function () { status(null); });
    });
  };

  // ページ内の Tally（報酬受取登録）のボタンを押したら、この画面を開く
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="tally.so"],[data-tally-open]');
    if (!a) return;
    var href = a.getAttribute('href') || '', id = a.getAttribute('data-tally-open') || '';
    if (href.indexOf('tally.so') < 0 && !id) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    window.fbAgentReg();
  }, true);
  // ?agent=1 で開いたら最初から表示（LINE などから案内する用）
  if (/[?&]agent=1/.test(location.search)) {
    var t0 = Date.now();
    (function wait() { if (window.$memberstackDom || Date.now() - t0 > 6000) window.fbAgentReg(); else setTimeout(wait, 200); })();
  }
})();

/* 新しい業務委託契約書（2026-12-18版）への同意
 * - マイルランキングを開いたとき、登録済みで未同意の人に1回出す（紹介をしない人にも同意してもらうため）
 * - 同意した人の記録を、スプレッドシートの「契約同意」タブにも反映する（端末ごとに1回）
 */
(function () {
  var API = 'https://finbook-agent-register.toasovie-unei888.workers.dev';
  var FIELD = 'agent-contract-agreed', VER = '2026-12-18';
  var KEIYAKU = 'https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b23fff9ca2fd4c10753df2b_gyomu-itaku-keiyaku-20261218.pdf';
  var KIYAKU = 'https://finbook888.com/usage-1';
  function ms() { return window.$memberstackDom; }
  function ping(m) {
    var k = 'fh_cs_' + m.id;
    try { if (localStorage.getItem(k)) return; } catch (e) {}
    Promise.resolve(ms().getMemberCookie()).then(function (tk) {
      return fetch(API + '/app/ping', { method: 'POST', body: JSON.stringify({ token: tk }) }).then(function (r) { return r.json(); });
    }).then(function (j) { if (j && j.synced) try { localStorage.setItem(k, '1'); } catch (e) {} }).catch(function () {});
  }
  function ask(m) {
    if (document.getElementById('fhCt')) return;
    var d = document.createElement('div'); d.id = 'fhCt';
    d.innerHTML = '<style>#fhCt{position:fixed;inset:0;z-index:2147482000;background:rgba(10,40,70,.5);display:flex;align-items:center;justify-content:center;padding:18px;font-family:"Hiragino Maru Gothic ProN","M PLUS Rounded 1c",sans-serif}#fhCt .b{background:#FFFBF2;border-radius:22px;max-width:420px;width:100%;padding:20px 18px;box-shadow:0 10px 30px rgba(0,0,0,.25);color:#3A2E1F;position:relative}#fhCt h3{margin:0 0 8px;font-size:18px;font-weight:900;text-align:center}#fhCt p{font-size:13.5px;line-height:1.75;margin:0 0 10px;font-weight:700}#fhCt a.dc{display:block;background:#fff;border:2px solid #EADFC6;border-radius:12px;padding:10px 12px;color:#1C6FB8;font-weight:900;font-size:14px;text-decoration:none;margin-bottom:8px}#fhCt label{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:12px;padding:12px;font-size:14px;font-weight:800;line-height:1.5;cursor:pointer;border:2px solid #EADFC6}#fhCt input{width:22px;height:22px;flex:none;margin:0;accent-color:#4FAE49}#fhCt .go{width:100%;margin-top:12px;border:0;border-radius:14px;padding:14px;font-size:16px;font-weight:900;color:#fff;background:#4FAE49;box-shadow:0 4px 0 #2F7F2B;cursor:pointer;font-family:inherit}#fhCt .go[disabled]{opacity:.45}#fhCt .x{position:absolute;right:10px;top:10px;width:32px;height:32px;border-radius:50%;border:0;background:#F1E8D6;font-size:18px;cursor:pointer}#fhCt .er{color:#D62A45;font-size:12.5px;font-weight:800;display:none;margin-top:8px;text-align:center}</style>' +
      '<div class="b"><button class="x" aria-label="閉じる">×</button><h3>📄 報酬のルールが新しくなりました</h3><p>紹介やマイルの報酬を受け取るためのルール（業務委託契約書）を新しくしました。内容を見て、同意をお願いします。<br>同意は1回だけです。口座の登録し直しはいりません。</p>' +
      '<a class="dc" href="' + KEIYAKU + '" target="_blank" rel="noopener">📗 業務委託契約書を見る</a><a class="dc" href="' + KIYAKU + '" target="_blank" rel="noopener">📘 利用規約を見る</a>' +
      '<label><input type="checkbox" id="fhCtC"><span>利用規約および業務委託契約書を確認し、これに同意します。</span></label><button class="go" disabled>同意して進む</button><div class="er">記録できませんでした。もう一度押してください</div></div>';
    document.body.appendChild(d);
    var c = d.querySelector('#fhCtC'), go = d.querySelector('.go'), er = d.querySelector('.er');
    d.querySelector('.x').onclick = function () { d.remove(); };
    c.onchange = function () { go.disabled = !c.checked; };
    go.onclick = function () {
      if (!c.checked) return;
      var v = VER + '版に同意 ' + new Date().toISOString(), f = {}; f[FIELD] = v;
      go.disabled = true; go.textContent = '記録しています…'; er.style.display = 'none';
      ms().updateMember({ customFields: f }).then(function (r) {
        var cf = r && r.data && r.data.customFields;
        if (cf && cf[FIELD] !== v) throw new Error('not saved');
        d.querySelector('.b').innerHTML = '<h3>✅ 同意を受け付けました</h3><p style="text-align:center">ありがとうございます。</p><button class="go" id="fhCtOk">とじる</button>';
        d.querySelector('#fhCtOk').onclick = function () { d.remove(); };
        m.customFields = m.customFields || {}; m.customFields[FIELD] = v; ping(m);
      }).catch(function () { go.disabled = false; go.textContent = '同意して進む'; er.style.display = 'block'; });
    };
  }
  function start() {
    var s = ms(); if (!s) return void setTimeout(start, 400);
    s.getCurrentMember().then(function (r) {
      var m = r && r.data; if (!m) return;
      var cf = m.customFields || {};
      var agreed = String(cf[FIELD] || '').indexOf(VER) === 0;
      if (agreed) return ping(m);
      if (String(cf['is_agent_registered']) === 'true' && /mairu/.test(location.pathname)) setTimeout(function () { ask(m); }, 1200);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
