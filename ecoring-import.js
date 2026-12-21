/* エコオクの落札商品を、リペア管理の「振り分け待ち」に全部送る
   使い方：エコオクにログインした画面（どこでもよい）で、ブックマークの「リペア管理に送る」を押す
   そのあと、リペア管理のホーム「エコオクの仕入れを振り分ける」で、日付ごとにだれの商品かを選んで取り込む */
(function () {
  if (window.__rkEco) { window.__rkEco.open(); return; }
  var API = window.RK_ECO_API || 'https://script.google.com/macros/s/AKfycbxUl_pWIK4DaQoPvyZW0yp3tbiFjE3lXlGFzkzBjF-p7Hk6-mmx15SD2U8AE1PD2YcrYQ/exec';

  function nums(s) { return (String(s || '').match(/[\d,]+/g) || []).map(function (x) { return Number(x.replace(/,/g, '')); }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function call(fn, args) {
    return fetch(API, { method: 'POST', body: JSON.stringify({ fn: fn, args: args, rid: fn === 'ecoKnown' ? '' : String(Date.now()) + Math.random(), tk: '' }) })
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
      var note = (doc.body.innerHTML.match(/〈商品説明〉[\s\S]*?<p>([\s\S]*?)<\/p>/) || [])[1] || '';
      it.ブランド = sm ? sm.textContent.trim() : '';
      it.注意事項 = note.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      it.写真 = photos;
      delete it.detail;
      return it;
    });
  }

  /* 画面 */
  var box = document.createElement('div');
  box.id = 'rk-eco';
  box.innerHTML = '<style>#rk-eco{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;font-family:-apple-system,"Hiragino Sans","Yu Gothic",sans-serif}'
    + '#rk-eco .p{background:#fff;width:min(560px,94vw);border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.3)}'
    + '#rk-eco .h{background:#1E2A4A;color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center}#rk-eco .h b{font-size:17px}'
    + '#rk-eco .h button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}'
    + '#rk-eco .b{padding:18px;font-size:15px;line-height:1.7;color:#111827}#rk-eco .bar{height:10px;background:#E5E7EB;border-radius:6px;overflow:hidden;margin:12px 0}'
    + '#rk-eco .bar i{display:block;height:100%;width:0;background:#2563EB;transition:width .3s}#rk-eco .ok{color:#15803D;font-weight:700}#rk-eco .ng{color:#B91C1C;font-weight:700}'
    + '#rk-eco small{color:#6B7280;display:block}</style>'
    + '<div class="p"><div class="h"><b>リペア管理に送る</b><button data-x="close">✕</button></div><div class="b"><div id="rk-eco-msg">落札した商品を読み込んでいます…</div><div class="bar"><i id="rk-eco-bar"></i></div><small id="rk-eco-sub"></small></div></div>';
  document.body.appendChild(box);
  var BUSY = true;
  box.addEventListener('click', function (e) { if ((e.target.getAttribute('data-x') === 'close' || e.target === box) && !BUSY) box.style.display = 'none'; });
  function msg(t, sub, pct) {
    box.querySelector('#rk-eco-msg').innerHTML = t;
    box.querySelector('#rk-eco-sub').textContent = sub || '';
    if (pct !== undefined) box.querySelector('#rk-eco-bar').style.width = Math.round(pct) + '%';
  }
  /* 送ったあと、そのまま全部取り込む。手で登録ずみの商品と同じものは、新しく作らずにつなげる */
  function norm(v) { v = String(v || ''); try { v = v.normalize('NFKC'); } catch (e) {} return v.replace(/[・･\s　\-‐_.]/g, '').toLowerCase(); }
  function dd(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
  function key(v) { return norm(String(v || '').split(/[\s　(（]/)[0]).replace(/ー/g, ''); }
  /* 間違ってつなげないように：候補が1件にしぼれたときだけつなげる。
     同じモデル・近い日付の候補が2件以上ある／同じ商品を2つの落札が取り合う ときは、つなげずに「登録」画面に回す */
  function match(E) {
    var pick = {}, done = {};
    var list = E.wait.slice().sort(function (a, b) { return String(a.仕入日).localeCompare(String(b.仕入日)); });
    [false, true].forEach(function (loose) {
      var want = {}, claim = {};
      list.forEach(function (x) {
        if (done[x.落札番号]) return;
        var nn = norm(x.商品名).replace(/ー/g, ''), hits = [];
        E.cands.forEach(function (c) {
          if (!c.仕入日 || !x.仕入日) return;
          var g = dd(x.仕入日, c.仕入日); if (g < -3 || g > 30) return;
          var k = key(c.型); if (loose) k = k.replace(/[0-9a-z]+$/, '');
          if (k.length < 2 || nn.indexOf(k) < 0) return;
          hits.push(c.ID);
        });
        if (hits.length) { done[x.落札番号] = 1; }
        if (hits.length === 1) { want[x.落札番号] = hits[0]; claim[hits[0]] = (claim[hits[0]] || 0) + 1; }
      });
      Object.keys(want).forEach(function (n) { if (claim[want[n]] === 1) pick[n] = want[n]; });
    });
    var used = {};
    Object.keys(pick).forEach(function (n) { if (used[pick[n]]) delete pick[n]; else used[pick[n]] = 1; });
    return pick;
  }
  function acceptAll() {
    return call('ecoPending', [who]).then(function (E) {
      /* 手で登録ずみの商品とつながるものだけ取り込む。残りは、だれかが「登録」したときに出てくる */
      var pick = match(E), T = E.wait.filter(function (x) { return pick[x.落札番号]; }), i = 0, link = 0, ng = 0, left = E.wait.length - T.length;
      if (!T.length) return { n: 0, link: 0, left: left };
      return new Promise(function (done) {
        (function next() {
          if (i >= T.length) return done({ n: T.length - ng, link: link, ng: ng, left: left });
          var x = T[i++], id = pick[x.落札番号] || '';
          msg('登録ずみの商品に写真をつなげています…', i + ' / ' + T.length + ' 件・1件30秒ほど', (i / T.length) * 100);
          call('ecoAccept', [x.落札番号, '', id, 'はち', who]).then(function () { if (id) link++; next(); }).catch(function () { ng++; next(); });
        })();
      });
    });
  }
  var who = 'はち';
  try { who = localStorage.getItem('rk_eco_who') || 'はち'; } catch (e) {}

  /* 1. ご請求の一覧 → 会ごとの落札詳細 */
  var pageList = /\/client\/bids\/items\/\d+/.test(location.pathname) ? Promise.resolve([location.pathname])
    : getDoc('/client/bids/bidwin').then(function (d) {
      var seen = {};
      return [].slice.call(d.querySelectorAll('a[href*="/client/bids/items/"]')).map(function (a) { return a.getAttribute('href').split('?')[0]; })
        .filter(function (u) { if (seen[u]) return false; seen[u] = 1; return true; });
    });
  var ALL = [];
  /* ブランドバッグだけ扱う。靴・服・財布・小物などは送らない */
  function isBag(name) { name = String(name || ''); return /バッグ|ﾊﾞｯｸﾞ|リュック|ボストン|クラッチ|ショルダー|トート|ハンド/.test(name) && !/靴|シューズ|スニーカー|ブーツ|サンダル|財布|ウォレット|時計|ネックレス|リング|アクセサリー|ベルト|スカーフ|衣類|服/.test(name); }
  pageList.then(function (urls) {
    var i = 0;
    return new Promise(function (done) {
      (function next() {
        if (i >= urls.length) return done();
        msg('落札した商品を読み込んでいます…', (i + 1) + ' / ' + urls.length + ' 回分', (i / urls.length) * 20);
        getDoc(urls[i++]).then(function (d) { ALL = ALL.concat(readItems(d)); next(); }).catch(next);
      })();
    });
  }).then(function () {
    var seen = {};
    ALL = ALL.filter(function (x) { if (seen[x.落札番号]) return false; seen[x.落札番号] = 1; return isBag(x.商品名); });
    return call('ecoKnown', [ALL.map(function (x) { return x.落札番号; })]);
  }).then(function (known) {
    var k = {}; (known || []).forEach(function (n) { k[String(n)] = 1; });
    var todo = ALL.filter(function (x) { return !k[x.落札番号]; });
    if (!todo.length) return [];
    /* 2. 商品ごとに写真を読む */
    var i = 0, ready = [];
    return new Promise(function (done) {
      (function next() {
        if (i >= todo.length) return done(ready);
        msg('商品の写真を読んでいます…', (i + 1) + ' / ' + todo.length + ' 件', 20 + (i / todo.length) * 60);
        readDetail(todo[i++]).then(function (it) { ready.push(it); next(); }).catch(function () { next(); });
      })();
    }).then(function (ready) {
      /* 3. 15件ずつ送る */
      var j = 0, added = 0, wait = 0;
      return new Promise(function (done, fail) {
        (function next() {
          if (j >= ready.length) return done();
          msg('リペア管理に送っています…', Math.min(j + 15, ready.length) + ' / ' + ready.length + ' 件', 80 + (j / ready.length) * 20);
          call('ecoStage', [ready.slice(j, j + 15), who]).then(function (r) { added += r.added; wait = r.wait; j += 15; next(); }).catch(fail);
        })();
      });
    });
  }).then(function () { return acceptAll(); }).then(function (r) {
    BUSY = false;
    msg('<span class="ok">リペア管理に送りました</span>' + (r.link ? '<br>' + r.link + '件は、手で登録ずみの商品に写真をつなげました。' : '')
      + (r.left ? '<br>まだ登録されていない ' + r.left + '件は、リペア管理の「登録」の画面に出てきます。' : '') + (r.ng ? '<br><span class="ng">' + r.ng + '件はつなげられませんでした。もう一度押すと続きからやります</span>' : ''),
      '仕入れた人が「登録」を開いて、自分の商品を押すだけで登録できます', 100);
  }).catch(function (e) {
    BUSY = false;
    msg('<span class="ng">送れませんでした：' + esc(e.message) + '</span>', 'エコオクにログインした画面で、もう一度押してください');
  });

  window.__rkEco = { open: function () { box.style.display = 'flex'; } };
})();
