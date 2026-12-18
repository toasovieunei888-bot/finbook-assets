/*! hub.js おかねの図書館：モンスト型のホーム（真ん中に「副業」、押すと副業をえらぶ画面）。元の部品はそのまま呼び出す */
(function(){
if(window.__fbhub)return;window.__fbhub=1;
if(/[?&]oldhub=1/.test(location.search))return;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function src(e){return e?(e.currentSrc||e.src||''):''}
function bg(e){var m=e&&getComputedStyle(e).backgroundImage.match(/url\("?(.*?)"?\)/);return m?m[1]:''}
function hit(s){var e=$(s);if(e){e.click();return true}return false}
var CSS=`
body.fh.nh-on #scr-home #nhome,body.fh.nh-on #scr-home .kc-card,body.fh.nh-on #scr-home #nhField{display:none!important}
body.fh.nh-on #scr-home #fhTop{order:-30!important}body.fh.nh-on #scr-home #fhStage{order:-29!important}body.fh.nh-on #scr-home #fhRow{order:-28!important}
#fhTop>#introMini{order:1!important;margin:0!important}#fhTop>.kp-row{order:2!important}#fhTop>#nhLine{order:3!important;margin:0!important}
body.fh #scr-home{padding-bottom:210px!important}
#fhTop{display:flex;flex-direction:column;gap:8px;margin:0 0 8px}
body.fh #scr-home .kp-row{margin:0!important}
#fhStage{position:relative;height:236px;margin:4px -16px 0;overflow:visible}
#fhStage .pl{position:absolute;left:40px;right:40px;bottom:14px;height:70px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#F6F1E2,#D8CDB0 72%);box-shadow:0 10px 0 #AE9D7E,0 18px 24px rgba(40,60,20,.3)}
#fhStage img{position:absolute;filter:drop-shadow(0 6px 5px rgba(0,0,0,.25));pointer-events:none}
#fhStage .ow{left:50%;bottom:30px;width:150px;transform:translateX(-50%)}
#fhBub{position:absolute;left:50%;top:0;transform:translateX(-50%);max-width:300px;background:#fff;border-radius:18px;padding:8px 14px;font:inherit;font-size:15px;font-weight:800;color:#4A3622;border:0;box-shadow:0 3px 8px rgba(0,0,0,.15);line-height:1.35;text-align:center;cursor:pointer;z-index:2}
#fhBub:after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-9px;border:9px solid transparent;border-bottom:0;border-top-color:#fff}
#fhBub small{display:block;font-size:12px;color:#E06A2C}
#fhRow{display:flex;gap:6px;justify-content:space-between;align-items:center;margin:14px 0 0;padding:8px 10px 14px;border-radius:40px;background:rgba(255,255,255,.55)}
#fhRow button{flex:none;width:62px;border:0;background:none;padding:0;font:inherit;font-size:11px;font-weight:800;color:#fff;display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer}
#fhRow i{width:56px;height:56px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 3px 0 rgba(0,0,0,.1)}
#fhRow img{width:40px;height:40px}
#fhRow span{margin-top:-7px;background:#4A3622;border-radius:8px;padding:0 6px;white-space:nowrap;position:relative}
#nhNav #fhSide{position:absolute;left:0;right:0;bottom:calc(100% + 10px);height:84px;pointer-events:none;z-index:61}
#nhNav #fhSide button{all:unset;box-sizing:border-box;pointer-events:auto;font-family:'M PLUS Rounded 1c',sans-serif;text-align:center;position:absolute;bottom:0;width:calc(50% - 82px);max-width:150px;height:80px;border:0;border-radius:22px;color:#fff;font:inherit;font-size:16px;font-weight:900;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#nhNav #fhSide button img{width:32px;height:32px}
#nhNav #fhSide small{font-size:11px;background:rgba(0,0,0,.18);border-radius:8px;padding:0 6px;margin-top:2px;white-space:nowrap}
#nhNav #fhSide .l{left:8px;background:linear-gradient(#5BC2F5,#1C8BD8);box-shadow:0 6px 0 #0F5E99}
#nhNav #fhSide .r{right:8px;background:linear-gradient(#FFC060,#F08A24);box-shadow:0 6px 0 #B45A0A}
#nhNav #fhSide button:active,#nhNav #fhBig:active{transform:translateY(4px)}
body:not(.fh-home) #nhNav #fhSide{display:none}
#nhNav #fhBig{all:unset;box-sizing:border-box;font-family:'M PLUS Rounded 1c',sans-serif;position:absolute;left:50%;bottom:18px;width:140px;height:140px;margin-left:-70px;border-radius:50%;border:6px solid #fff;background:radial-gradient(circle at 50% 35%,#7EE08A,#2F8A36 70%);box-shadow:0 0 0 4px #2F8A36,0 8px 16px rgba(0,0,0,.32);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 0 14px;font:inherit;color:#fff;cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent}
#nhNav #fhBig img{position:absolute;top:-26px;width:84px;filter:drop-shadow(0 5px 4px rgba(0,0,0,.3));pointer-events:none}
#nhNav #fhBig b{font-size:31px;font-weight:900;letter-spacing:2px;text-shadow:0 3px 0 #1B5E22;line-height:1.1}
#nhNav #fhBig small{font-size:12px;font-weight:800;background:#1B5E22;border-radius:10px;padding:1px 9px;margin-top:3px}
#nhNav #fhBig em{position:absolute;right:8px;top:10px;width:26px;height:26px;border-radius:50%;background:#E0402C;border:2px solid #fff;font-style:normal;font-weight:900;font-size:15px;display:grid;place-items:center}
body:not(.fh-home) #nhNav #fhBig{width:104px;height:104px;margin-left:-52px;bottom:30px;border-width:5px;padding-bottom:10px}
body:not(.fh-home) #nhNav #fhBig img{width:58px;top:-20px}body:not(.fh-home) #nhNav #fhBig b{font-size:22px}body:not(.fh-home) #nhNav #fhBig small,body:not(.fh-home) #nhNav #fhBig em{display:none}
body.fh #nhNav{overflow:visible;grid-template-columns:1fr 1fr 140px 1fr 1fr!important}
body.fh #nhNav .fh-gap{visibility:hidden}
body.fh #nhNav button[data-k=learn]{background:#E1F4D8!important;border-radius:16px;color:#1B6E2A!important;box-shadow:inset 0 0 0 2px #8CCB6A}
#scr-fuku{padding:0 0 220px!important;min-height:100%}
#fhHub{font-family:'M PLUS Rounded 1c',sans-serif;font-weight:800;color:#4A3622}
#fhHub .hd{display:flex;align-items:center;gap:10px;margin:2px 0 10px}
#fhHub .bk{width:44px;height:44px;border-radius:50%;border:0;background:#fff;font:inherit;font-size:24px;box-shadow:0 3px 0 rgba(0,0,0,.12);cursor:pointer;color:#4A3622}
#fhHub h2{margin:0;font-size:22px;font-weight:900;color:#2B5F7A}
#fhHub .vid{display:grid;grid-template-columns:150px 1fr;align-items:center;width:100%;border:0;padding:0;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 5px 0 #8FC7E2;text-align:left;font:inherit;color:inherit;cursor:pointer}
#fhHub .vid span:first-child{position:relative;height:100px;display:block}
#fhHub .vid span:first-child img{width:100%;height:100%;object-fit:cover;display:block}
#fhHub .vid span:first-child i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(255,212,92,.95);border:3px solid #fff;display:grid;place-items:center;font-style:normal;font-size:18px}
#fhHub .vid span+span{padding:8px 12px;display:block;line-height:1.35}#fhHub .vid small{display:block;font-size:12px;color:#E06A2C}#fhHub .vid b{font-size:17px;font-weight:900}#fhHub .vid em{display:block;font-style:normal;font-size:12px;color:#7A6648}
#fhMap{position:relative;height:540px;margin:34px -4px 0}
#fhMap:before{content:'';position:absolute;left:8%;right:8%;top:250px;height:150px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.95),rgba(190,235,255,.55) 55%,rgba(255,255,255,0) 72%)}
#fhMap button{position:absolute;width:41%;max-width:170px;border:0;background:none;padding:0;font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#fhMap .pic{width:100%;aspect-ratio:173/130;border-radius:22px;border:4px solid #fff;background:var(--b) center/cover;position:relative;box-shadow:0 6px 0 var(--d),0 10px 14px rgba(0,0,0,.22);overflow:visible;display:block}
#fhMap .pic img{position:absolute;right:-8px;bottom:-4px;height:86%;filter:drop-shadow(0 4px 3px rgba(0,0,0,.3))}
#fhMap .nm{margin-top:-14px;position:relative;background:var(--c);color:#fff;font-weight:900;font-size:19px;padding:2px 14px;border-radius:12px;border:3px solid #fff;box-shadow:0 3px 0 var(--d);white-space:nowrap}
#fhMap .yy{margin-top:4px;background:#fff;border-radius:10px;padding:1px 8px;font-size:12px;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.1)}
#fhMap .tg{position:absolute;top:-28px;left:50%;transform:translateX(-50%);background:#fff;border:2px solid var(--t);color:var(--t);border-radius:12px;padding:1px 10px;font-size:13px;white-space:nowrap;z-index:2}
#fhMap .m{width:48%;max-width:196px;left:0;right:0;margin:0 auto;top:178px;z-index:1}
#fhMap .m .nm{font-size:22px}
#fhMap button:active .pic{transform:translateY(4px);box-shadow:0 2px 0 var(--d)}
#fhHub .bt{display:flex;justify-content:center;gap:14px;margin-top:6px}
#fhHub .bt button{width:96px;height:96px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 50% 35%,#6BCFF7,#1C8BD8);box-shadow:0 0 0 3px #1C8BD8,0 6px 10px rgba(0,0,0,.25);color:#fff;font:inherit;font-size:14px;font-weight:900;line-height:1.15;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}
#fhHub .bt img{width:34px;height:34px}
#fhHub .nt{text-align:center;font-size:11px;color:#2B5F7A;margin-top:10px}
#fhBox{display:none}
@media (max-width:419px){#fhRow{padding:8px 6px 14px;gap:2px}#fhRow button{width:58px;font-size:10px}#fhRow i{width:50px;height:50px}#fhRow img{width:36px;height:36px}#fhRow span{padding:0 4px}}
@media (max-width:374px){#nhNav #fhSide button{font-size:14px}#nhNav #fhBig{width:132px;height:132px;margin-left:-66px}#nhNav #fhBig b{font-size:27px}#fhStage{height:210px}#fhStage .ow{width:128px}#fhMap{height:500px}#fhMap .nm{font-size:16px}}
`;
var NODES=[['poi','ポイ活','毎月1.5〜2万円','#2F8A36','#1B5E22','penguin','★ まずはここから','#E0402C','m'],['kotei','固定費削減','毎月3千〜2万円浮く','#E99A1E','#A87400','alpaca','','',''],['buppan','物販','月5千〜10万円','#2A72C4','#174C8C','tanuki','スマホだけ','#2A72C4',''],['repair','リペア','月数万〜数十万円','#7A49BF','#4A277D','cow','','',''],['trade','トレード','まずは相談','#C8402F','#8E2417','otter','無料Zoom','#C8402F','']];
var POS={kotei:'left:2%;top:0',buppan:'right:2%;top:0',repair:'left:0;top:360px',trade:'right:0;top:360px'};
function img(k){var t=$('#nhome [data-nh='+k+']');return{tile:bg(t),ch:src(t&&$('img.a',t))}}
function mini(k){var b=$('#nhome [data-nh='+k+'] img');return src(b)}
function navImg(k){return src($('#nhNav [data-k='+k+'] img'))}
function lineUrl(){var a=$('#nhLine a');return a?a.href:'https://lin.ee/N3bt3gB'}
var OWL='';
var OC='https://line.me/ti/g2/L7w_jCfRmJo83RhsmRSwkKOkuwMXG3-yN39kQQ'; /* オープンチャット「おかねの図書館【実績・情報シェア】」 */
function build(){
  var h=$('#scr-home'),nh=$('#nhome'),nav=$('#nhNav');if(!h||!nh||!nav||$('#fhStage'))return false;
  OWL=src($('#nhLine img'))||src($('.kc-card img'));
  var st=document.createElement('style');st.id='fh-css';st.textContent=CSS;document.head.appendChild(st);
  /* 上：動画 → 通知 → LINE */
  var top=el('div');top.id='fhTop';
  var im=$('#introMini'),kp=$('.kp-row',h),ln=$('#nhLine');
  if(im)top.appendChild(im);if(kp)top.appendChild(kp);if(ln)top.appendChild(ln);
  h.insertBefore(top,h.firstChild);
  /* 舞台 */
  var I={};NODES.forEach(function(n){I[n[0]]=img(n[0])});
  var s=el('div');s.id='fhStage';
  s.innerHTML='<div class="pl"></div>'+
   '<img alt="" src="'+I.poi.ch+'" style="left:28px;bottom:36px;width:72px">'+
   '<img alt="" src="'+I.buppan.ch+'" style="left:74px;bottom:58px;width:64px">'+
   '<img alt="" src="'+I.kotei.ch+'" style="right:72px;bottom:58px;width:66px">'+
   '<img alt="" src="'+I.repair.ch+'" style="right:26px;bottom:36px;width:72px">'+
   '<img class="ow" alt="" src="'+OWL+'"><button type="button" id="fhBub"></button>';
  top.after(s);
  /* 小さいボタンの列 */
  var r=el('div');r.id='fhRow';
  function rb(i,t,f){var b=el('button','','<i><img alt="" src="'+i+'"></i><span>'+t+'</span>');b.type='button';b.onclick=f;r.appendChild(b);return b}
  var stamp=rb(mini('stamp'),days(),function(){hit('#smOpen')});stamp.id='fhStamp';
  rb(mini('ref')||mini('gift'),'友だち紹介',function(){var a=$('#scr-home>.ref');if(a&&a.href)location.href=a.href});
  rb(mini('quiz'),'タイプ診断',function(){hit('#kmap [data-a=redo]')||hit('#kmap [data-a=quiz]')||hit('#kmap [data-a=start]')});
  rb(mini('line'),'公式LINE',function(){window.open(lineUrl(),'_blank','noopener')});
  rb('/push/hub/trophy.png','みんなの実績',function(){window.open(OC,'_blank','noopener')});
  s.after(r);
  /* 左右と真ん中（下のメニューの上） */
  var sd=el('div','','<button type="button" class="l"><img alt="" src="'+(OWL)+'">館長に相談<small id="fhKc">いつでも話せる</small></button><button type="button" class="r"><img alt="" src="'+navImg('mile')+'">マイル<small>ランキング</small></button>');sd.id='fhSide';
  sd.querySelector('.l').onclick=function(){hit('.kc-card [data-k=again]')||hit('.kc-card [data-k=cont]')};
  sd.querySelector('.r').onclick=function(){go('mile')};
  nav.appendChild(sd);
  var big=el('button','','<img alt="" src="'+OWL+'"><b>副業</b><small>動画で選ぶ</small><em>!</em>');big.type='button';big.id='fhBig';big.onclick=function(){go('fuku')};
  /* 下のメニュー：ホーム・クーポン・(副業)・まなぶ・メニュー */
  var mb=$('[data-k=mile]',nav),cb=$('[data-k=coupon]',nav),lb=$('[data-k=learn]',nav),hb=$('[data-k=home]',nav);
  if(mb)mb.style.display='none';
  if(cb&&hb)hb.after(cb);
  var gap=el('span','fh-gap');if(lb)lb.before(gap);
  nav.appendChild(big);
  /* 副業をえらぶ画面 */
  var app=$('#fbapp'),sc=el('section','screen');sc.id='scr-fuku';
  var th=src($('#introMini img'));
  sc.innerHTML='<div id="fhHub"><div class="hd"><button type="button" class="bk" data-f="home" aria-label="ホームに戻る">‹</button><h2>副業をえらぶ</h2></div>'+
   '<button type="button" class="vid" data-f="movie"><span><img alt="" src="'+th+'"><i>▶</i></span><span><small>🎬 まずはこの動画（約2分）</small><b>どの副業が<br>自分に合う？</b><em>見たら、下から1つ選ぶだけ</em></span></button>'+
   '<div id="fhBox"></div><div id="fhMap">'+NODES.map(function(n){var x=I[n[0]];return '<button type="button" data-f="'+n[0]+'" class="'+n[8]+'" style="'+(POS[n[0]]||'')+';--c:'+n[3]+';--d:'+n[4]+';--b:url('+x.tile+');--t:'+n[7]+'">'+(n[6]?'<em class="tg">'+n[6]+'</em>':'')+'<span class="pic"><img alt="" src="'+x.ch+'"></span><span class="nm">'+n[1]+'</span><span class="yy">'+n[2]+'</span></button>'}).join('')+'</div>'+
   '<div class="bt"><button type="button" data-f="quiz"><img alt="" src="'+mini('quiz')+'">診断で<br>選ぶ</button><button type="button" data-f="kancho"><img alt="" src="'+OWL+'">館長に<br>聞く</button></div>'+
   '<div class="nt">金額は目安です。収入を保証するものではありません</div></div>';
  app.appendChild(sc);
  sc.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;var f=b.getAttribute('data-f');
    if(f==='home')return go('home');
    if(f==='movie'){playIntro(sc);return}
    if(f==='quiz'){go('home');setTimeout(function(){hit('#kmap [data-a=redo]')||hit('#kmap [data-a=quiz]')||hit('#kmap [data-a=start]')},60);return}
    if(f==='kancho'){go('home');setTimeout(function(){hit('.kc-card [data-k=again]')||hit('.kc-card [data-k=cont]')},60);return}
    hit('#nhome [data-nh='+f+']')||hit('#kmap [data-a=open][data-id='+f+']');
  });
  document.body.classList.add('fh');
  sync();setInterval(sync,700);
  return true;
}
function playIntro(sc){var box=$('#introBox');if(typeof window.fbPlayIntro==='function'){go('home');window.fbPlayIntro();setTimeout(function(){var b=$('#introBox');if(b&&b.offsetHeight>20)b.scrollIntoView({block:'center',behavior:'smooth'})},250)}}
function days(){var d=$('#stkDays');var n=d?parseInt(d.textContent,10):0;return n>0?'連続'+n+'日':'スタンプ'}
function go(k){if(typeof window.showScr==='function'){window.showScr(k)}
  if(k==='fuku'){$$('#fbapp>.screen').forEach(function(s){s.classList.toggle('on',s.id==='scr-fuku')});$$('#nhNav [data-k]').forEach(function(b){b.classList.remove('on')})}
  try{window.scrollTo(0,0)}catch(e){}sync()}
var lastScr='';
function sync(){
  var on=$('#fbapp>.screen.on'),id=on?on.id:'';
  document.body.classList.toggle('fh-home',id==='scr-home');
  var big=$('#fhBig');if(big)big.classList.toggle('on',id==='scr-fuku');
  var tk=$('#scr-home .tick');if(tk&&!tk.__fh){tk.__fh=1;tk.style.cursor='pointer';tk.setAttribute('role','link');tk.title='みんなの実績を見る';tk.addEventListener('click',function(){window.open(OC,'_blank','noopener')})}
  var tp=$('#fhTop'),kp=$('#scr-home .kp-row');if(tp&&kp&&kp.parentNode!==tp)tp.appendChild(kp);
  var st=$('#fhStamp span');if(st&&st.textContent!==days())st.textContent=days();
  var kb=$('.kc-card b'),bub=$('#fhBub');
  if(bub){var t=kb?kb.textContent.trim():'今日は何して稼ぐ？';var hasK=!!$('.kc-card [data-k=cont]');var html=(hasK&&kb?'<small>館長より</small>':'')+(t||'今日は何して稼ぐ？');if(bub.innerHTML!==html){bub.innerHTML=html;bub.onclick=function(){hit('.kc-card [data-k=cont]')||go('fuku')}}}
}
var t=0,iv=setInterval(function(){try{if(document.body.classList.contains('nh-on')&&build()){clearInterval(iv)}else if(++t>160)clearInterval(iv)}catch(e){clearInterval(iv);try{console.log('fh',e)}catch(_){}}},250);
})();

/* 物販：「出品する」ボタン → スプレッドシートから選ぶ出品画面を図書館の中で開く */
(function(){
var CS='#fhSellBtn{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0 4px;border:0;border-radius:20px;padding:12px 14px;background:linear-gradient(120deg,#FF6B5C,#E0402C);box-shadow:0 5px 0 #A3281A;color:#fff;font:inherit;font-weight:900;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}#fhSellBtn:active{transform:translateY(4px);box-shadow:none}#fhSellBtn i{font-style:normal;font-size:30px;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.22);display:grid;place-items:center;flex:none}#fhSellBtn b{display:block;font-size:20px;line-height:1.25}#fhSellBtn small{display:block;font-size:12px;font-weight:800;opacity:.95}'+
'#fhSell{position:fixed;inset:0;z-index:2147483000;background:#CBE9F8;display:none;flex-direction:column}#fhSell.on{display:flex}#fhSell .bar{flex:none;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 6px) 10px 6px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.1);font-family:inherit;font-weight:900;color:#4A3622}#fhSell .bar button{min-width:44px;height:44px;border:0;border-radius:22px;background:#F2EAD6;font:inherit;font-weight:900;color:#4A3622;padding:0 14px;cursor:pointer}#fhSell iframe{flex:1;width:100%;border:0;background:#CBE9F8}';
function open(){var o=document.getElementById('fhSell');if(!o){var st=document.createElement('style');st.textContent=CS;document.head.appendChild(st);o=document.createElement('div');o.id='fhSell';o.innerHTML='<div class="bar"><button type="button">‹ 物販に戻る</button><span>スプレッドシートから出品</span></div><iframe title="出品" allow="clipboard-write; clipboard-read"></iframe>';document.body.appendChild(o);o.querySelector('button').onclick=function(){o.classList.remove('on')}}
  var f=o.querySelector('iframe');if(!f.src)f.src='/push/sell/?in=1';o.classList.add('on')}
window.fbSellOpen=open;
function put(){var bp=document.getElementById('bp-top');if(!bp||document.getElementById('fhSellBtn')){return}
  if(!document.getElementById('fh-sell-css')){var st=document.createElement('style');st.id='fh-sell-css';st.textContent=CS;document.head.appendChild(st)}
  var b=document.createElement('button');b.type='button';b.id='fhSellBtn';b.innerHTML='<i>📦</i><span><b>出品する</b><small>スプレッドシートから選ぶだけ・写真と説明文つき</small></span>';b.onclick=open;bp.insertBefore(b,bp.firstChild)}
var mo=null;setInterval(function(){var bp=document.getElementById('bp-top');if(bp&&!bp.__fh){bp.__fh=1;mo=new MutationObserver(put);mo.observe(bp,{childList:true})}put()},800);
})();
