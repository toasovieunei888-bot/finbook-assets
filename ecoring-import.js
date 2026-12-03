/* エコオクの落札商品を、リペア管理に取り込む
   使い方：エコオクの「ご請求」か「ご請求(落札詳細)」の画面で、ブックマークの「リペア管理に送る」を押す */
(function () {
  if (window.__rkEco) { window.__rkEco.open(); return; }
  var API = window.RK_ECO_API || 'https://script.google.com/macros/s/AKfycbxUl_pWIK4DaQoPvyZW0yp3tbiFjE3lXlGFzkzBjF-p7Hk6-mmx15SD2U8AE1PD2YcrYQ/exec';
  var LIST = [], HAVE = {}, NAMES = [], BUSY = false;

  function yen(n) { return '¥' + Number(n || 0).toLocaleString(); }
  function nums(s) { return (String(s || '').match(/[\d,]+/g) || []).map(function (x) { return Number(x.replace(/,/g, '')); }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function call(fn, args) {
    return fetch(API, { method: 'POST', body: JSON.stringify({ fn: fn, args: args, rid: fn === 'ecoHave' ? '' : String(Date.now()) + Math.random(), tk: '' }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || '送れませんでした'); return j.data; });
  }
  function getDoc(url) {
    return fetch(url, { credentials: 'include' }).then(function (r) { return r.text(); })
      .then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); });
  }

  /* 落札詳細の表を読む */
  function readItems(doc) {
    var head = doc.querySelector('h2,h3,.head-title');
    var venue = head ? head.textContent.trim() : '';
    var dm = (doc.body.textContent.match(/落札日\s*:\s*(\d{4})\/(\d{2})\/(\d{2})/) || []);
    var day = dm.length ? dm[1] + '-' + dm[2] + '-' + dm[3] : '';
    var rows = [].slice.call(doc.querySelectorAll('tr')).filter(function (tr) { return tr.querySelector('a[href*="/client/auction-items/view/"]'); });
    return rows.map(function (tr) {
      var td = [].slice.call(tr.querySelectorAll('td')).map(function (x) { return x.textContent.trim().replace(/\s+/g, ' '); });
      var bid = nums(td[5]), fee = nums(td[6]), total = nums(td[td.length - 1])[0] || 0;
      if (!total) total = (bid[0] || 0) + (bid[1] || 0) + (fee[0] || 0) + (fee[1] || 0);
      var img = tr.querySelector('img[src*="images/item"]');
      return {
        落札番号: td[0], 商品名: td[2], ランク: td[4], 落札額: bid[0] || 0, 仕入値: total, 仕入日: day, 会場: venue,
        detail: tr.querySelector('a[href*="/client/auction-items/view/"]').getAttribute('href'),
        thumb: img ? img.getAttribute('src') : ''
      };
    }).filter(function (x) { return /^\d+$/.test(x.落札番号); });
  }

  /* 商品の画面から、写真・ブランド・注意事項を読む */
  function readDetail(it) {
    return getDoc(it.detail).then(function (doc) {
      var seen = {}, photos = [];
      [].slice.call(doc.querySelectorAll('img, a')).forEach(function (e) {
        var u = (e.getAttribute('src') || e.getAttribute('href') || '').split('?')[0];
        if (!/images\/item\//.test(u)) return;
        u = u.replace('resize.ecoauc.com', 'assets.ecoauc.com');
        if (u.indexOf('http') !== 0) u = 'https://assets.ecoauc.com' + (u[0] === '/' ? '' : '/') + u;
        if (seen[u]) return; seen[u] = 1; photos.push(u);
      });
      var sm = doc.querySelector('h2 small');
      var html = doc.body.innerHTML;
      var note = (html.match(/〈商品説明〉[\s\S]*?<p>([\s\S]*?)<\/p>/) || [])[1] || '';
      note = note.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      it.ブランド = sm ? sm.textContent.trim() : '';
      it.注意事項 = note;
      it.写真 = photos;
      return it;
    });
  }

  /* 画面 */
  var box = document.createElement('div');
  box.id = 'rk-eco';
  box.innerHTML = '<style>#rk-eco{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;font-family:-apple-system,"Hiragino Sans","Yu Gothic",sans-serif}'
    + '#rk-eco .p{background:#fff;width:min(720px,94vw);max-height:90vh;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.3)}'
    + '#rk-eco .h{background:#1E2A4A;color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center}#rk-eco .h b{font-size:17px}'
    + '#rk-eco .h button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}'
    + '#rk-eco .b{padding:14px 18px;overflow:auto;display:flex;flex-direction:column;gap:8px}'
    + '#rk-eco .r{display:flex;gap:10px;align-items:center;border:1px solid #E5E7EB;border-radius:10px;padding:8px}'
    + '#rk-eco .r img{width:56px;height:56px;object-fit:cover;border-radius:6px;background:#F3F4F6}#rk-eco .r .t{flex:1;font-size:13px;line-height:1.4}'
    + '#rk-eco .r .t small{color:#6B7280;display:block}#rk-eco .r input{width:22px;height:22px}#rk-eco .r.done{background:#F0FDF4}'
    + '#rk-eco .f{padding:12px 18px;border-top:1px solid #E5E7EB;display:flex;gap:10px;align-items:center;flex-wrap:wrap}'
    + '#rk-eco .f input{height:40px;border:1px solid #D1D5DB;border-radius:8px;padding:0 10px;width:140px;font-size:15px}'
    + '#rk-eco .go{flex:1;height:46px;border:0;border-radius:10px;background:#2563EB;color:#fff;font-size:16px;font-weight:700;cursor:pointer}#rk-eco .go:disabled{background:#9CA3AF}'
    + '#rk-eco .own{height:32px;border:1px solid #D1D5DB;border-radius:6px;padding:0 8px;font-size:13px;width:190px;margin-top:4px}#rk-eco .msg{font-size:13px;color:#374151}#rk-eco .ok{color:#15803D;font-weight:700}#rk-eco .ng{color:#B91C1C;font-weight:700}</style>'
    + '<div class="p"><div class="h"><b>リペア管理に送る</b><button data-x="close">✕</button></div><div class="b" id="rk-eco-list"><div class="msg">落札した商品を読み込んでいます…</div></div>'
    + '<datalist id="rk-eco-names"></datalist><div class="f"><label class="msg">登録する人 <input id="rk-eco-who"></label><button class="go" id="rk-eco-go" disabled>選んだ商品を登録する</button></div></div>';
  document.body.appendChild(box);
  var who = box.querySelector('#rk-eco-who');
  try { who.value = localStorage.getItem('rk_eco_who') || 'はち'; } catch (e) { who.value = 'はち'; }

  function draw() {
    var L = box.querySelector('#rk-eco-list');
    if (!LIST.length) { L.innerHTML = '<div class="msg">落札した商品が見つかりませんでした。<br>「ご請求」の画面か、「ご請求(落札詳細)」の画面で押してください。</div>'; return; }
    L.innerHTML = '<div class="msg">チェックした商品が「届く前（発送中）」としてリペア管理に入ります。仕入れ値は手数料・税こみの合計です。写真は商品ページの写真がすべて入ります。<br><b>ほかの人の代わりに仕入れた商品は、名前の欄にその人の名前を入れてください。</b>うちの在庫・利益とは分けて集計します。</div>'
      + LIST.map(function (x, i) {
        var h = HAVE[x.落札番号], st = x._st || '';
        return '<label class="r' + (h || x._done ? ' done' : '') + '"><input type="checkbox" data-i="' + i + '"' + (h || x._done ? ' disabled' : (x._on ? ' checked' : '')) + '>'
          + '<img src="' + esc(x.thumb) + '" alt=""><div class="t">' + esc(x.商品名) + '<small>' + esc(x.仕入日) + '　ランク ' + esc(x.ランク) + '　' + yen(x.仕入値) + '（落札 ' + yen(x.落札額) + '）</small>'
          + (h || x._done ? '' : '<input class="own" list="rk-eco-names" data-o="' + i + '" placeholder="うちの商品（ほかの人なら名前）" value="' + esc(x.持ち主 || '') + '">')
          + (h ? '<small class="ok">登録ずみ ' + esc(h) + '</small>' : '') + (st ? '<small class="' + (x._err ? 'ng' : 'ok') + '">' + esc(st) + '</small>' : '') + '</div></label>';
      }).join('');
    count();
  }
  function count() {
    var n = LIST.filter(function (x) { return x._on && !HAVE[x.落札番号] && !x._done; }).length;
    var b = box.querySelector('#rk-eco-go');
    b.disabled = BUSY || !n;
    b.textContent = BUSY ? '登録しています…' : (n ? '選んだ ' + n + '件を登録する' : '登録する商品を選ぶ');
  }
  box.addEventListener('click', function (e) {
    if (e.target.getAttribute('data-x') === 'close' || e.target === box) { if (!BUSY) box.style.display = 'none'; }
  });
  box.addEventListener('input', function (e) {
    var o = e.target.getAttribute('data-o');
    if (o !== null) LIST[o].持ち主 = e.target.value.trim();
  });
  box.addEventListener('change', function (e) {
    var i = e.target.getAttribute('data-i');
    if (i !== null) { LIST[i]._on = e.target.checked; count(); }
  });
  box.querySelector('#rk-eco-go').addEventListener('click', function () {
    var name = who.value.trim();
    if (!name) { alert('登録する人の名前を入れてください'); return; }
    try { localStorage.setItem('rk_eco_who', name); } catch (e) {}
    var todo = LIST.filter(function (x) { return x._on && !HAVE[x.落札番号] && !x._done; });
    BUSY = true; count();
    var k = 0;
    (function next() {
      if (k >= todo.length) { BUSY = false; draw(); return; }
      var x = todo[k++];
      x._st = '商品ページを読んでいます…'; x._err = false; draw(); BUSY = true; count();
      readDetail(x).then(function (it) {
        x._st = '写真 ' + it.写真.length + '枚を取り込んでいます…（1件 20〜40秒）'; draw(); BUSY = true; count();
        return call('importWon', [[{ 落札番号: it.落札番号, 商品名: it.商品名, ブランド: it.ブランド, ランク: it.ランク, 仕入値: it.仕入値, 落札額: it.落札額, 仕入日: it.仕入日, 会場: it.会場, 注意事項: it.注意事項, 写真: it.写真, 持ち主: x.持ち主 || '' }], name]);
      }).then(function (r) {
        var o = (r || [])[0] || {};
        x._done = true; x._on = false;
        HAVE[x.落札番号] = o.ID;
        x._st = o.dup ? 'すでに ' + o.ID + ' で登録されていました' : o.ID + ' で登録しました（' + (o.型 || '') + '・写真 ' + (o.photos || 0) + '枚' + (x.持ち主 ? '・' + x.持ち主 + 'さんの商品' : '') + '）';
        next();
      }).catch(function (err) {
        x._st = '登録できませんでした：' + err.message; x._err = true; next();
      });
    })();
  });

  /* 読み込み */
  var path = location.pathname, pages;
  if (/\/client\/bids\/items\/\d+/.test(path)) pages = Promise.resolve([readItems(document)]);
  else {
    var links = [].slice.call(document.querySelectorAll('a[href*="/client/bids/items/"]')).map(function (a) { return a.getAttribute('href'); });
    if (!/\/client\/bids\/bidwin/.test(path) && !links.length) {
      pages = getDoc('/client/bids/bidwin').then(function (d) {
        var l = [].slice.call(d.querySelectorAll('a[href*="/client/bids/items/"]')).map(function (a) { return a.getAttribute('href'); });
        return Promise.all(l.slice(0, 12).map(function (u) { return getDoc(u).then(readItems); }));
      });
    } else pages = Promise.all(links.slice(0, 12).map(function (u) { return getDoc(u).then(readItems); }));
  }
  pages.then(function (arr) {
    var seen = {};
    LIST = [].concat.apply([], arr).filter(function (x) { if (seen[x.落札番号]) return false; seen[x.落札番号] = 1; return true; });
    return call('ecoHave', [LIST.map(function (x) { return x.落札番号; })]);
  }).then(function (h) {
    HAVE = h || {};
    call('ecoNames', []).then(function (n) {
      NAMES = n || [];
      box.querySelector('#rk-eco-names').innerHTML = NAMES.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('');
    }).catch(function () {});
    LIST.forEach(function (x) { x._on = false; });   /* 前に手で登録した商品と二重にならないよう、最初は全部チェックなし */
    draw();
  }).catch(function (e) {
    box.querySelector('#rk-eco-list').innerHTML = '<div class="msg ng">読み込めませんでした：' + esc(e.message) + '</div>';
  });

  window.__rkEco = { open: function () { box.style.display = 'flex'; } };
})();
