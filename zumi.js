/* 買取店の「済（行った）」をこの端末に覚えておく。どのページで押しても同じ店なら共通
   使い方：<script src="../zumi.js"></script> のあと ZUMI.has(名前) / ZUMI.toggle(名前) / ZUMI.date(名前) */
(function () {
  var K = 'ts.kaitori.zumi.v1', S = {};
  try { S = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { S = {}; }
  function norm(n) {
    return String(n || '').normalize('NFKC').replace(/[\s　・（）()]/g, '')
      .replace(/セカンドストリート/g, 'セカスト').replace(/KOMEHYO|コメ兵/gi, 'コメ兵')
      .replace(/ブランドリバリュー|ブラリバ/g, 'ブラリバ').replace(/おお蔵/g, '').replace(/買取専門店/g, '').toLowerCase();
  }
  function save() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }
  function today() { var d = new Date(); return (d.getMonth() + 1) + '/' + d.getDate(); }
  window.ZUMI = {
    has: function (n) { return !!S[norm(n)]; },
    date: function (n) { return S[norm(n)] || ''; },
    toggle: function (n) { var k = norm(n); if (S[k]) delete S[k]; else S[k] = today(); save(); return !!S[k]; },
    count: function () { return Object.keys(S).length; },
    btn: function (n) {
      var on = this.has(n);
      return '<button type="button" class="zumi' + (on ? ' on' : '') + '" data-zumi="' + String(n).replace(/"/g, '&quot;') + '" aria-pressed="' + on + '">' + (on ? '済 ' + this.date(n) : '済にする') + '</button>';
    }
  };
  var st = document.createElement('style');
  st.textContent = '.zumi{font:inherit;font-size:14px;font-weight:800;min-height:40px;padding:0 14px;border-radius:999px;border:2px dashed #b9a99a;background:transparent;color:#6e5d50;cursor:pointer;white-space:nowrap}' +
    '.zumi.on{border:2px solid #c0392b;background:#c0392b;color:#fff;transform:rotate(-4deg)}' +
    '.is-zumi{opacity:.62}.is-zumi .zumi{opacity:1}';
  (document.head || document.documentElement).appendChild(st);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zumi]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var n = b.getAttribute('data-zumi'), on = ZUMI.toggle(n);
    document.querySelectorAll('[data-zumi]').forEach(function (x) {
      if (x.getAttribute('data-zumi') !== n) return;
      x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.textContent = on ? '済 ' + ZUMI.date(n) : '済にする';
      var c = x.closest('[data-store]'); if (c) c.classList.toggle('is-zumi', on);
    });
    document.dispatchEvent(new CustomEvent('zumi-change'));
  }, true);
})();
