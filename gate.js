/* TOA SOVIE の合言葉ゲート
   ・一度入れた端末は、最後に開いてから3日以内ならそのまま開ける
   ・3日以上あいたら、もう一度入れてもらう
   使い方：<head> の最初に <script src="../gate.js"></script>
   JS から待つとき：window.TSGate(function () { ...開いたあとの処理... }) */
(function () {
  var KEY = 'ts.gate.last', DAYS = 3, HASH = '3ebbf628c51b61217d14a804f80052a7dc480c110cadab01fedad1e57e32105d';
  var waiters = [], ok = false;
  function get() { try { return Number(localStorage.getItem(KEY) || 0); } catch (e) { return 0; } }
  function touch() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
  function fresh() { var t = get(); return t && Date.now() - t < DAYS * 864e5; }
  function done() {
    ok = true; touch();
    var o = document.getElementById('ts-gate'); if (o) o.remove();
    var h = document.getElementById('ts-gate-hide'); if (h) h.remove();
    while (waiters.length) { try { waiters.shift()(); } catch (e) {} }
  }
  window.TSGate = function (cb) { if (ok) cb(); else waiters.push(cb); };
  if (fresh()) { done(); return; }

  var hide = document.createElement('style'); hide.id = 'ts-gate-hide';
  hide.textContent = 'body>*:not(#ts-gate){visibility:hidden!important}';
  (document.head || document.documentElement).appendChild(hide);

  function sha(t) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  function show() {
    if (document.getElementById('ts-gate')) return;
    var d = document.createElement('div'); d.id = 'ts-gate';
    d.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:#1f2a37;display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",Meiryo,sans-serif;visibility:visible');
    d.innerHTML = '<form style="background:#fff;color:#111827;border-radius:18px;padding:22px;width:100%;max-width:360px;box-shadow:0 10px 30px rgba(0,0,0,.3)">'
      + '<div style="font-size:20px;font-weight:900;margin-bottom:6px">TOA SOVIE</div>'
      + '<div style="font-size:15px;color:#5b6472;margin-bottom:14px;line-height:1.6">パスワードを入れてください。<br>一度入れれば、この端末では3日以内に開けばそのまま見られます。</div>'
      + '<input type="password" autocomplete="current-password" aria-label="パスワード" style="width:100%;box-sizing:border-box;min-height:52px;border:2px solid #e3e7ee;border-radius:12px;padding:0 14px;font-size:18px">'
      + '<div class="ng" style="display:none;color:#b91c1c;font-weight:800;margin-top:8px">パスワードがちがいます</div>'
      + '<button type="submit" style="width:100%;min-height:52px;margin-top:12px;border:0;border-radius:12px;background:#1f3b5c;color:#fff;font-size:17px;font-weight:900;cursor:pointer">開く</button></form>';
    document.body.appendChild(d);
    var f = d.querySelector('form'), inp = d.querySelector('input');
    setTimeout(function () { inp.focus(); }, 50);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value.trim().toLowerCase();
      sha(v).then(function (h) {
        if (h === HASH) done();
        else { d.querySelector('.ng').style.display = 'block'; inp.select(); }
      });
    });
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
