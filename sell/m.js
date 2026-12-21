/* おかねの図書館：メルカリの出品画面に、写真・商品名・説明・価格を入れる。出品ボタンは押さない */
(function(){
var HC=(location.hash.match(/fbsell=([A-Za-z0-9]+)/)||[])[1]||'';
/* 「出品した商品」の画面で押したとき：出品中の商品を全部読んで、図書館に知らせる */
if(location.hostname==='jp.mercari.com'&&location.pathname.indexOf('/mypage/listings')===0&&location.pathname.indexOf('bulk')<0){sync();return}
function sync(){
  var old=document.getElementById('fb-sync');if(old)old.remove();
  var B=document.createElement('div');B.id='fb-sync';
  B.innerHTML='<div style="position:fixed;left:10px;right:10px;top:10px;z-index:2147483647;max-width:420px;margin:auto;background:#FFFDF4;border:3px solid #2A72C4;border-radius:20px;padding:14px 16px;font-family:sans-serif;color:#4A3622;box-shadow:0 8px 24px rgba(0,0,0,.3);font-weight:700;font-size:15px;line-height:1.6"><b style="font-size:17px">📦 出品中の商品を読み込み中</b><p style="margin:6px 0 0" id="fb-sy-p">出品した商品の一覧を集めています…</p><p style="margin:6px 0 0;font-size:12px;color:#9A876A">この画面のまま、少し待ってください</p></div>';
  document.body.appendChild(B);var P=B.querySelector('#fb-sy-p');
  function wait(ms){return new Promise(function(ok){setTimeout(ok,ms)})}
  function links(){var m={};[].forEach.call(document.querySelectorAll('a[href*="/item/"]'),function(a){var h=(a.getAttribute('href')||'').split('?')[0],id=(h.match(/\/item\/(m[0-9A-Za-z]+)/)||[])[1];if(!id||m[id])return;var t=a.innerText||'';m[id]={id:id,t:t,n:t.split('\n')[0].trim().slice(0,40)}});return Object.keys(m).map(function(k){return m[k]})}
  (async function(){
    /* 下まで読み込む */
    var n=-1,same=0;for(var i=0;i<60&&same<3;i++){window.scrollTo(0,document.body.scrollHeight);var mb=[].filter.call(document.querySelectorAll('button'),function(b){return b.textContent.trim()==='もっと見る'&&b.offsetParent&&!b.closest('[id*=assist],[class*=assist],[id*=fa-],[class*=fa-]')})[0];if(mb)mb.click();await wait(900);var c=links().length;if(c===n)same++;else{same=0;n=c}P.textContent='出品した商品 '+c+'件 を集めています…'}
    window.scrollTo(0,0);
    var all=links(),live=all.filter(function(x){return !/公開停止中|売り切れ|取引中|SOLD/.test(x.t)});
    var out=[],done=0,F=[0,1,2].map(function(){var f=document.createElement('iframe');f.style.cssText='position:fixed;left:-3000px;top:0;width:420px;height:900px;border:0';document.body.appendChild(f);return f});
    async function read(f,x){f.src='/item/'+x.id;var txt='';for(var j=0;j<24;j++){await wait(400);try{var d=f.contentDocument,de=d&&d.querySelector('[data-testid=description],pre');if(de&&de.textContent.length>5){txt=de.textContent;break}}catch(e){break}}
      var m=txt.match(/#([A-Za-z]{1,4}[0-9]{1,6}[A-Za-z0-9]*)/);if(m)out.push([m[1].toUpperCase(),x.id,x.n]);done++;P.textContent='商品の中身を確認中… '+done+' / '+live.length}
    var q=live.slice();await Promise.all(F.map(async function(f){while(q.length){await read(f,q.shift())}}));
    F.forEach(function(f){f.remove()});
    P.textContent='出品中 '+live.length+'件のうち、図書館の商品 '+out.length+'件。図書館に戻ります…';await wait(1200);
    location.href='https://finbook888moneyplan.webflow.io/finbook-standard-member#mmsync='+encodeURIComponent(JSON.stringify({n:live.length,s:out}));
  })().catch(function(){P.textContent='読み込めませんでした。もう一度ボタンを押してください'});
}
if(location.hostname!=='jp.mercari.com'||location.pathname.indexOf('/sell/create')!==0){location.href='https://jp.mercari.com/sell/create/'+(HC?'#fbsell='+HC:'');return}
var old=document.getElementById('fb-sell');if(old)old.remove();
var B=document.createElement('div');B.id='fb-sell';
B.innerHTML='<style>#fb-sell{position:fixed;left:10px;right:10px;top:10px;z-index:2147483647;max-width:420px;margin:auto;background:#FFFDF4;border:3px solid #2F8A36;border-radius:20px;padding:14px;font-family:sans-serif;color:#4A3622;box-shadow:0 8px 30px rgba(0,0,0,.35);box-sizing:border-box}#fb-sell b{font-size:17px}#fb-sell div{display:flex;gap:8px;margin-top:10px}#fb-sell input{flex:1;min-width:0;height:48px;box-sizing:border-box;border:2px solid #D9CDAF;border-radius:12px;padding:0 12px;font-size:18px;background:#fff;color:#222}#fb-sell button{height:48px;border:0;border-radius:24px;padding:0 18px;font-size:16px;font-weight:700;background:#2F8A36;color:#fff}#fb-sell .x{position:absolute;right:4px;top:4px;width:44px;height:44px;padding:0;background:none;color:#4A3622;font-size:22px}#fb-sell p{margin:8px 0 0;font-size:14px;line-height:1.5}</style><button class="x" aria-label="閉じる">×</button><b>図書館から入れる</b><div><input placeholder="管理番号（例 TE161）" autocapitalize="characters" autocomplete="off"><button class="g">入れる</button></div><p></p>';
document.body.appendChild(B);
var I=B.querySelector('input'),G=B.querySelector('.g'),P=B.querySelector('p');
B.querySelector('.x').onclick=function(){B.remove()};
function set(el,v){if(!el)return false;var p=el.tagName==='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(el,v);['input','change','blur'].forEach(function(n){el.dispatchEvent(new Event(n,{bubbles:true}))});return true}
function q(s){return document.querySelector(s)}
function sc(){return new Promise(function(ok,ng){if(window.NSB_GET)return ok();var s=document.createElement('script');s.src='https://finbook888moneyplan.webflow.io/push/sell/lib.js?'+Date.now();s.onload=ok;s.onerror=ng;document.head.appendChild(s)})}
function text(x){set(q('input[name=name]'),x.t.slice(0,40));set(q('textarea[name=description]'),x.d);set(q('input[name=price]'),String(x.p))}
async function go(){
  G.disabled=true;
  try{
    var v=I.value.trim();
    if(!v){try{v=(await navigator.clipboard.readText()).trim()}catch(e){}}
    await sc();
    var k=v.toUpperCase().replace(/[\s#]/g,'');
    P.textContent='商品リストを探しています…';
    var L=await window.NSB_LIST(),it=L.filter(function(z){return z.c.toUpperCase()===k||('N'+z.c.toUpperCase())===k})[0];
    if(!it){P.textContent='その番号はスプレッドシートにありません。図書館でもう一度コピーしてください';G.disabled=false;return}
    k=it.c;var x=await window.NSB_GET(it);
    I.value=k;P.textContent='写真を読み込んでいます…';
    /* メルカリは前の入力を覚えているので、残っている写真を先に消す（混ざるのを防ぐ） */
    var rest=function(){return document.querySelectorAll('[data-testid=photo-delete] button')};
    if(rest().length&&!go.ok&&!HC){go.ok=1;P.textContent='前に入れた写真が'+rest().length+'枚残っています。もう一度「入れる」を押すと、消してから入れ直します';G.disabled=false;return}
    for(var z=0;z<20&&rest().length;z++){rest()[0].click();await new Promise(function(r){setTimeout(r,400)})}
    var lab=[].filter.call(document.querySelectorAll('input[type=checkbox]'),function(c){var p=c;for(var i=0;i<6&&p;i++){p=p.parentElement;if(p&&/商品名と説明文を自動入力/.test(p.textContent)&&p.textContent.length<80)return true}return false})[0];
    if(lab&&lab.checked)lab.click();
    var fs=await window.NSB_FILES(k,x),dt=new DataTransfer();fs.forEach(function(f){dt.items.add(f)});
    var fi=q('input[type=file]');fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));
    text(x);watchDone(k,(x.t||'').slice(0,40));
    P.textContent='写真'+fs.length+'枚と文章を入れました。写真が全部出たら「次へ」を押し、カテゴリーを選んでください';
    G.style.display='none';I.style.display='none';
    /* メルカリのAIが文章を書き換えるので、写真とカテゴリーの小窓が閉じたら図書館の文章に1回だけ戻す */
    var t0=Date.now(),gone=0,iv=setInterval(function(){
      if(Date.now()-t0>3e5)return clearInterval(iv);
      var open=[].some.call(document.querySelectorAll('[role=dialog]'),function(d){var r=d.getBoundingClientRect();return r.width>50&&r.height>50&&getComputedStyle(d).visibility!=='hidden'&&d.innerText.trim().length>3});
      gone=open?0:gone+1;
      if(gone>=3){clearInterval(iv);text(x);if(document.body.contains(B))P.textContent='図書館の商品名・説明文・価格が入っています。状態と配送方法（'+(x.s||'商品説明の最後に書いてあるもの')+'）を選び、内容を見てから自分で出品してください'}
    },500);
  }catch(e){P.textContent='うまく入りませんでした。もう一度押してください';G.disabled=false}
}
/* 出品が終わったら、その商品のメルカリのページを図書館の「出品中」に紐付ける（出品していない商品は入らない） */
function watchDone(code,name){
  if(watchDone.on)return;watchDone.on=1;var t0=Date.now();
  var iv=setInterval(function(){
    if(Date.now()-t0>36e5)return clearInterval(iv);
    var id=(location.pathname.match(/\/item\/(m[0-9A-Za-z]+)/)||[])[1];
    if(!id&&/出品が完了|出品しました/.test(document.body.innerText||'')){var a=[].filter.call(document.querySelectorAll('a[href*="/item/m"]'),function(x){return x.offsetParent})[0];if(a)id=((a.getAttribute('href')||'').match(/\/item\/(m[0-9A-Za-z]+)/)||[])[1]}
    if(!id||location.pathname.indexOf('/sell/create')===0&&!/出品が完了|出品しました/.test(document.body.innerText||''))return;
    clearInterval(iv);
    var W=document.createElement('div');W.innerHTML='<div style="position:fixed;left:10px;right:10px;top:10px;z-index:2147483647;max-width:420px;margin:auto;background:#FFFDF4;border:3px solid #2F8A36;border-radius:20px;padding:14px 16px;font-family:sans-serif;color:#4A3622;box-shadow:0 8px 24px rgba(0,0,0,.3);font-weight:700;font-size:15px;line-height:1.6"><b style="font-size:17px">✅ 出品できました</b><p style="margin:6px 0 0">図書館の「出品中の商品」に記録して戻ります…</p></div>';document.body.appendChild(W);
    setTimeout(function(){location.href='https://finbook888moneyplan.webflow.io/finbook-standard-member#mmadd='+encodeURIComponent(JSON.stringify([code,id,name||'']))},1500);
  },1000);
}
G.onclick=go;
if(HC){I.value=HC;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(go,300)}
I.onkeydown=function(e){if(e.key==='Enter')go()};
})();
