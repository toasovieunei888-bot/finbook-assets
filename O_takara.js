/*! O_takara.js  おかねの図書館：会員ホームの「毎朝の宝箱」
    ・今はお試し中：「?takara=1」付きのリンクで開いた端末だけで動く（ほかの会員には出ない）
    ・その日はじめてホームを開いたら、ホームの上に全画面で宝箱が開く（1日1回）
    ・左下の「🎁」ボタンで、いつでも開き直せる
    ・「会員ホームへ」で閉じる。記録はこの端末（tkb_live1）に残る */
(function(){
if(window.__tk)return;window.__tk=1;
if(!/\.webflow\.io$/.test(location.hostname))return;
/* 見られるのは「?takara=1」付きのリンクで一度開いた端末だけ（?takara=0 で元に戻す）。ほかの会員には出ない */
try{var q=location.search.match(/[?&]takara=([01])/);if(q)localStorage.setItem('tk_on',q[1]);if(localStorage.getItem('tk_on')!=='1')return}catch(e){return}
var SRC=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/takara/app.html','https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/takara/app.html'];
var BASE='https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/takara/';
function LD(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var css='#tkOv{position:fixed;inset:0;z-index:2147483200;background:#fbefd9;display:none}#tkOv.on{display:block}'+
'#tkOv iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fbefd9}'+
'#tkLd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#6B1F2C;font:900 15px "M PLUS Rounded 1c",sans-serif}'+
'#tkLd img{width:96px;animation:tkb 1s ease-in-out infinite alternate}@keyframes tkb{to{transform:translateY(-8px)}}'+
'#tkBtn{position:fixed;left:12px;bottom:92px;z-index:60;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#ffd86a,#e9a823);box-shadow:0 4px 12px rgba(107,31,44,.35);font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}'+
'#tkBtn i{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:#e8384a;border:2px solid #fff;display:none}#tkBtn.new i{display:block}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var ov=document.createElement('div');ov.id='tkOv';
ov.innerHTML='<div id="tkLd"><img src="'+BASE+'img/owl_c.png" alt=""><span>宝箱をとどけています…</span></div>';
document.body.appendChild(ov);
var btn=document.createElement('button');btn.id='tkBtn';btn.setAttribute('aria-label','毎朝の宝箱');btn.innerHTML='🎁<i></i>';document.body.appendChild(btn);
function shownToday(){try{return localStorage.getItem('tk_shown')===LD()}catch(e){return false}}
function mark(){try{localStorage.setItem('tk_shown',LD())}catch(e){}btn.classList.remove('new')}
if(!shownToday())btn.classList.add('new');
var HTML=null;
function getHTML(i){i=i||0;if(HTML)return Promise.resolve(HTML);if(i>=SRC.length)return Promise.reject();
 return fetch(SRC[i]+(i==0?'?t='+Date.now():''),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){HTML=t;return t}).catch(function(){return getHTML(i+1)})}
function name(){return new Promise(function(res){try{if(!window.$memberstackDom)return res('');$memberstackDom.getCurrentMember().then(function(m){var d=m&&m.data;var f=d&&d.customFields||{};res((f['first-name']||f['mile-name']||'').slice(0,10))}).catch(function(){res('')})}catch(e){res('')}})}
function esc(s){return String(s).replace(/[\\"<>]/g,'')}
function open(){
 if(ov.classList.contains('on'))return;ov.classList.add('on');document.documentElement.style.overflow='hidden';mark();
 Promise.all([getHTML(),name()]).then(function(a){
  var h=a[0].replace('__TK_BASE__',BASE).replace('<head>','<head><script>window.__TKN="'+esc(a[1])+'";<\/script>');
  var f=document.createElement('iframe');f.setAttribute('allow','autoplay; fullscreen');f.srcdoc=h;ov.appendChild(f);
 }).catch(function(){ov.querySelector('#tkLd span').textContent='読みこめませんでした。あとで🎁からもう一度開いてください';setTimeout(close,2500)});
}
function close(){ov.classList.remove('on');document.documentElement.style.overflow='';var f=ov.querySelector('iframe');if(f)setTimeout(function(){if(!ov.classList.contains('on')&&f.parentNode)f.parentNode.removeChild(f)},300)}
addEventListener('message',function(e){if(e.data==='takara-close')close()});
btn.addEventListener('click',function(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}open()});
window.fbTakara={open:open,close:close};
if(!shownToday())setTimeout(open,900);
})();
