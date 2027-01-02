/*! O_takara.js  おかねの図書館：会員ホームの「毎朝の宝箱」
    ・12/28から全員に表示。前の「連続ログイン特典」の画面（smSheet）は開いたらこの宝箱に切りかえる
    ・その日はじめてホームを開いたら、ホームの上に全画面で宝箱が開く（1日1回）
    ・左下の「🎁 宝箱・図鑑」ボタン → 今日の宝箱／キャラ図鑑／カレンダー／名言帳をすぐ開ける
    ・「会員ホームへ」で閉じる。記録は端末（tkb_live1）と会員データ（Member JSON の tkb）の両方に残る */
(function(){
if(window.__tk)return;window.__tk=1;
/* 12/28 公開：会員ページならどのアドレスでも出す（会員ホームの印 #fbapp か smSheet がある時だけ） */if(!document.getElementById('fbapp')&&!document.getElementById('smSheet')&&!/\.webflow\.io$/.test(location.hostname))return;
/* 12/28 全員に出す（ログイン特典の画面＝この宝箱に置きかえ） */
var SRC=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/takara/app.html','https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/takara/app.html'];
var BASE='https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/takara/';
function LD(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var css='#tkOv{position:fixed;inset:0;z-index:2147483200;background:#fbefd9;display:none}#tkOv.on{display:block}'+
'#tkOv iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fbefd9}'+
'#tkLd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#6B1F2C;font:900 15px "M PLUS Rounded 1c",sans-serif}'+
'#tkLd img{width:96px;animation:tkb 1s ease-in-out infinite alternate}@keyframes tkb{to{transform:translateY(-8px)}}'+
'#tkBtn{position:fixed;left:max(10px,calc(50% - 200px));bottom:96px;z-index:60;border:3px solid #fff;border-radius:999px;background:linear-gradient(#ffd86a,#e9a823);box-shadow:0 4px 12px rgba(107,31,44,.35);font:900 13px "M PLUS Rounded 1c",sans-serif;color:#5a1622;cursor:pointer;display:flex;align-items:center;gap:5px;padding:6px 12px 6px 8px;line-height:1}'+
'#tkBtn b{font-size:22px}#tkBtn small{display:block;font-size:10px;font-weight:800;color:#7a3a10;margin-top:2px}'+
'#tkBtn i{position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:#e8384a;border:2px solid #fff;display:none}#tkBtn.new i{display:block}'+
'#tkMn{position:fixed;inset:0;z-index:2147483100;background:rgba(40,14,20,.45);display:none;align-items:flex-end;justify-content:center}#tkMn.on{display:flex}'+
'#tkMn .p{width:100%;max-width:480px;background:#fff8ea;border-radius:22px 22px 0 0;padding:16px 16px 26px;font-family:"M PLUS Rounded 1c",sans-serif}'+
'#tkMn h4{margin:2px 0 12px;text-align:center;font-size:16px;font-weight:900;color:#5a1622}'+
'#tkMn .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'#tkMn button{border:0;border-radius:16px;padding:14px 8px;background:#fff;box-shadow:0 3px 0 #ead3a8;font:900 15px "M PLUS Rounded 1c",sans-serif;color:#3a1f16;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}'+
'#tkMn button b{font-size:28px}#tkMn button small{font-size:11px;font-weight:800;color:#8a6a50}#tkMn .x{margin-top:12px;width:100%;flex-direction:row;justify-content:center;background:transparent;box-shadow:none;color:#8a6a50;font-size:13px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var ov=document.createElement('div');ov.id='tkOv';
ov.innerHTML='<div id="tkLd"><img src="'+BASE+'img/owl_c.png" alt=""><span>宝箱をとどけています…</span></div>';
document.body.appendChild(ov);
var btn=document.createElement('button');btn.id='tkBtn';btn.setAttribute('aria-label','毎朝の宝箱');btn.innerHTML='<b>🎁</b><span>宝箱・図鑑<small id="tkCnt"></small></span><i></i>';document.body.appendChild(btn);
var mn=document.createElement('div');mn.id='tkMn';
mn.innerHTML='<div class="p"><h4>毎朝の宝箱</h4><div class="g"><button data-go="box"><b>🎁</b>今日の宝箱<small id="tkMs1"></small></button><button data-go="zukan"><b>📖</b>キャラ図鑑<small id="tkMs2"></small></button><button data-go="cal"><b>📅</b>カレンダー<small>スタンプと運勢</small></button><button data-go="q"><b>📜</b>名言帳<small>集めたことば</small></button></div><button class="x" data-go="">閉じる</button></div>';
document.body.appendChild(mn);
function cnt(){try{var S=JSON.parse(localStorage.getItem('tkb_live1')||'null');var n=S&&S.got?Object.keys(S.got).length:0;var t=localStorage.getItem('tk_total')||'';return n+(t?'/'+t:'')+'体'}catch(e){return ''}}
function upd(){var c=cnt();document.getElementById('tkCnt').textContent='図鑑 '+c;document.getElementById('tkMs2').textContent='集めたキャラ '+c;document.getElementById('tkMs1').textContent=shownToday()?'もう一度見る':'まだ開けてない！'}
mn.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target===mn){mn.classList.remove('on');return}if(!b)return;mn.classList.remove('on');var g=b.getAttribute('data-go');if(g)open(g)});
function shownToday(){try{return localStorage.getItem('tk_shown')===LD()}catch(e){return false}}
function mark(){try{localStorage.setItem('tk_shown',LD())}catch(e){}btn.classList.remove('new')}
if(!shownToday())btn.classList.add('new');setTimeout(upd,0);
/* 宝箱の記録をサーバーにも保存する（会員データ Member JSON の tkb に入れる。ほかの項目には触らない）
   機種変更・Safariのデータ削除・アプリとSafariの行き来でも、集めたキャラ・スタンプ・連続日数が消えないように。
   端末とサーバーの両方に記録があるときは足し合わせる（どちらの記録も消さない） */
var SY=(function(){
 var K='tkb_live1',id=null,sent='',busy=false;
 function MS(){return window.$memberstackDom}
 function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
 function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
 function P(v){try{var o=JSON.parse(v);return o&&typeof o=='object'&&!Array.isArray(o)?o:null}catch(e){return null}}
 function mx(a,b){return (a||'')>(b||'')?a:b}
 function merge(a,b){if(!a)return b;if(!b)return a;var o=Object.assign({},a,b);
  ['log','lim','qs'].forEach(function(k){o[k]=Object.assign({},a[k]||{},b[k]||{})});
  var gt=Object.assign({},a.got||{});Object.keys(b.got||{}).forEach(function(k){gt[k]=Math.max(gt[k]||0,b.got[k]||0)});o.got=gt;
  if((a.last||'')>(b.last||'')){o.last=a.last;o.streak=a.streak}else if(a.last===b.last){o.streak=Math.max(a.streak||0,b.streak||0)}
  o.today=mx(a.today,b.today);o.prof=b.prof||a.prof||null;o.coins=Math.max(a.coins||0,b.coins||0);return o}
 function push(){if(!id||busy)return;var L=g(K);if(!L)return;var d=g('tk_shown')||'',key=L+'|'+d;if(key===sent)return;busy=true;
  MS().getMemberJSON().then(function(r){var j=(r&&r.data)||{},R=j.tkb||{},M=merge(P(R.s),P(L));j.tkb={s:JSON.stringify(M),d:mx(R.d,d),at:Date.now()};return MS().updateMemberJSON({json:j})})
  .then(function(){sent=key}).catch(function(){}).then(function(){busy=false})}
 var ready=new Promise(function(res){var t=0;(function w(){var m=MS();if(!m||!m.getMemberJSON||!m.getCurrentMember){if(++t<40)return setTimeout(w,150);return res()}
  m.getCurrentMember().then(function(r){id=r&&r.data&&r.data.id;if(!id)return;
   var ow=g('tkb_owner');if(ow&&ow!==id){/* 同じ端末で別の会員が入った：前の人の記録は混ぜずに退避 */var o=g(K);if(o)s('tkb_bak_'+ow,o);try{localStorage.removeItem(K);localStorage.removeItem('tk_shown')}catch(e){}}
   s('tkb_owner',id);
   return m.getMemberJSON().then(function(r2){var R=((r2&&r2.data)||{}).tkb;if(!R||!R.s)return;
    if(ov.classList.contains('on'))return;/* 宝箱を開いている最中は書きかえない（次に開いたとき合わせる） */
    var M=merge(P(R.s),P(g(K)));if(M){var v=JSON.stringify(M);if(v!==g(K))s(K,v)}
    if(R.d&&R.d>(g('tk_shown')||''))s('tk_shown',R.d)})})
  .catch(function(){}).then(function(){res();try{upd();if(shownToday())btn.classList.remove('new')}catch(e){}push();setInterval(push,20000);document.addEventListener('visibilitychange',function(){if(document.hidden)push()})})})()});
 return {ready:ready,push:push}})();
var HTML=null;
function getHTML(i){i=i||0;if(HTML)return Promise.resolve(HTML);if(i>=SRC.length)return Promise.reject();
 return fetch(SRC[i]+(i==0?'?t='+Date.now():''),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){HTML=t;return t}).catch(function(){return getHTML(i+1)})}
function name(){return new Promise(function(res){try{if(!window.$memberstackDom)return res('');$memberstackDom.getCurrentMember().then(function(m){var d=m&&m.data;var f=d&&d.customFields||{};res((f['first-name']||f['mile-name']||'').slice(0,10))}).catch(function(){res('')})}catch(e){res('')}})}
function esc(s){return String(s).replace(/[\\"<>]/g,'')}
function open(go){
 if(ov.classList.contains('on'))return;ov.classList.add('on');document.documentElement.style.overflow='hidden';if(!go||go=='box')mark();
 Promise.all([getHTML(),name(),Promise.race([SY.ready,new Promise(function(r){setTimeout(r,6000)})])]).then(function(a){
  var h=a[0].replace('__TK_BASE__',BASE).replace('<head>','<head><script>window.__TKN="'+esc(a[1])+'";window.__TKGO="'+(go&&go!='box'?go:'')+'";<\/script>');
  var f=document.createElement('iframe');f.setAttribute('allow','autoplay; fullscreen');f.srcdoc=h;f.onload=function(){setTimeout(function(){f.classList.add('ld')},60)};setTimeout(function(){f.classList.add('ld')},4000);ov.appendChild(f);
 }).catch(function(){ov.querySelector('#tkLd span').textContent='読みこめませんでした。あとで🎁からもう一度開いてください';setTimeout(close,2500)});
}
function close(){ov.classList.remove('on');upd();setTimeout(SY.push,400);document.documentElement.style.overflow='';var f=ov.querySelector('iframe');if(f)setTimeout(function(){if(!ov.classList.contains('on')&&f.parentNode)f.parentNode.removeChild(f)},300)}
addEventListener('message',function(e){if(e.data==='takara-close')close()});
btn.addEventListener('click',function(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}upd();mn.classList.add('on')});
window.fbTakara={open:open,close:close};
SY.ready.then(function(){if(!shownToday()||/[?&]takara=1/.test(location.search))setTimeout(open,300)});/* ?takara=1 を付けて開くと、今日開けたあとでも宝箱を出す（確認用） */
/* 前の「連続ログイン特典」の画面が開いたら、閉じて宝箱を出す（今日まだ開けていなければ宝箱、開けたあとはメニュー） */
(function(){function hook(){var sm=document.getElementById('smSheet');if(!sm||sm.__tk)return !!sm;sm.__tk=1;var fix=function(){if(!sm.classList.contains('on'))return;sm.classList.remove('on');if(ov.classList.contains('on'))return;if(!shownToday())open();else{upd();mn.classList.add('on')}};new MutationObserver(fix).observe(sm,{attributes:true,attributeFilter:['class']});fix();return true}var n=0;(function w(){if(hook())return;if(++n<40)setTimeout(w,250)})()})();

/* 1/2 会員ホームの見やすさ
   ・宝箱は、中身の準備ができてからふわっと出す（読み込み途中の小さい画面がポンと出ないように）
   ・まん中の舞台は、画面の大きさに合わせる前の大きさが一瞬見えないようにする
   ・「売れた!」の流れる文字は、1件ずつ入れかえて表示（流れる文字は読みにくく、動きを減らす設定だと右で止まって切れていた） */
(function(){try{
 var hs=document.createElement('style');hs.textContent='#tkOv.on{animation:tkFi .25s ease-out}@keyframes tkFi{from{opacity:0}}#tkOv iframe{opacity:0;transition:opacity .3s ease-out}#tkOv iframe.ld{opacity:1}'+
 '#mileMvMini,#mileMvBox,#mvpOv{display:none!important}'+/* 1/2 マイルの説明ムービー（ボタン・自動で出るポップアップ）は出さない。マイルは口コミで知ってもらう */
 'html:not(.tkfit) #fhStage .bx:not([style*="--s"]){visibility:hidden}'+
 '.tick.tk1{border-radius:18px}.tick .win.tk1{white-space:normal}.tick .win.tk1 .tr{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding-left:0;animation:none!important;transform:none;white-space:normal;line-height:1.4;font-size:12.5px;transition:opacity .3s,transform .3s}.tick .win.tk1 .tr.out{opacity:0;transform:translateY(5px)}';
 document.head.appendChild(hs);setTimeout(function(){document.documentElement.classList.add('tkfit')},2500);
 var n=0;(function w(){var tk=document.querySelector('.tick'),win=tk&&tk.querySelector('.win'),tr=win&&win.querySelector('.tr');if(!tr){if(++n<60)setTimeout(w,250);return}
  var items=[],k=0,last='';
  function load(){items=tr.innerHTML.split('／').map(function(x){return x.replace(/^[\s　]+|[\s　]+$/g,'')}).filter(function(x){return x.replace(/<[^>]*>/g,'').trim()})}
  function show(){if(!items.length)return;tr.innerHTML=items[k%items.length];last=tr.innerHTML}
  load();if(!items.length)return;tk.classList.add('tk1');win.classList.add('tk1');show();
  new MutationObserver(function(){if(tr.innerHTML===last)return;load();k=0;show()}).observe(tr,{childList:true,characterData:true,subtree:true});
  if(items.length>1)setInterval(function(){if(document.hidden)return;tr.classList.add('out');setTimeout(function(){k++;show();tr.classList.remove('out')},320)},4200)})();
}catch(e){}})();

/* 1/2 ポイ活の「みんなが選んでるランキング」に MNP（携帯の乗り換え）を2位で入れる。
   押すと説明の画面 → 「LINEで聞いてみる」で送る文章をコピーして館長のLINEを開く（LINEの友だち追加リンクは文章を入れておけないため、コピーして貼ってもらう） */
(function(){try{
 var LINE='https://line.me/ti/p/MHh3UJ77-2',MSG='おかねの図書館から来ました。MNPに興味があります';
 var cs=document.createElement('style');cs.textContent='#mnpS{position:fixed;inset:0;z-index:2147483150;background:rgba(40,14,20,.5);display:none;align-items:flex-end;justify-content:center}#mnpS.on{display:flex}'+
 '#mnpS .p{width:100%;max-width:480px;max-height:88vh;overflow:auto;background:#fff8ea;border-radius:22px 22px 0 0;padding:18px 18px 26px;font-family:"M PLUS Rounded 1c",sans-serif;color:#3a1f16;box-sizing:border-box}'+
 '#mnpS h4{margin:0 0 4px;font-size:18px;font-weight:900;text-align:center}#mnpS .am{text-align:center;font-size:26px;font-weight:900;color:#E0402C;margin:2px 0 10px}#mnpS .am small{display:block;font-size:12px;color:#8A6A2E}'+
 '#mnpS .bx{background:#fff;border-radius:14px;padding:11px 13px;margin:0 0 10px;box-shadow:0 2px 0 #ead3a8;font-size:13.5px;font-weight:700;line-height:1.65}#mnpS .bx b{display:block;font-size:14px;font-weight:900;color:#6B1F2C;margin-bottom:2px}'+
 '#mnpS ol{margin:0;padding-left:1.3em}#mnpS .msg{display:flex;gap:8px;align-items:center;background:#F1F8EC;border:2px dashed #4FC36A;border-radius:12px;padding:8px 10px;font-size:13px;font-weight:800;margin-top:6px}#mnpS .msg span{flex:1}#mnpS .msg button{border:0;border-radius:10px;background:#4FC36A;color:#fff;font-weight:900;font-size:12px;font-family:inherit;padding:7px 10px;cursor:pointer}'+
 '#mnpS .go{display:block;width:100%;border:0;border-radius:999px;padding:14px;margin-top:6px;background:#06C755;color:#fff;font:900 16px "M PLUS Rounded 1c",sans-serif;box-shadow:0 4px 0 #04883a;cursor:pointer}#mnpS .x{display:block;margin:12px auto 0;border:0;background:none;color:#8a6a50;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer}'+
 '#mnpS .tst{text-align:center;font-size:12.5px;font-weight:800;color:#1B7A34;min-height:18px;margin-top:6px}';
 document.head.appendChild(cs);
 var sh=document.createElement('div');sh.id='mnpS';
 sh.innerHTML='<div class="p"><h4>📱 MNP（スマホの乗り換え）</h4><div class="am">1人 4万〜12万円<small>東京で手続きする場合は、交通費・宿泊代も出ます</small></div>'+
 '<div class="bx"><b>どんなこと？</b>今使っているスマホの回線を、別の会社に乗り換えるだけ。新しく回線を作ってから乗り換える形でもOKです。</div>'+
 '<div class="bx"><b>はじめ方</b><ol><li>下のボタンで、館長のLINEを友だち追加</li><li>この文章を送る<div class="msg"><span>'+MSG+'</span><button type="button" data-mnpcp>コピー</button></div></li><li>館長が説明用のトークルームを作ります</li><li>説明を聞いてから、やるか決めればOK</li></ol></div>'+
 '<button type="button" class="go" data-mnpgo>LINEで聞いてみる</button><div class="tst"></div><button type="button" class="x" data-mnpx>とじる</button></div>';
 document.body.appendChild(sh);
 function cp(){var ok=false;try{if(navigator.clipboard){navigator.clipboard.writeText(MSG);ok=true}}catch(e){}if(!ok){try{var t=document.createElement('textarea');t.value=MSG;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}catch(e){}}sh.querySelector('.tst').textContent='文章をコピーしました。友だち追加のあと、トークに貼って送ってください'}
 sh.addEventListener('click',function(e){if(e.target===sh||e.target.closest('[data-mnpx]')){sh.classList.remove('on');return}if(e.target.closest('[data-mnpcp]')){cp();return}
  if(e.target.closest('[data-mnpgo]')){cp();try{window.fbEv&&fbEv('h_mnp_line')}catch(x){}setTimeout(function(){try{window.open(LINE,'_blank')||(location.href=LINE)}catch(x){location.href=LINE}},350)}});
 function put(){var rk=document.querySelector('#fhPoi .rk');if(!rk||rk.querySelector('[data-mnp]'))return;var rows=rk.querySelectorAll('.rr');
  var d=document.createElement('div');d.className='rr';d.setAttribute('data-mnp','1');d.innerHTML='<i>🥈</i><span>MNP：スマホを乗り換えるだけ<small>1人 4万〜12万円　🚄 東京は交通費・宿泊代あり</small></span><button type="button" class="g2" data-mnpopen>話を聞く ›</button>';
  if(rows[0])rows[0].parentNode.insertBefore(d,rows[0]);else rk.appendChild(d);
  /* 1/2 1位と3位を入れかえ：1位＝モニター（Zoomでまとめて申し込む）、3位＝届いた商品を送り返すだけ */
  try{var r1=rk.querySelector('.r1'),b1=r1&&r1.querySelector('[data-fhgo]'),bm=rk.querySelector('.rr [data-fhgo="pmon"]');
   if(r1&&b1&&bm&&b1.getAttribute('data-fhgo')!=='pmon'){var row=bm.closest('.rr'),sp=row.querySelector('span'),sm=sp.querySelector('small');
    var t2=sp.firstChild?sp.firstChild.textContent:'',p2=(sm?sm.textContent:'').split('　').filter(Boolean),a2=p2.shift()||'';
    var h5=r1.querySelector('h5'),am=r1.querySelector('.am'),tg=r1.querySelector('.tg'),id1=b1.getAttribute('data-fhgo');
    var t1=h5?h5.textContent:'',a1=am?am.textContent:'',p1=tg?[].map.call(tg.querySelectorAll('span'),function(x){return x.textContent.replace('時給にすると','時給').replace('人が選んだ','人')}):[];
    var E=function(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    if(h5)h5.textContent=t2;if(am)am.textContent=a2;if(tg)tg.innerHTML=p2.map(function(x){return /^⚡/.test(x)?'<span class="hw">'+E(x.replace('時給','時給にすると'))+'</span>':/^🔥/.test(x)?'<span class="pp">'+E(x.replace(/人$/,'人が選んだ'))+'</span>':''}).join('');
    b1.setAttribute('data-fhgo','pmon');sp.innerHTML=E(t1)+'<small>'+E([a1].concat(p1).join('　'))+'</small>';bm.setAttribute('data-fhgo',id1);bm.textContent='これをやる ›'}}catch(e){}
  var MD=['🥈','🥉','4位','5位','6位','7位'];rk.querySelectorAll('.rr').forEach(function(r,i){var ic=r.querySelector('i');if(ic){ic.textContent=MD[i]||((i+2)+'位');ic.className=i>1?'n':''}})}
 document.addEventListener('click',function(e){if(e.target.closest('[data-mnpopen]')){try{window.fbEv&&fbEv('h_mnp_open')}catch(x){}try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}sh.querySelector('.tst').textContent='';sh.classList.add('on')}});
 new MutationObserver(function(){put()}).observe(document.body,{childList:true,subtree:true});put();
}catch(e){}})();

/* 1/2 ①「まずはこれ1つ」：まだ1つもお金を受け取っていない人に、入ってから3日間だけ、ホームで1日1回おすすめを1つ出す
   ・押した人 → 次の日「受け取れた？」（受け取れた→お祝いと次の1つ／まだ→館長LINE）
   ・押さなかった人 → 次の日は別の1つ
   ②メニューに「プランの確認・解約」：解約の手続きの前に「これまで受け取った額」と「まだ受け取れる額」を見せる（止めはしない） */
(function(){try{
 var LN='https://lin.ee/vTbbZPM',IT=null,PL=null,JOIN=null;
 function EV(k){try{var u='https://minna-no-machi-api.toasovie-unei888.workers.dev/ev?k='+k;if(navigator.sendBeacon)navigator.sendBeacon(u);else fetch(u,{method:'POST',mode:'no-cors',keepalive:true})}catch(e){}}window.fbEv=EV;
 function LDs(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
 function g(k){try{return localStorage.getItem(k)}catch(e){return null}}function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
 function J(k,d){try{return JSON.parse(g(k)||'null')||d}catch(e){return d}}
 function yen(n){return Math.round(n).toLocaleString('ja-JP')}
 function E(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function loadIT(){if(IT)return Promise.resolve(IT);return fetch('/push/hub/hub.js').then(function(r){return r.text()}).then(function(t){var m=t.match(/var IT=(\[\[[\s\S]*?\]\]);/);IT=m?JSON.parse(m[1]):[];IT.push(['pmon','モニターを、Zoomでまとめて申し込む','合計 25,000〜150,000円',25000,3,1]);return IT}).catch(function(){IT=[];return IT})}
 function plan(){return new Promise(function(res){var ms=window.$memberstackDom;if(!ms||!ms.getCurrentMember)return res(null);ms.getCurrentMember().then(function(r){var d=r&&r.data;if(!d)return res(null);
  var pc=d.planConnections||[];PL=pc.some(function(p){var py=p.payment||{};return p.active!==false&&(+py.amount||0)>=2999})?'all':'free';JOIN=d.createdAt||d.created_at||null;res(d)}).catch(function(){res(null)})})}
 function st(id){var D=J('pk3-done',{});var v=D[id];if(!v)return 0;if(v===1)return 1;return v.s||0}
 function sums(){var tot=0,got=0;(IT||[]).forEach(function(x){if(PL!=='all'&&x[5]!==1)return;var v=st(x[0]);if(v>=3)got+=x[3];else tot+=x[3]});return{got:got,left:tot}}
 function byId(id){for(var i=0;i<(IT||[]).length;i++)if(IT[i][0]===id)return IT[i]}
 var cs=document.createElement('style');cs.textContent='#f1c{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 150px);transform:translate(-50%,20px);opacity:0;width:min(440px,calc(100% - 24px));z-index:2147483000;background:#fff8ea;border:3px solid #FFC94D;border-radius:20px;box-shadow:0 10px 30px rgba(60,30,10,.3);padding:14px 14px 12px;font-family:"M PLUS Rounded 1c",sans-serif;color:#3a1f16;transition:opacity .3s,transform .3s;box-sizing:border-box}#f1c.on{opacity:1;transform:translate(-50%,0)}'+
 '#f1c small{display:block;font-size:11.5px;font-weight:900;color:#C2410C}#f1c b{display:block;font-size:16px;font-weight:900;margin:2px 0}#f1c .am{font-size:20px;font-weight:900;color:#E0402C}#f1c p{margin:4px 0 0;font-size:12.5px;font-weight:700;line-height:1.55}'+
 '#f1c .bt{display:flex;gap:8px;margin-top:10px}#f1c .bt button{flex:1;border:0;border-radius:999px;padding:11px 6px;font-weight:900;font-size:14px;font-family:inherit;cursor:pointer;background:linear-gradient(#FF8A5C,#E0402C);color:#fff;box-shadow:0 3px 0 #A3281A}#f1c .bt button.s{background:#fff;color:#8a6a50;box-shadow:0 2px 0 #ead3a8}'+
 '#f1c .x{position:absolute;top:6px;right:8px;border:0;background:none;font-size:18px;color:#a08060;cursor:pointer}'+
 '#fbQt{position:fixed;inset:0;z-index:2147483100;background:rgba(40,14,20,.5);display:none;align-items:flex-end;justify-content:center}#fbQt.on{display:flex}#fbQt .p{width:100%;max-width:480px;background:#fff8ea;border-radius:22px 22px 0 0;padding:18px 18px 26px;font-family:"M PLUS Rounded 1c",sans-serif;color:#3a1f16;box-sizing:border-box}'+
 '#fbQt h4{margin:0 0 10px;text-align:center;font-size:17px;font-weight:900}#fbQt .n{display:flex;gap:8px;margin-bottom:10px}#fbQt .n div{flex:1;background:#fff;border-radius:14px;padding:10px;text-align:center;box-shadow:0 2px 0 #ead3a8}#fbQt .n small{display:block;font-size:11.5px;font-weight:800;color:#8A6A2E}#fbQt .n b{display:block;font-size:22px;font-weight:900;color:#E0402C}#fbQt .n div+div b{color:#1B7A34}'+
 '#fbQt p{font-size:12.5px;font-weight:700;line-height:1.65;margin:0 0 10px}#fbQt button{display:block;width:100%;border:0;border-radius:999px;padding:13px;margin-top:8px;font-weight:900;font-size:15px;font-family:inherit;cursor:pointer}#fbQt .k{background:linear-gradient(#4FC36A,#2F8A36);color:#fff;box-shadow:0 4px 0 #1B5E22}#fbQt .c{background:#fff;color:#8a6a50;box-shadow:0 2px 0 #ead3a8;font-size:13px}';
 document.head.appendChild(cs);
 /* ---- ① まずはこれ1つ ---- */
 var SEQ=['p3','p1','pmon','p2'];
 function openItem(id){try{if(typeof window.showScr==='function')window.showScr('poi')}catch(e){}
  setTimeout(function(){var b=document.querySelector('#fhPoi [data-fhgo="'+id+'"]');if(b){b.click();return}var pk=document.getElementById('pk3');if(!pk)return;var t=document.createElement('button');t.type='button';t.setAttribute('data-open',id);t.style.display='none';pk.appendChild(t);t.click();t.remove();
   var c=document.getElementById('pk3-'+id);if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},450)}
 function card(html,btns){var c=document.getElementById('f1c');if(c)c.remove();c=document.createElement('div');c.id='f1c';c.innerHTML='<button type="button" class="x" aria-label="閉じる">×</button>'+html+'<div class="bt">'+btns.map(function(b,i){return '<button type="button" data-i="'+i+'"'+(b.s?' class="s"':'')+'>'+E(b.t)+'</button>'}).join('')+'</div>';document.body.appendChild(c);
  c.addEventListener('click',function(e){if(e.target.closest('.x')){c.classList.remove('on');setTimeout(function(){c.remove()},300);return}var b=e.target.closest('[data-i]');if(!b)return;c.classList.remove('on');setTimeout(function(){c.remove()},300);try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}btns[+b.getAttribute('data-i')].f()});
  setTimeout(function(){c.classList.add('on')},30)}
 function first(){var F=J('fb_first',{});var today=LDs();if(F.day===today)return;
  if(document.getElementById('tkOv')&&document.getElementById('tkOv').classList.contains('on'))return setTimeout(first,1500);
  var sh0=document.getElementById('scr-home');if(!(document.body.classList.contains('fh-home')||(sh0&&sh0.classList.contains('on')))){if((first.n=(first.n||0)+1)<20)setTimeout(first,3000);return}
  var fs=g('fb_first_seen');if(!fs){fs=String(Date.now());s('fb_first_seen',fs)}var j0=JOIN?Date.parse(JOIN):+fs;if(!j0||isNaN(j0))j0=+fs;
  if(Date.now()-j0>3*864e5||F.done)return;var S=sums();if(S.got>0){F.done=1;s('fb_first',JSON.stringify(F));return}
  F.day=today;var save=function(){s('fb_first',JSON.stringify(F))};
  var next=function(){var sk=F.skip||[];for(var i=0;i<SEQ.length;i++){var x=byId(SEQ[i]);if(x&&sk.indexOf(SEQ[i])<0&&(PL==='all'||x[5]===1)&&st(SEQ[i])<3)return x}return null};
  if(F.tap){var x0=byId(F.tap);save();card('<small>きのう始めた1つ</small><b>'+E(x0?x0[1]:'')+'</b><p>受け取れましたか？</p>',[
    {t:'受け取れた！',f:function(){EV('h_first_got');F.done=1;F.tap=null;save();var x=next();card('<small>おめでとう！</small><b>はじめてのお金、受け取れました</b><p>ポイ活の画面で「受け取った」を押しておくと、合計に入ります。</p>',[{t:'ポイ活を見る',f:function(){try{window.showScr('poi')}catch(e){}}}])}},
    {t:'まだ',s:1,f:function(){EV('h_first_not');card('<small>だいじょうぶ</small><b>分からないところは館長に聞けます</b><p>申し込みのあと、どこで止まっているかを送ってもらえれば答えます。</p>',[{t:'館長に聞く',f:function(){window.open(LN,'_blank')}},{t:'あとで',s:1,f:function(){}}])}}]);return}
  var x=next();if(!x)return;save();EV('h_first_show');
  card('<small>まずはこれ1つ</small><b>'+E(x[1])+'</b><div class="am">'+E(x[2])+'</div><p>ほかは後回しでOK。これだけやってみる。</p>',[
   {t:'やってみる',f:function(){EV('h_first_tap');F.tap=x[0];save();openItem(x[0])}},
   {t:'べつのがいい',s:1,f:function(){EV('h_first_skip');F.skip=(F.skip||[]).concat([x[0]]);F.day='';save();first()}}])}
 /* ---- ② プランの確認・解約 ---- */
 var sh=document.createElement('div');sh.id='fbQt';sh.innerHTML='<div class="p"><h4>プランの確認・解約</h4><div class="n"><div><small>これまでに受け取った額</small><b id="fbQg">…</b></div><div><small>まだ受け取れる額</small><b id="fbQl">…</b></div></div><p id="fbQm"></p><button type="button" class="k" data-q="stay">このまま続ける</button><button type="button" class="c" data-q="go">解約の手続きへ進む</button></div>';document.body.appendChild(sh);
 sh.addEventListener('click',function(e){if(e.target===sh){sh.classList.remove('on');return}var b=e.target.closest('[data-q]');if(!b)return;var q=b.getAttribute('data-q');if(q==='stay'){EV('h_plan_stay');sh.classList.remove('on');return}EV('h_plan_go');
  var ms=window.$memberstackDom;if(ms&&ms.launchStripeCustomerPortal){ms.launchStripeCustomerPortal({returnUrl:location.href}).catch(function(){window.open(LN,'_blank')})}else window.open(LN,'_blank')});
 function openQ(){EV('h_plan_open');sh.classList.add('on');Promise.all([loadIT(),plan()]).then(function(){var S=sums();document.getElementById('fbQg').textContent='¥'+yen(S.got);document.getElementById('fbQl').textContent='¥'+yen(S.left);
  document.getElementById('fbQm').textContent=(S.left>0?'あなたのプランで、まだ ¥'+yen(S.left)+' 分の案件が残っています。':'')+'解約すると、次回の更新日からの請求は止まります。'})}
 window.fbPlanCheck=openQ;
 function putMenu(){var m=document.getElementById('scr-menu');if(!m||document.getElementById('fbQbtn'))return;var out=m.querySelector('.mn-item.out');var b=document.createElement('button');b.type='button';b.className='mn-item';b.id='fbQbtn';b.innerHTML='<span class="em">📄</span>プランの確認・解約<span class="go">›</span>';b.addEventListener('click',openQ);if(out)out.parentNode.insertBefore(b,out);else m.appendChild(b)}
 var n=0;(function w(){putMenu();if(document.getElementById('fbQbtn')||++n>40)return;setTimeout(w,500)})();
 Promise.all([loadIT(),plan()]).then(function(){setTimeout(first,2500)});
}catch(e){}})();
})();
