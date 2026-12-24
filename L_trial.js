/* おかねの図書館「みんなのまち」挑戦状の体験ページ（/challenge）
   ・会員でなくても、届いた挑戦状のゲームを1回だけ遊べる
   ・ゲーム本体はGitHubの最新を読み、このページいっぱいに開く */
(function(){if(window.__mt)return;window.__mt=1;
var GAMES=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/machi/index.html','https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/machi/index.html'];
var st=document.createElement('style');st.textContent='html,body{margin:0;height:100%;background:#2a0c16;overflow:hidden}#mtOv{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at 50% 0,#8a2a3c,#2a0c16 60%,#0c0408)}#mtOv iframe{position:absolute;inset:0;width:100%;height:100%;border:0}#mtLd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#f2daad;font:800 16px "M PLUS Rounded 1c",sans-serif}#mtLd i{width:44px;height:44px;border-radius:50%;border:4px solid rgba(242,218,173,.25);border-top-color:#c9a86a;animation:mtR 1s linear infinite}@keyframes mtR{to{transform:rotate(360deg)}}';document.head.appendChild(st);
var ov=document.createElement('div');ov.id='mtOv';ov.innerHTML='<div id="mtLd"><i></i>挑戦状をひらいています…</div>';
function start(){document.body.appendChild(ov);get(0).then(function(h){h=h.replace('<head>','<head><script>window.__MACHI_TRIAL=1<\/script>');var u=URL.createObjectURL(new Blob([h],{type:'text/html'}));var f=document.createElement('iframe');f.allow='autoplay';f.src=u+'#trial';f.onload=function(){setTimeout(function(){var l=document.getElementById('mtLd');if(l)l.style.display='none'},500)};ov.appendChild(f)}).catch(function(){document.getElementById('mtLd').innerHTML='通信がうまくいきませんでした。もう一度ひらいてください'})}
function get(i){return fetch(GAMES[i]+(i==0?'?t='+Date.now():''),{cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(h){if(h.indexOf('みんなのまち')<0)throw 'bad';return h}).catch(function(e){if(i+1<GAMES.length)return get(i+1);throw e})}
if(document.body)start();else addEventListener('DOMContentLoaded',start);
})();
