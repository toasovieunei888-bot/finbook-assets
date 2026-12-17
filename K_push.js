/*! K_push.js  おかねの図書館：お知らせ（通知）のオン・オフ。館長カードのすぐ下に1行で出す */
(function(){
if(window.__kp)return;window.__kp=1;
var API='https://finbook-push.toasovie-unei888.workers.dev',P='/push/';
var ONLY=['f0fc45e7b184']; /* 試す人だけに出す。全員に出すときは null にする */
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var alone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var ua=navigator.userAgent,inl=/ Line\//i.test(ua),ina=inl||/Instagram|FBAN|FBAV|Twitter|musical_ly|BytedanceWebview|TikTok/i.test(ua); /* LINEなどアプリの中の画面では通知もホーム画面への追加もできない */
var SH='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2F7DD6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-5px;margin:0 3px" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
var pc=!ios&&!/Android|Mobile/i.test(ua); /* パソコン */
var QR='<div class="qr"><svg viewBox="-3 -3 43 43" role="img" aria-label="スマホで開くためのQRコード"><path fill="#fff" d="M-3-3h43v43h-43z"/><path fill="#3b2f20" d="M0 0h7v1h-7zM8 0h1v1h-1zM10 0h1v1h-1zM12 0h2v1h-2zM16 0h1v1h-1zM18 0h2v1h-2zM22 0h3v1h-3zM30 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h1v1h-1zM14 1h2v1h-2zM17 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM24 1h3v1h-3zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM13 2h2v1h-2zM20 2h3v1h-3zM24 2h2v1h-2zM28 2h1v1h-1zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h2v1h-2zM13 3h3v1h-3zM17 3h1v1h-1zM19 3h3v1h-3zM24 3h3v1h-3zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM11 4h2v1h-2zM15 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h1v1h-1zM16 5h3v1h-3zM21 5h1v1h-1zM23 5h3v1h-3zM30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h7v1h-7zM9 7h1v1h-1zM11 7h2v1h-2zM14 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM24 7h4v1h-4zM0 8h1v1h-1zM3 8h7v1h-7zM12 8h3v1h-3zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h2v1h-2zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h2v1h-2zM32 8h1v1h-1zM34 8h3v1h-3zM0 9h1v1h-1zM2 9h3v1h-3zM8 9h4v1h-4zM13 9h2v1h-2zM20 9h1v1h-1zM22 9h1v1h-1zM24 9h3v1h-3zM29 9h1v1h-1zM31 9h3v1h-3zM35 9h1v1h-1zM1 10h2v1h-2zM6 10h4v1h-4zM11 10h2v1h-2zM14 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h2v1h-2zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM1 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM13 11h3v1h-3zM17 11h1v1h-1zM23 11h2v1h-2zM29 11h1v1h-1zM32 11h5v1h-5zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h6v1h-6zM12 12h1v1h-1zM14 12h1v1h-1zM18 12h3v1h-3zM23 12h1v1h-1zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h2v1h-2zM33 12h1v1h-1zM36 12h1v1h-1zM2 13h4v1h-4zM7 13h1v1h-1zM10 13h2v1h-2zM13 13h1v1h-1zM15 13h4v1h-4zM23 13h1v1h-1zM27 13h2v1h-2zM32 13h2v1h-2zM35 13h1v1h-1zM1 14h4v1h-4zM6 14h1v1h-1zM8 14h3v1h-3zM12 14h4v1h-4zM17 14h1v1h-1zM19 14h1v1h-1zM21 14h2v1h-2zM26 14h2v1h-2zM29 14h2v1h-2zM32 14h3v1h-3zM36 14h1v1h-1zM2 15h2v1h-2zM7 15h1v1h-1zM10 15h1v1h-1zM12 15h1v1h-1zM17 15h3v1h-3zM24 15h1v1h-1zM27 15h1v1h-1zM30 15h2v1h-2zM33 15h3v1h-3zM1 16h2v1h-2zM4 16h3v1h-3zM8 16h1v1h-1zM10 16h1v1h-1zM13 16h1v1h-1zM15 16h3v1h-3zM20 16h2v1h-2zM25 16h1v1h-1zM30 16h2v1h-2zM34 16h1v1h-1zM0 17h1v1h-1zM3 17h1v1h-1zM7 17h2v1h-2zM10 17h2v1h-2zM13 17h2v1h-2zM16 17h1v1h-1zM18 17h1v1h-1zM20 17h2v1h-2zM24 17h4v1h-4zM29 17h1v1h-1zM31 17h1v1h-1zM33 17h1v1h-1zM1 18h2v1h-2zM4 18h1v1h-1zM6 18h1v1h-1zM10 18h1v1h-1zM12 18h4v1h-4zM20 18h1v1h-1zM23 18h1v1h-1zM25 18h3v1h-3zM29 18h1v1h-1zM32 18h1v1h-1zM36 18h1v1h-1zM0 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM18 19h1v1h-1zM25 19h2v1h-2zM29 19h2v1h-2zM32 19h2v1h-2zM36 19h1v1h-1zM0 20h1v1h-1zM2 20h9v1h-9zM12 20h1v1h-1zM14 20h2v1h-2zM17 20h1v1h-1zM22 20h2v1h-2zM26 20h7v1h-7zM1 21h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM9 21h1v1h-1zM11 21h2v1h-2zM15 21h1v1h-1zM18 21h2v1h-2zM21 21h3v1h-3zM26 21h2v1h-2zM32 21h1v1h-1zM34 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM4 22h5v1h-5zM10 22h3v1h-3zM15 22h1v1h-1zM17 22h2v1h-2zM20 22h1v1h-1zM22 22h2v1h-2zM25 22h1v1h-1zM27 22h2v1h-2zM30 22h2v1h-2zM33 22h1v1h-1zM35 22h2v1h-2zM0 23h3v1h-3zM7 23h2v1h-2zM12 23h2v1h-2zM16 23h2v1h-2zM19 23h1v1h-1zM21 23h3v1h-3zM26 23h2v1h-2zM30 23h7v1h-7zM0 24h4v1h-4zM5 24h4v1h-4zM10 24h1v1h-1zM15 24h5v1h-5zM21 24h1v1h-1zM23 24h1v1h-1zM28 24h1v1h-1zM30 24h3v1h-3zM35 24h1v1h-1zM0 25h1v1h-1zM4 25h2v1h-2zM7 25h1v1h-1zM9 25h1v1h-1zM13 25h2v1h-2zM16 25h2v1h-2zM19 25h3v1h-3zM23 25h2v1h-2zM27 25h3v1h-3zM32 25h1v1h-1zM0 26h2v1h-2zM3 26h9v1h-9zM13 26h1v1h-1zM16 26h1v1h-1zM18 26h3v1h-3zM24 26h6v1h-6zM31 26h6v1h-6zM0 27h1v1h-1zM5 27h1v1h-1zM7 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM14 27h2v1h-2zM20 27h1v1h-1zM22 27h3v1h-3zM27 27h1v1h-1zM31 27h1v1h-1zM33 27h2v1h-2zM0 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM20 28h1v1h-1zM22 28h4v1h-4zM28 28h9v1h-9zM8 29h2v1h-2zM14 29h2v1h-2zM18 29h3v1h-3zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h2v1h-2zM0 30h7v1h-7zM8 30h1v1h-1zM10 30h3v1h-3zM15 30h1v1h-1zM19 30h1v1h-1zM21 30h4v1h-4zM26 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM36 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM14 31h6v1h-6zM22 31h2v1h-2zM25 31h1v1h-1zM27 31h2v1h-2zM32 31h1v1h-1zM35 31h1v1h-1zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM8 32h2v1h-2zM14 32h1v1h-1zM19 32h1v1h-1zM21 32h3v1h-3zM26 32h7v1h-7zM36 32h1v1h-1zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM8 33h1v1h-1zM11 33h3v1h-3zM16 33h3v1h-3zM23 33h1v1h-1zM25 33h2v1h-2zM29 33h2v1h-2zM33 33h2v1h-2zM36 33h1v1h-1zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM11 34h1v1h-1zM15 34h2v1h-2zM19 34h2v1h-2zM22 34h2v1h-2zM25 34h1v1h-1zM27 34h1v1h-1zM29 34h1v1h-1zM32 34h1v1h-1zM36 34h1v1h-1zM0 35h1v1h-1zM6 35h1v1h-1zM11 35h1v1h-1zM14 35h1v1h-1zM16 35h2v1h-2zM19 35h2v1h-2zM23 35h1v1h-1zM26 35h1v1h-1zM29 35h2v1h-2zM32 35h5v1h-5zM0 36h7v1h-7zM8 36h1v1h-1zM12 36h2v1h-2zM15 36h2v1h-2zM18 36h1v1h-1zM20 36h1v1h-1zM23 36h2v1h-2zM28 36h2v1h-2zM31 36h1v1h-1zM33 36h1v1h-1zM36 36h1v1h-1z"/></svg><span>スマホでも受け取る人は、スマホのカメラで読み取ってください</span></div>';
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
'#kp .qr{display:flex;align-items:center;gap:12px;text-align:left;background:#FFF6DC;border-radius:14px;padding:10px 12px;margin-top:14px;font-size:13px;font-weight:700;line-height:1.6}#kp .qr svg{width:104px;height:104px;flex:none;border-radius:6px}'+
'#kp a.y{display:flex!important;align-items:center;justify-content:center;text-decoration:none}#kp .y,#kp .n{'+F+'display:block;box-sizing:border-box;width:100%;border:0;border-radius:99px;font-weight:800;margin-top:12px;min-height:50px;font-size:16px;cursor:pointer}#kp .y{background:linear-gradient(#58A950,#3D8C39);box-shadow:0 4px 0 #2C6A29;color:#fff}#kp .n{background:#fff;border:2px solid #EFE4C9;color:#5A4632;min-height:46px;font-size:15px}'+
'#kp-ptr{position:fixed;left:50%;top:6px;margin-left:-20px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#3D8C39;opacity:0;z-index:99980;pointer-events:none}';
function sheet(h){ov.innerHTML='<div class="b" role="dialog" aria-modal="true"><img class="o" src="'+OWL+'" alt="">'+h+'</div>';ov.classList.add('on')}
function close(){ov.classList.remove('on');ov.innerHTML='';draw()}
var V={
 ask:function(){sheet('<h2>新しい情報が入ったら<br>お知らせしていい？</h2><p>多くても週2回。朝9時〜夜9時だけ。いつでも止められます'+(pc?'。パソコンには、ブラウザを開いている間に届きます':'')+'</p><button class="y" data-p="allow">うん、知らせて</button><button class="n" data-p="close">今はいい</button>'+(pc?QR:''))},
 add:function(){sheet('<h2>ホーム画面に入れると<br>お知らせが届きます</h2><ol><li><em>1</em><span>共有'+SH+'を押す<small>見えないときは、画面の下の「…」→「共有」</small></span></li><li><em>2</em><span>「ホーム画面に追加」を押す<small>見えないときは下へ動かす。次の画面で「追加」</small></span></li><li><em>3</em><span>新しいアイコンから開く<small>1回だけログインすると、お知らせの画面が出ます</small></span></li></ol><p style="font-size:13px">前のアイコンは、新しいほうが使えたら消してOKです。会員の情報は消えません</p><button class="y" data-p="close">分かった</button>')},
 inapp:function(){var b=ios?'Safari':'Chrome';sheet('<h2>'+b+'で開くと<br>お知らせを使えます</h2>'+(inl?'<p>下のボタンを押すだけです。ログインの画面が出たら、ログインしてください</p><a class="y" href="'+P+'?openExternalBrowser=1">'+b+'で開く</a>':'<p>画面のすみの「…」から、「ブラウザで開く」を選んでください</p>')+'<button class="n" data-p="close">あとで</button>')},
 no:function(){sheet('<h2>通知がオフに<br>なっています</h2><p>'+(ios?'iPhoneの「設定」→「通知」→「おかねの図書館」で、「通知を許可」をオンにしてください':pc?'アドレスの左にあるマークを押して、「通知」を許可にしてください':'スマホの設定で、このサイトの通知を許可してください')+'</p><button class="y" data-p="close">分かった</button>'+(pc?QR:''))},
 ok:function(){sheet('<h2>約束したよ！</h2><p>新しい情報が入ったら、知らせるね</p><button class="y" data-p="close">OK</button>'+(pc?QR:''))},
 err:function(){sheet('<h2>うまくつながりませんでした</h2><p>電波のいいところで、もう一度オンにしてください</p><button class="y" data-p="close">分かった</button>')}
};
function start(){if(ina&&!alone)return V.inapp();if(ios&&!alone)return V.add();if(!can)return V.no();if(Notification.permission==='denied')return V.no();if(Notification.permission==='granted')return finish();V.ask()}
function finish(){if(busy)return;busy=true;return subscribe().then(V.ok,V.err).then(function(){busy=false})}
function allow(){Promise.resolve(Notification.requestPermission()).then(function(p){if(p==='granted')return finish();if(p==='denied')return V.no();close()})}
function act(k){if(k==='on')start();else if(k==='off')off();else if(k==='allow')allow();else if(k==='close')close()}
function draw(){if(!row)return;
  if(!can&&!ios&&!ina){row.style.display='none';return}
  var h=on()?'<span>🔔 お知らせはオン</span><button class="sw" data-p="off" role="switch" aria-checked="true" aria-label="お知らせをオフにする"></button>':'<span>🔔 新しい情報をお知らせ<small>'+((ios||ina)&&!alone?(ina?'ブラウザで開くと使えます':'ホーム画面に入れると届きます'):pc?'このパソコンに通知が届きます':'スマホに通知が届きます')+'</small></span><button data-p="on">'+((ios||ina)&&!alone?'やり方':'オンにする')+'</button>';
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
  auto();return true}
/* 自分から探さなくていいように、1回だけ画面を出す：案内のリンク（/push/）から来た人と、ホーム画面に入れたアプリを初めて開いた人 */
function auto(){var go=+get('fbp_go')||0,fresh=Date.now()-go<36e5;if(on())return put('fbp_go',null);
  if(!fresh&&!(alone&&can&&Notification.permission==='default'&&!get('fbp_seen')))return;
  var n=0,t=setInterval(function(){if(++n>240)return clearInterval(t);
    if(document.hidden||document.querySelector('.sheet.on,#smSheet.on,.km-ov.on,#kc.on,#bp-in,#bp-pl.on'))return;
    var h=document.getElementById('scr-home');if(h&&!h.classList.contains('on'))return;if(n<5)return; /* ログイン特典の画面が先に出るので、閉じるのを待つ */
    clearInterval(t);put('fbp_go',null);if(alone)put('fbp_seen','1');start()},500)}
function boot(n){var ms=window.$memberstackDom;if(!document.querySelector('.kc-card')||!ms||!ms.getCurrentMember){if(n<80)setTimeout(function(){boot(n+1)},250);return}
  ms.getCurrentMember().then(function(r){var id=r&&r.data&&r.data.id;if(!id)return;
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode('fbpush:'+id)).then(function(b){m=Array.from(new Uint8Array(b)).slice(0,6).map(function(x){return x.toString(16).padStart(2,'0')}).join('');if(ONLY&&ONLY.indexOf(m)<0)return;mount()})}).catch(function(){})}
boot(0);
})();
