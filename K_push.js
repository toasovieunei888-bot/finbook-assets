/*! K_push.js  おかねの図書館：お知らせ（通知）のオン・オフ。館長カードのすぐ下に1行で出す */
(function(){
if(window.__kp)return;window.__kp=1;
var API='https://finbook-push.toasovie-unei888.workers.dev',P='/push/';
var ONLY=['f0fc45e7b184']; /* 試す人だけに出す。全員に出すときは null にする */
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var alone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var can='Notification'in window&&'PushManager'in window&&'serviceWorker'in navigator;
var OWL='https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@d1ea110/push-test/owl.webp';
var m='',row,ov,busy=false;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function b64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
function post(p,b){return fetch(API+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){if(!r.ok)throw new Error('http '+r.status)})}
function on(){return can&&Notification.permission==='granted'&&get('fbp_on')==='1'}
function ready(){return navigator.serviceWorker.register(P+'sw.js',{scope:P}).then(function(r){
  if(r.active)return r;return new Promise(function(ok,ng){var w=r.installing||r.waiting,t=setTimeout(function(){ng(new Error('sw'))},10000);if(!w)return ng(new Error('sw'));w.addEventListener('statechange',function(){if(w.state==='activated'){clearTimeout(t);ok(r)}})})})}
function subscribe(){return Promise.all([ready(),fetch(API+'/key').then(function(r){return r.json()})]).then(function(x){
  var r=x[0],k=x[1].pub;return r.pushManager.getSubscription().then(function(s){
    if(s&&get('fbp_k')===k)return s;return (s?s.unsubscribe():Promise.resolve()).then(function(){return r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(k)})})
  }).then(function(s){return post('/sub',{endpoint:s.endpoint,m:m}).then(function(){put('fbp_k',k);put('fbp_on','1');put('fbp_t',String(Date.now()))})})})}
function off(){put('fbp_on',null);draw();return navigator.serviceWorker.getRegistration(P).then(function(r){return r&&r.pushManager.getSubscription()}).then(function(s){if(!s)return;return post('/unsub',{endpoint:s.endpoint}).catch(function(){}).then(function(){return s.unsubscribe()})}).catch(function(){})}

var F='font-family:"M PLUS Rounded 1c",sans-serif;';
var CSS='.kp-row{'+F+'display:flex;align-items:center;gap:10px;background:#FFFEF9;border:2px solid #EFE4C9;border-radius:16px;padding:8px 12px;margin:-4px 0 14px;color:#5A4632}.kp-row span{flex:1;font-size:14px;font-weight:800;line-height:1.5}.kp-row small{display:block;font-size:12px;font-weight:700;color:#7A6A52}'+
'.kp-row button{'+F+'font-weight:800;border:0;border-radius:99px;min-height:40px;padding:6px 16px;font-size:14px;background:#2F7DD6;color:#fff;cursor:pointer}.kp-row .sw{width:58px;min-height:34px;padding:0;position:relative;background:#58A950}.kp-row .sw:after{content:"";position:absolute;right:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff}'+
'#kp{'+F+'position:fixed;inset:0;z-index:99991;background:rgba(59,47,32,.6);display:none;align-items:center;justify-content:center;padding:14px;color:#5A4632;box-sizing:border-box}#kp.on{display:flex}#kp .b{position:relative;width:100%;max-width:390px;max-height:100%;overflow:auto;background:#FFFEF9;border:2px solid #F7C948;border-radius:24px;box-shadow:0 6px 0 #DCA31F;padding:18px;text-align:center;box-sizing:border-box}#kp img.o{height:84px;margin:0 auto 4px;display:block}#kp h2{font-size:22px;font-weight:800;line-height:1.45;margin:0}#kp p{font-size:15px;font-weight:700;color:#7A6A52;line-height:1.7;margin:6px 0 0}'+
'#kp ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px;text-align:left}#kp li{display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:center;background:#FFF6DC;border-radius:14px;padding:9px 12px;font-size:15px;font-weight:800;line-height:1.5}#kp li em{font-style:normal;width:28px;height:28px;border-radius:50%;background:#F7C948;display:flex;align-items:center;justify-content:center;font-size:14px}#kp li small{display:block;font-size:12.5px;font-weight:700;color:#7A6A52}'+
'#kp .y,#kp .n{'+F+'display:block;width:100%;border:0;border-radius:99px;font-weight:800;margin-top:12px;min-height:50px;font-size:16px;cursor:pointer}#kp .y{background:linear-gradient(#58A950,#3D8C39);box-shadow:0 4px 0 #2C6A29;color:#fff}#kp .n{background:#fff;border:2px solid #EFE4C9;color:#5A4632;min-height:46px;font-size:15px}'+
'#kp-ptr{position:fixed;left:50%;top:6px;margin-left:-20px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#3D8C39;opacity:0;z-index:99980;pointer-events:none}';
function sheet(h){ov.innerHTML='<div class="b" role="dialog" aria-modal="true"><img class="o" src="'+OWL+'" alt="">'+h+'</div>';ov.classList.add('on')}
function close(){ov.classList.remove('on');ov.innerHTML='';draw()}
var V={
 ask:function(){sheet('<h2>新しい情報が入ったら<br>お知らせしていい？</h2><p>多くても週2回。朝9時〜夜9時だけ。いつでも止められます</p><button class="y" data-p="allow">うん、知らせて</button><button class="n" data-p="close">今はいい</button>')},
 add:function(){sheet('<h2>ホーム画面に入れると<br>お知らせが届きます</h2><ol><li><em>1</em><span>共有ボタンを押す<small>四角から↑が出ているマーク。見えないときは「…」の中</small></span></li><li><em>2</em><span>「ホーム画面に追加」を押す<small>何も変えずに「追加」</small></span></li><li><em>3</em><span>新しいアイコンから開く<small>最初に1回だけログイン</small></span></li></ol><p style="font-size:13px">前のアイコンは、新しいほうが使えたら消してOKです。会員の情報は消えません</p><button class="y" data-p="close">分かった</button>')},
 no:function(){sheet('<h2>通知がオフに<br>なっています</h2><p>'+(ios?'iPhoneの「設定」→「通知」→「おかねの図書館」で、「通知を許可」をオンにしてください':'スマホの設定で、このサイトの通知を許可してください')+'</p><button class="y" data-p="close">分かった</button>')},
 ok:function(){sheet('<h2>約束したよ！</h2><p>新しい情報が入ったら、知らせるね</p><button class="y" data-p="close">OK</button>')},
 err:function(){sheet('<h2>うまくつながりませんでした</h2><p>電波のいいところで、もう一度オンにしてください</p><button class="y" data-p="close">分かった</button>')}
};
function start(){if(ios&&!alone)return V.add();if(!can)return V.no();if(Notification.permission==='denied')return V.no();if(Notification.permission==='granted')return finish();V.ask()}
function finish(){if(busy)return;busy=true;return subscribe().then(V.ok,V.err).then(function(){busy=false})}
function allow(){Promise.resolve(Notification.requestPermission()).then(function(p){if(p==='granted')return finish();if(p==='denied')return V.no();close()})}
function act(k){if(k==='on')start();else if(k==='off')off();else if(k==='allow')allow();else if(k==='close')close()}
function draw(){if(!row)return;
  if(!can&&!ios){row.style.display='none';return}
  var h=on()?'<span>🔔 お知らせはオン</span><button class="sw" data-p="off" role="switch" aria-checked="true" aria-label="お知らせをオフにする"></button>':'<span>🔔 新しい情報をお知らせ<small>'+(ios&&!alone?'ホーム画面に入れると届きます':'スマホに通知が届きます')+'</small></span><button data-p="on">'+(ios&&!alone?'やり方':'オンにする')+'</button>';
  if(row.innerHTML!==h)row.innerHTML=h}
function head(){ /* ホーム画面に追加したとき、アプリとして開くための印 */
  var a=function(t,o){var e=document.createElement(t);Object.keys(o).forEach(function(k){e.setAttribute(k,o[k])});document.head.appendChild(e)};
  if(!document.querySelector('link[rel=manifest]'))a('link',{rel:'manifest',href:P+'manifest.json'});
  document.querySelectorAll('link[rel="apple-touch-icon"]').forEach(function(e){e.remove()});a('link',{rel:'apple-touch-icon',href:P+'icon180.png'});
  if(!document.querySelector('meta[name="apple-mobile-web-app-capable"]'))a('meta',{name:'apple-mobile-web-app-capable',content:'yes'});
  a('meta',{name:'apple-mobile-web-app-title',content:'おかねの図書館'})}
function ptr(){ /* アプリで開いたときは引っぱって更新がないので付ける */
  if(!alone||!ios)return;var p=document.createElement('div');p.id='kp-ptr';p.textContent='↻';document.body.appendChild(p);var y=null,x=0,d=0;
  function free(){return !document.querySelector('.sheet.on,.km-ov.on,#kc.on,#kp.on,#bp-in,#bp-pl.on')}
  addEventListener('touchstart',function(e){y=e.touches.length===1&&scrollY<=0&&free()?e.touches[0].clientY:null;x=e.touches[0].clientX;d=0},{passive:true});
  addEventListener('touchmove',function(e){if(y===null)return;d=e.touches[0].clientY-y;if(d<0||Math.abs(e.touches[0].clientX-x)>Math.abs(d))d=0;var k=Math.min(d/90,1);p.style.opacity=k;p.style.transform='translateY('+k*40+'px) rotate('+k*270+'deg)'},{passive:true});
  function end(){if(y===null)return;y=null;if(d>=90)location.reload();else{p.style.opacity=0;p.style.transform=''}}
  addEventListener('touchend',end);addEventListener('touchcancel',function(){d=0;end()})}
function mount(){var c=document.querySelector('.kc-card');if(!c)return false;
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  row=document.createElement('div');row.className='kp-row';c.parentNode.insertBefore(row,c.nextSibling);
  ov=document.createElement('div');ov.id='kp';document.body.appendChild(ov);
  function h(e){if(e.target===ov)return close();var b=e.target.closest('[data-p]');if(b)act(b.getAttribute('data-p'))}
  row.addEventListener('click',h);ov.addEventListener('click',h);head();ptr();draw();
  document.addEventListener('visibilitychange',function(){if(!document.hidden)draw()});
  if(on()&&Date.now()-(+get('fbp_t')||0)>3*864e5)subscribe().catch(function(){}); /* 宛先が変わっていないか、ときどき確かめる */
  return true}
function boot(n){var ms=window.$memberstackDom;if(!document.querySelector('.kc-card')||!ms||!ms.getCurrentMember){if(n<80)setTimeout(function(){boot(n+1)},250);return}
  ms.getCurrentMember().then(function(r){var id=r&&r.data&&r.data.id;if(!id)return;
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode('fbpush:'+id)).then(function(b){m=Array.from(new Uint8Array(b)).slice(0,6).map(function(x){return x.toString(16).padStart(2,'0')}).join('');if(ONLY&&ONLY.indexOf(m)<0)return;mount()})}).catch(function(){})}
boot(0);
})();
