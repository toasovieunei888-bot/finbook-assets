/* ホーム画面のアプリから開くと、ブックマークが使えない小窓（アプリ内ブラウザ）で開いてしまう。iPhoneは x-safari- を付けると本物のSafariで開く */
function LSTU(){var u='https://jp.mercari.com/mypage/listings';try{var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);var sa=navigator.standalone||matchMedia('(display-mode: standalone)').matches;if(ios&&sa)return 'x-safari-'+u}catch(e){}return u}
/*! hub.js おかねの図書館：モンスト型のホーム（真ん中に「副業」、押すと副業をえらぶ画面）。元の部品はそのまま呼び出す */
(function(){
if(window.__fbhub)return;window.__fbhub=1;
if(/[?&]oldhub=1/.test(location.search))return;
/* 組み立てが終わるまで元のホームを見せない（開いた瞬間にズレないように） */
var pre=document.createElement('style');pre.id='fh-pre';pre.textContent='body.nh-on:not(.fh-ready) #scr-home,body.nh-on:not(.fh-ready) #nhNav{visibility:hidden!important}';(document.head||document.documentElement).appendChild(pre);
function ready(){document.body&&document.body.classList.add('fh-ready')}setTimeout(ready,4000);
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function src(e){return e?(e.currentSrc||e.src||''):''}
function bg(e){var m=e&&getComputedStyle(e).backgroundImage.match(/url\("?(.*?)"?\)/);return m?m[1]:''}
function hit(s){var e=$(s);if(e){e.click();return true}return false}
var B='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/';
var CH={poi:B+'6b24aaa2e369e7862aa749b6_fbh-penguin.webp',kotei:B+'6b24aaa2696957f9cb578d0b_fbh-alpaca.webp',buppan:B+'6b24aaa21397ff97f465b501_fbh-tanuki.webp',repair:B+'6b24aaa21dd5906e40b29233_fbh-cow.webp',trade:B+'6b24aaa28d17e5d382e7cee8_fbh-otter.webp'};
var OWLB=B+'6b24aaa28bf72b2e55b67e33_fbh-owl.webp';
var CSS=`
body.fh.nh-on #scr-home #nhome,body.fh.nh-on #scr-home .kc-card,body.fh.nh-on #scr-home #nhField{display:none!important}
body.fh.nh-on #scr-home #fhTop{order:-30!important}body.fh.nh-on #scr-home>.tick{order:-29!important}body.fh.nh-on #scr-home #fhStage{order:-28!important}body.fh.nh-on #scr-home #fhRow{order:-27!important}
body.fh #scr-home{padding-bottom:210px!important}
body.fh.fh-home{background:#2E96E2 url(/push/hub/bg-home.webp) center bottom/cover no-repeat!important}
body.fh.fh-fuku{background:#8FCDE8 url(/push/hub/bg-fuku.webp) center/cover no-repeat!important}
@media (min-width:600px){body.fh.fh-home{background:#3A9634 url(/push/hub/bg-wide.webp) center bottom/cover no-repeat!important}}
body.fh.fh-home .bgfx,body.fh.fh-fuku .bgfx{display:none!important}
html.fh-lock,html.fh-lock body{overflow:hidden!important;overscroll-behavior:none}
html.fh-lock .nh-sc{overflow:hidden!important}
html.fh-lock body.fh-home #scr-home{height:var(--fhH)!important;min-height:0!important;padding-bottom:0!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;gap:6px!important;box-sizing:border-box!important}
html.fh-lock body.fh-home #scr-home>*{margin-top:0!important;margin-bottom:0!important;flex:none}
html.fh-lock body.fh-home #scr-home>div:not([id]):not([class]){display:none!important}
html.fh-lock body.fh-home #fhStage{flex:1 1 0!important;height:auto!important;min-height:0!important}
body.fh-short #scr-home>.tick{display:none!important}
#fhTop{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0}
#fhTop>#introMini{grid-column:1/-1;margin:0!important;padding:6px 8px!important;min-height:0!important;gap:10px!important}
#fhTop.one>.kp-row{grid-column:1/-1}
#fhTop #introMini .ic-th{width:96px!important;height:58px!important;min-height:0!important;flex:none!important}
#fhTop #introMini .ic-th img{width:100%!important;height:100%!important;object-fit:cover!important}
#fhTop #introMini small{display:none!important}#fhTop #introMini b{font-size:15px!important;line-height:1.25!important}
#fhTop #introMini .ic-tag{font-size:11px!important}
#fhTop>.kp-row,#fhTop>#nhLine{margin:0!important;min-width:0;padding:6px 6px 6px 10px!important;gap:6px!important;min-height:0!important;box-sizing:border-box}
#fhTop>.kp-row>span{font-size:0!important;white-space:nowrap}#fhTop>.kp-row>span:before{content:'🔔 通知';font-size:14px;font-weight:900}
#fhTop>.kp-row small{display:none!important}
#fhTop>.kp-row button,#fhTop>#nhLine a{padding:7px 10px!important;font-size:12px!important;white-space:nowrap;min-height:0!important;line-height:1.2!important}
#fhTop>#introMini{order:1!important}#fhTop>.kp-row{order:2!important}#fhTop>#nhLine{order:3!important;display:flex;align-items:center}
#fhTop>#nhLine>div{flex:1 1 auto!important;min-width:0!important;overflow:hidden}
#fhTop>#nhLine img,#fhTop>#nhLine p{display:none!important}
#fhTop>#nhLine b{font-size:0!important;white-space:nowrap}#fhTop>#nhLine b:before{content:'公式LINE';font-size:14px;font-weight:900}
#fhTop>#nhLine a,#fhTop>.kp-row button{flex:none!important}
#fhTop>#nhLine button{padding:0 2px!important;font-size:14px!important;min-width:0!important;width:auto!important}
#fhStage{position:relative;display:flex;flex-direction:column;align-items:center;margin:0 0 0 -16px!important;width:calc(100% + 32px)!important;max-width:none!important;align-self:stretch;box-sizing:border-box;height:330px;min-height:0}
#fhBub{position:relative;flex:none;max-width:86%;margin-top:2px;background:#fff;border-radius:18px;padding:7px 16px;font:inherit;font-size:16px;font-weight:900;color:#4A3622;border:0;box-shadow:0 3px 8px rgba(0,0,0,.15);line-height:1.35;text-align:center;cursor:pointer;z-index:3}
#fhBub:after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-9px;border:9px solid transparent;border-bottom:0;border-top-color:#fff}
#fhBub small{display:block;font-size:12px;color:#E06A2C}
#fhStage .sb{position:relative;flex:1 1 0;min-height:0;width:100%}
#fhStage .bx{position:absolute;left:50%;bottom:0;width:400px;height:290px;margin-left:-200px;transform-origin:50% 100%;transform:scale(var(--s,1))}
#fhStage .pl{position:absolute;left:44px;right:44px;bottom:16px;height:84px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#F6F1E2,#D8CDB0 72%);box-shadow:0 12px 0 #AE9D7E,0 20px 26px rgba(40,60,20,.3)}
#fhStage img{position:absolute;filter:drop-shadow(0 6px 5px rgba(0,0,0,.25));pointer-events:none}
#fhStage .ow{left:50%;bottom:40px;width:220px;margin-left:-110px;filter:drop-shadow(0 10px 8px rgba(0,0,0,.28));animation:fhBob 2.6s ease-in-out infinite}
#fhStage .a1{animation:fhBob 2.2s ease-in-out .4s infinite}#fhStage .a2{animation:fhBob 2.4s ease-in-out .9s infinite}
@keyframes fhBob{50%{transform:translateY(-7px)}}
@media (prefers-reduced-motion:reduce){#fhStage img{animation:none!important}}
#fhRow{display:flex;gap:4px;justify-content:space-between;align-items:center;margin:0;padding:6px 10px 12px;border-radius:40px;background:rgba(255,255,255,.55)}
#fhRow button{flex:none;width:62px;border:0;background:none;padding:0;font:inherit;font-size:11px;font-weight:800;color:#fff;display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer;position:relative}
#fhRow i{width:54px;height:54px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 3px 0 rgba(0,0,0,.1)}
#fhRow img{width:40px;height:40px}
#fhRow span{margin-top:-7px;background:#4A3622;border-radius:8px;padding:0 6px;white-space:nowrap;position:relative}
body.fh-short #fhRow .ln:after{content:'!';position:absolute;top:-2px;right:2px;width:20px;height:20px;border-radius:50%;background:#E0402C;border:2px solid #fff;color:#fff;font-size:12px;font-weight:900;display:grid;place-items:center}
#nhNav #fhSide{position:absolute;left:0;right:0;bottom:calc(100% + 10px);height:84px;pointer-events:none;z-index:61}
#nhNav #fhSide button{all:unset;box-sizing:border-box;pointer-events:auto;font-family:'M PLUS Rounded 1c',sans-serif;text-align:center;position:absolute;bottom:0;width:calc(50% - 82px);max-width:150px;height:80px;border:0;border-radius:22px;color:#fff;font:inherit;font-size:16px;font-weight:900;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#nhNav #fhSide button img{width:32px;height:32px}
#nhNav #fhSide small{font-size:11px;background:rgba(0,0,0,.18);border-radius:8px;padding:0 6px;margin-top:2px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
#nhNav #fhSide .l{left:8px;background:linear-gradient(#5BC2F5,#1C8BD8);box-shadow:0 6px 0 #0F5E99}
#nhNav #fhSide .r{right:8px;background:linear-gradient(#FFC060,#F08A24);box-shadow:0 6px 0 #B45A0A}
#nhNav #fhSide button:active,#nhNav #fhBig:active{transform:translateY(4px)}
body:not(.fh-home) #nhNav #fhSide{display:none}
#nhNav #fhBig{all:unset;box-sizing:border-box;font-family:'M PLUS Rounded 1c',sans-serif;position:absolute;left:50%;bottom:18px;width:140px;height:140px;margin-left:-70px;border-radius:50%;border:6px solid #fff;background:radial-gradient(circle at 50% 35%,#7EE08A,#2F8A36 70%);box-shadow:0 0 0 4px #2F8A36,0 8px 16px rgba(0,0,0,.32);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 0 14px;font:inherit;color:#fff;cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent}
#nhNav #fhBig img{position:absolute;top:-30px;width:88px;filter:drop-shadow(0 5px 4px rgba(0,0,0,.3));pointer-events:none}
#nhNav #fhBig b{font-size:31px;font-weight:900;letter-spacing:2px;text-shadow:0 3px 0 #1B5E22;line-height:1.1}
#nhNav #fhBig small{font-size:12px;font-weight:800;background:#1B5E22;border-radius:10px;padding:1px 9px;margin-top:3px}
#nhNav #fhBig em{position:absolute;right:8px;top:10px;width:26px;height:26px;border-radius:50%;background:#E0402C;border:2px solid #fff;font-style:normal;font-weight:900;font-size:15px;display:grid;place-items:center}
body:not(.fh-home) #nhNav #fhBig{width:104px;height:104px;margin-left:-52px;bottom:30px;border-width:5px;padding-bottom:10px}
body:not(.fh-home) #nhNav #fhBig img{width:56px!important;top:-26px}body:not(.fh-home) #nhNav #fhBig b{font-size:22px}body:not(.fh-home) #nhNav #fhBig small,body:not(.fh-home) #nhNav #fhBig em{display:none}
body.fh #nhNav{overflow:visible;grid-template-columns:1fr 1fr 140px 1fr 1fr!important}
body.fh #nhNav .fh-gap{visibility:hidden}
body.fh #nhNav button[data-k=learn]{background:#E1F4D8!important;border-radius:16px;color:#1B6E2A!important;box-shadow:inset 0 0 0 2px #8CCB6A}
#scr-fuku{padding:8px 14px 220px!important;min-height:100%;box-sizing:border-box}
html.fh-lock #scr-fuku.on{height:var(--fhH)!important;min-height:0!important;padding:8px 14px 0!important;overflow:hidden!important}
#fhHub{font-family:'M PLUS Rounded 1c',sans-serif;font-weight:800;color:#4A3622;display:flex;flex-direction:column;gap:8px;height:100%}
#fhHub>*{flex:none}
#fhHub .fhd{display:flex;align-items:center;gap:8px;margin:0;padding:0;background:none;box-shadow:none}
#fhHub .bk{width:44px;height:44px;flex:none;border-radius:50%;border:0;background:#fff;font:inherit;font-size:24px;box-shadow:0 3px 0 rgba(0,0,0,.12);cursor:pointer;color:#4A3622}
#fhHub h2{margin:0;padding:0;background:none;flex:1;text-align:left;font-size:23px;font-weight:900;color:#fff!important;white-space:nowrap;letter-spacing:.03em;-webkit-text-stroke:0;text-shadow:0 2px 0 #145C99,2px 0 0 #145C99,-2px 0 0 #145C99,0 -2px 0 #145C99,0 4px 6px rgba(0,0,0,.25)}
#fhGoalPill{display:flex!important;align-items:center;gap:6px;background:#fff!important;border-radius:16px;padding:8px 12px!important;font-size:13px;font-weight:900;color:#4A3622;box-shadow:0 3px 0 rgba(0,0,0,.12);cursor:pointer;white-space:nowrap;overflow:hidden}#fhGoalPill em{font-style:normal;font-size:10.5px;color:#fff;background:#2A72C4;border-radius:8px;padding:1px 6px}#fhGoalPill b{color:#E06A2C}#fhGoalPill .gm{margin-left:auto;font-size:11.5px;color:#2A72C4;background:#E8F3FC;border-radius:10px;padding:3px 8px}
#fhHub .p2{margin-left:auto;display:flex;gap:6px}#fhHub .bt{display:none!important}
body.fh-hs #fhHub .p2{display:flex}body.fh-hs #fhHub .bt{display:none}
#fhHub .p2 button{border:0;border-radius:16px;background:linear-gradient(#5BC2F5,#1C8BD8);box-shadow:0 3px 0 #0F5E99;color:#fff;font:inherit;font-weight:900;font-size:12px;padding:4px 9px 4px 5px;display:flex;align-items:center;gap:3px;cursor:pointer;white-space:nowrap}
#fhHub .p2 img{width:24px;height:24px}
#fhHub .vid{display:grid;grid-template-columns:136px 1fr;align-items:center;width:100%;border:0;padding:0;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 5px 0 #8FC7E2;text-align:left;font:inherit;color:inherit;cursor:pointer}
#fhHub .vid span:first-child{position:relative;height:86px;display:block}
#fhHub .vid span:first-child img{width:100%;height:100%;object-fit:cover;display:block}
#fhHub .vid span:first-child i{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:rgba(255,212,92,.95);border:3px solid #fff;display:grid;place-items:center;font-style:normal;font-size:17px}
#fhHub .vid span+span{padding:6px 10px;display:block;line-height:1.3}#fhHub .vid small{display:block;font-size:12px;color:#E06A2C}#fhHub .vid b{font-size:17px;font-weight:900}#fhHub .vid em{display:block;font-style:normal;font-size:11px;color:#7A6648}
#fhMap{position:relative;height:400px;margin:0}
html.fh-lock #fhMap{flex:1 1 0;height:auto;min-height:0}
#fhMap .mb{position:absolute;left:50%;top:50%;width:430px;height:560px;margin:-280px 0 0 -215px;transform:scale(var(--s,1))}
#fhMap .rg{position:absolute;left:15px;top:312px;width:400px;height:150px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.95),rgba(170,235,255,.6) 55%,rgba(255,255,255,0) 72%)}
#fhMap .rg2{position:absolute;left:65px;top:336px;width:300px;height:104px;border-radius:50%;border:4px solid rgba(255,255,255,.9);box-sizing:border-box}
#fhMap button{position:absolute;width:150px;border:0;background:none;padding:0;font:inherit;color:inherit;display:flex;flex-direction:column;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#fhMap .pic{width:118px;height:96px;box-sizing:border-box;border-radius:24px;border:4px solid #fff;background:var(--b) center/cover;position:relative;box-shadow:0 6px 0 var(--d),0 10px 14px rgba(0,0,0,.25);display:block}
#fhMap .pic img{position:absolute;right:-16px;bottom:-6px;height:98px;filter:drop-shadow(0 4px 3px rgba(0,0,0,.3))}
#fhMap .nm{margin-top:-10px;position:relative;background:var(--c);color:#fff;font-weight:900;font-size:19px;padding:3px 14px;border-radius:12px;border:3px solid #fff;box-shadow:0 3px 0 var(--d);white-space:nowrap}
#fhMap .nm.lg{font-size:16px;padding:3px 10px}#fhMap .m .nm.lg{font-size:19px}#fhMap .ds{margin-top:4px;max-width:190px;white-space:nowrap;background:#fff;border-radius:10px;padding:2px 8px;font-size:11px;font-weight:900;line-height:1.35;text-align:center;color:#4A3622;box-shadow:0 2px 0 rgba(0,0,0,.12)}#fhMap .yy{margin-top:3px;font-size:12px;font-weight:900;white-space:nowrap;color:#fff;text-shadow:0 1px 0 var(--d),0 0 4px var(--d)}
#fhMap .tg{position:absolute;top:-30px;left:50%;transform:translateX(-50%);background:#fff;border:2px solid var(--t);color:var(--t);border-radius:12px;padding:2px 10px;font-size:13px;font-style:normal;white-space:nowrap;z-index:2}
#fhMap .tg:after{content:'';position:absolute;left:50%;bottom:-8px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:var(--t)}
#fhMap .m{z-index:2}#fhMap .m .pic{width:158px;height:126px}#fhMap .m .pic img{height:132px}#fhMap .m .nm{font-size:23px}#fhMap .m .tg{top:-34px;font-size:14px}
#fhMap button:active .pic{transform:translateY(4px);box-shadow:0 2px 0 var(--d)}
#fhHub .bt{display:flex;justify-content:center;gap:150px;margin:0 0 4px}
#fhHub .bt button{width:84px;height:84px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 50% 35%,#6BCFF7,#1C8BD8);box-shadow:0 0 0 3px #1C8BD8,0 6px 10px rgba(0,0,0,.25);color:#fff;font:inherit;font-size:13px;font-weight:900;line-height:1.15;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}
#fhHub .bt img{width:32px;height:32px}
#fhHub .nt{text-align:center;font-size:10px;color:#2B5F7A;margin:0}
#fhBox{display:none}

/* 濃い見た目（v2） */
#fhTop>#introMini{background:#fff!important;border-radius:20px!important;box-shadow:0 5px 0 #2C7DB8,0 8px 14px rgba(0,40,80,.25)!important;border:0!important}
#fhTop>.kp-row{background:linear-gradient(#4FA3F0,#2A72C4)!important;box-shadow:0 5px 0 #174C8C!important;border:0!important;border-radius:18px!important;color:#fff!important;height:52px;align-items:center!important}
#fhTop>.kp-row>span:before{color:#fff}
#fhTop>.kp-row button{background:#fff!important;color:#2A72C4!important;border:0!important;border-radius:14px!important;box-shadow:none!important}
#fhTop>#nhLine{background:linear-gradient(#2FD86F,#06A848)!important;box-shadow:0 5px 0 #047A33!important;border:0!important;border-radius:18px!important;height:52px}
#fhTop>#nhLine b:before{color:#fff}
#fhTop>#nhLine a{background:#fff!important;color:#06A848!important;box-shadow:none!important;border:0!important;border-radius:14px!important}
#fhTop>#nhLine button{color:#fff!important;background:none!important;border:0!important;box-shadow:none!important}
#scr-home>.tick{background:rgba(40,25,10,.58)!important;border:0!important;box-shadow:none!important;border-radius:18px!important;color:#fff!important}
#scr-home>.tick .win,#scr-home>.tick .tr{color:#fff!important}#scr-home>.tick .tr b{color:#FFD45C!important}
#scr-home>.tick .lb{background:#F2733A!important;color:#fff!important}
#fhBub{display:flex!important;flex-direction:column;align-items:center;gap:6px;padding:8px 12px 10px!important;border-radius:22px!important;max-width:calc(100% - 160px)!important;box-shadow:0 5px 0 rgba(0,0,0,.12),0 8px 14px rgba(0,0,0,.2)!important;text-align:left!important}
#fhBub:after{border-width:11px!important;bottom:-11px!important;margin-left:-11px!important}
#fhBub .tx{display:block;min-width:0;text-align:center}
#fhBub .tc{display:inline-block;color:#fff;font-size:12px;border-radius:10px;padding:1px 9px;margin-bottom:2px;background:var(--tc,#E06A2C)}
#fhBub .tx b{display:block;font-size:15px;font-weight:900;line-height:1.3}
#fhBub .go{flex:none;background:linear-gradient(#45B84E,#2F8A36);color:#fff;border-radius:16px;padding:9px 10px;font-size:13px;font-weight:900;box-shadow:0 4px 0 #1B5E22;white-space:nowrap}
#fhStage .bx{height:300px}
#fhStage .pl{left:50px;right:50px;bottom:18px;height:90px;background:radial-gradient(ellipse at 50% 35%,#FFF6DC,#E3C98E 70%)!important;box-shadow:0 12px 0 #A8854A,0 24px 30px rgba(0,40,0,.45)!important}
#fhStage .ow{width:236px;margin-left:-118px;bottom:44px}
#fhStage .col{position:absolute;top:var(--ct,4px);width:72px;display:flex;flex-direction:column;align-items:center;gap:10px;z-index:4;transform-origin:50% 0;transform:scale(var(--cs,1))}
#fhStage .col.l{left:6px}#fhStage .col.r{right:6px}
#fhStage .col button{all:unset;cursor:pointer;width:72px;display:flex;flex-direction:column;align-items:center;font-family:inherit;-webkit-tap-highlight-color:transparent}
#fhStage .col i{width:54px;height:54px;border-radius:17px;background:linear-gradient(#fff,#F1E8D2);display:grid;place-items:center;box-shadow:0 4px 0 #C9B27E,0 6px 10px rgba(0,0,0,.22);border:3px solid #fff;position:relative;box-sizing:border-box}
#fhStage .col img{position:static!important;width:36px;height:36px;filter:none!important;animation:none!important}
#fhStage .col span{margin-top:-8px;background:#4A3622;color:#fff;font-size:10px;letter-spacing:-.2px;font-weight:800;border-radius:8px;padding:1px 6px;white-space:nowrap;position:relative}
#fhStage .col button:active i{transform:translateY(3px)}
#fhStage .col .ln{display:none}#fhTop.one~#fhStage .col .ln{display:flex}
#fhRow{display:none!important}
/* お知らせなどのシートを開いている間は、下のメニューと左右・副業ボタンを隠す（シートが下に隠れないように） */
body:has(.sheet.on) #nhNav,body:has(#smSheet.on) #nhNav,body:has(.km-ov.on) #nhNav,body:has(#kc.on) #nhNav,body:has(#kp.on) #nhNav,body.fh-sheet #nhNav{visibility:hidden!important}
body:has(.sheet.on) #nhNav *,body:has(#smSheet.on) #nhNav *,body:has(.km-ov.on) #nhNav *,body:has(#kc.on) #nhNav *,body:has(#kp.on) #nhNav *,body.fh-sheet #nhNav *{visibility:hidden!important}
body.fh.fh-home #fbapp>.hd,body.fh.fh-fuku #fbapp>.hd{background:transparent!important;box-shadow:none!important;border-color:transparent!important}
html.fh-hh{background:#2E96E2!important}html.fh-ff{background:#3C9BDA!important}
#nhNav #fhBig img{top:-40px;width:72px!important;height:auto!important;max-height:none!important;object-fit:contain!important}
#nhNav #fhSide button img,#fhHub .bt img,#fhHub .p2 img{object-fit:contain!important}
#fhStage .bx{bottom:36px}
#fhTop>.kp-row .sw{width:54px!important;height:30px!important;min-height:30px!important;padding:0!important;border-radius:99px!important;background:#6BD45F!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.9)!important;position:relative!important;flex:none!important}
#fhTop>.kp-row .sw:after{top:3px!important;right:3px!important;width:24px!important;height:24px!important}
#fhTop>.kp-row:has(.sw)>span:before{content:'🔔 通知オン'}
@media (max-width:419px){#fhBub .tx b{font-size:14px!important}#fhBub{padding-left:8px!important;padding-right:8px!important}#fhRow{padding:6px 6px 12px;gap:2px}#fhRow button{width:58px;font-size:10px}#fhRow i{width:50px;height:50px}#fhRow img{width:36px;height:36px}#fhRow span{padding:0 4px}#fhTop>.kp-row button,#fhTop>#nhLine a{padding:6px 8px!important}#fhHub .bt{gap:130px}}
@media (max-width:374px){#nhNav #fhSide button{font-size:14px}#nhNav #fhBig{width:132px;height:132px;margin-left:-66px}#nhNav #fhBig b{font-size:27px}}
`;
var NODES=[['poi','お小遣い作り','毎月1.5〜2万円','#2F8A36','#1B5E22','penguin','★ まずはここから','#E0402C','m','申しこむだけで、もらえる'],['kotei','固定費見直し','毎月3千〜2万円浮く','#E99A1E','#A87400','alpaca','','','','スマホ代などが安くなる'],['buppan','かんたん物販','月5千〜10万円','#2A72C4','#174C8C','tanuki','スマホだけ','#2A72C4','','メルカリに出すだけ'],['repair','ブランド品なおし','月数万〜数十万円','#7A49BF','#4A277D','cow','','','','バッグを直して高く売る'],['trade','おかねを育てる','まずは無料相談','#C8402F','#8E2417','otter','無料Zoom','#C8402F','','投資をZoomで教わる'],['biz','初めてのビジネス','無料相談・1時間','#E0559A','#A3306B','zebra','','','','（ゼロから一緒に事業を考える）']];
var POS={poi:'left:136px;top:198px',kotei:'left:12px;top:30px',buppan:'right:12px;top:30px',repair:'left:4px;top:272px',trade:'right:4px;top:272px',biz:'left:140px;top:400px'};
function img(k){var t=$('#nhome [data-nh='+k+']');return{tile:bg(t),ch:CH[k]||src(t&&$('img.a',t))}}
function mini(k){var b=$('#nhome [data-nh='+k+'] img');return src(b)}
function navImg(k){return src($('#nhNav [data-k='+k+'] img'))}
function lineUrl(){var a=$('#nhLine a');return a?a.href:'https://lin.ee/N3bt3gB'}
var OWL=OWLB;
var OC='https://line.me/ti/g2/L7w_jCfRmJo83RhsmRSwkKOkuwMXG3-yN39kQQ'; /* オープンチャット「おかねの図書館【実績・情報シェア】」 */
function build(){
  var h=$('#scr-home'),nh=$('#nhome'),nav=$('#nhNav');if(!h||!nh||!nav||$('#fhStage'))return false;
  var st=document.createElement('style');st.id='fh-css';st.textContent=CSS;document.head.appendChild(st);
  /* 上：動画 → 通知・LINE（横並び） */
  var top=el('div');top.id='fhTop';
  var im=$('#introMini'),kp=$('.kp-row',h),ln=$('#nhLine');
  if(im)top.appendChild(im);if(kp)top.appendChild(kp);if(ln)top.appendChild(ln);
  h.insertBefore(top,h.firstChild);
  /* 舞台（大きいフクロウ＋4匹） */
  var I={};NODES.forEach(function(n){I[n[0]]=img(n[0])});I.biz={tile:'radial-gradient(circle at 70% 20%,#FFFBE0,#FFE27A 40%,#FFC93C 80%)',ch:'https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6a70262a6d2fe099771978d4_16.png'};
  var s=el('div');s.id='fhStage';
  s.innerHTML='<button type="button" id="fhBub"></button><div class="sb"><div class="bx"><div class="pl"></div>'+
   '<img class="a2" alt="" src="'+I.buppan.ch+'" style="left:34px;bottom:98px;width:84px">'+
   '<img class="a1" alt="" src="'+I.kotei.ch+'" style="right:34px;bottom:100px;width:86px">'+
   '<img class="ow" alt="" src="'+OWL+'">'+
   '<img class="a1" alt="" src="'+I.poi.ch+'" style="left:12px;bottom:28px;width:94px">'+
   '<img class="a2" alt="" src="'+I.repair.ch+'" style="right:12px;bottom:28px;width:90px">'+
   '</div></div><div class="col l"></div><div class="col r"></div>';
  top.after(s);
  /* 小さいボタンの列 */
  var r=el('div');r.id='fhRow';var CL=$('.col.l',s),CR=$('.col.r',s);
  function rb(p,i,t,f){var b=el('button','','<i><img alt="" src="'+i+'"></i><span>'+t+'</span>');b.type='button';b.onclick=f;p.appendChild(b);return b}
  var stamp=rb(CL,mini('stamp'),days(),function(){hit('#smOpen')});stamp.id='fhStamp';
  rb(CL,mini('ref')||mini('gift'),'友だち紹介',function(){var a=$('#scr-home>.ref');if(a&&a.href)location.href=a.href});
  var nwb=rb(CL,'/push/hub/news.png','経済ニュース',function(){if(window.fbNews)window.fbNews()});nwb.id='fhNewsBtn';
  rb(CR,mini('quiz'),'AI診断',function(){if(window.fbGoalStart)window.fbGoalStart(2);else hit('#kmap [data-a=quiz]')});
  rb(CR,'/push/hub/trophy.png','みんなの実績',function(){window.open(OC,'_blank','noopener')});
  rb(CR,mini('line'),'公式LINE',function(){window.open(lineUrl(),'_blank','noopener')}).className='ln';
  s.after(r);
  /* 左右と真ん中（下のメニューの上） */
  var sd=el('div','','<button type="button" class="l"><img alt="" src="'+OWL+'">館長に相談<small id="fhKc">いつでも話せる</small></button><button type="button" class="r"><img alt="" src="'+navImg('mile')+'">マイル<small>ランキング</small></button>');sd.id='fhSide';
  sd.querySelector('.l').onclick=function(){hit('.kc-card [data-k=cont]')||hit('.kc-card [data-k=again]')};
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
  var qi=mini('quiz');
  sc.innerHTML='<div id="fhHub"><div class="fhd"><button type="button" class="bk" data-f="home" aria-label="ホームに戻る">‹</button><h2>副業をえらぶ</h2><span class="p2"><button type="button" data-f="quiz"><img alt="" src="'+qi+'">AI診断</button><button type="button" data-f="kancho"><img alt="" src="'+OWL+'">館長</button></span></div>'+
   '<button type="button" class="vid" data-f="movie"><span><img alt="" src="'+th+'"><i>▶</i></span><span><small>🎬 まずはこの動画（約2分）</small><b>どの副業が<br>自分に合う？</b><em>見たら、下から1つ選ぶだけ</em></span></button>'+
   '<div id="fhBox"></div><div id="fhMap"><div class="mb"><div class="rg"></div><div class="rg2"></div>'+NODES.map(function(n){var x=I[n[0]];return '<button type="button" data-f="'+n[0]+'" class="'+n[8]+'" style="'+POS[n[0]]+';--c:'+n[3]+';--d:'+n[4]+';--b:'+(/gradient/.test(x.tile)?x.tile:'url('+x.tile+')')+';--t:'+(n[7]||n[3])+'">'+(n[6]?'<em class="tg">'+n[6]+'</em>':'')+'<span class="pic"><img alt="" src="'+x.ch+'"></span><span class="nm'+(n[1].length>6?' lg':'')+'">'+n[1]+'</span><span class="ds">'+n[9]+'</span><span class="yy">'+n[2]+'</span></button>'}).join('')+'</div></div>'+
   '<div class="bt"><button type="button" data-f="quiz"><img alt="" src="'+qi+'">AI診断で<br>選ぶ</button><button type="button" data-f="kancho"><img alt="" src="'+OWL+'">館長に<br>聞く</button></div>'+
   '<div class="nt">金額は目安です。収入を保証するものではありません</div></div>';
  app.appendChild(sc);
  sc.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;var f=b.getAttribute('data-f');
    if(f==='home')return go('home');
    if(f==='movie'){playIntro(sc);return}
    if(f==='biz'){if(window.fbOpenBiz)window.fbOpenBiz();return}
    if(f==='quiz'){if(window.fbGoalStart){window.fbGoalStart(2);return}go('home');setTimeout(function(){hit('#kmap [data-a=redo]')||hit('#kmap [data-a=quiz]')||hit('#kmap [data-a=start]')},60);return}
    if(f==='kancho'){go('home');setTimeout(function(){hit('.kc-card [data-k=again]')||hit('.kc-card [data-k=cont]')},60);return}
    hit('#nhome [data-nh='+f+']')||hit('#kmap [data-a=open][data-id='+f+']');
  });
  document.body.classList.add('fh');
  window.addEventListener('resize',layout);
  sync();setInterval(sync,700);
  if(window.MutationObserver){var mo=new MutationObserver(function(){sync();layout()});$$('#fbapp>.screen').forEach(function(x){mo.observe(x,{attributes:true,attributeFilter:['class']})})}
  /* 画像が読めたら位置を決め直して、それから見せる */
  var imgs=$$('#fhStage img,#nhNav #fhBig img'),left=imgs.length,done=false;function fin(){if(done)return;done=true;sync();requestAnimationFrame(function(){sync();ready()})}
  imgs.forEach(function(im){if(im.complete)--left;else im.addEventListener('load',function(){if(--left<=0)fin()},{once:true}),im.addEventListener('error',function(){if(--left<=0)fin()},{once:true})});if(left<=0)fin();setTimeout(fin,1500);
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){layout()});ro.observe($('#fhStage'))}
  return true;
}
function playIntro(sc){if(typeof window.fbPlayIntro==='function'){go('home');document.documentElement.classList.remove('fh-lock');window.fbPlayIntro();setTimeout(function(){var b=$('#introBox');if(b&&b.offsetHeight>20)b.scrollIntoView({block:'center',behavior:'smooth'})},250)}}
function days(){var d=$('#stkDays');var n=d?parseInt(d.textContent,10):0;return n>0?'連続'+n+'日':'スタンプ'}
function go(k){if(typeof window.showScr==='function'){window.showScr(k)}
  if(k==='fuku'){$$('#fbapp>.screen').forEach(function(s){s.classList.toggle('on',s.id==='scr-fuku')});$$('#nhNav [data-k]').forEach(function(b){b.classList.remove('on')})}
  try{window.scrollTo(0,0)}catch(e){}sync()}
/* 館長のひとこと：その人が進めている副業に合わせる */
var TC={'ポイ活':'#2F8A36','物販':'#2A72C4','リペア':'#7A49BF','トレード':'#C8402F'};
function pers(t){
  if(!t)return['','今日は何して稼ぐ？'];
  if(/申し込みの続き/.test(t))return['ポイ活','続き、やる？'];
  if(/ほかの案件/.test(t))return['ポイ活','ほかの案件も見てみる？'];
  if(/相場を見て|仕入れる品番|直して、売って/.test(t))return['リペア',t];
  if(/Zoom/.test(t))return['トレード',t];
  if(/^次は、/.test(t))return['物販',t];
  return['',t];
}
/* 1画面に収める（スクロールなし） */
var OURS={fhTop:1,fhStage:1,fhRow:1};
function extra(h){var c=h.children;for(var i=0;i<c.length;i++){var e=c[i];if(OURS[e.id]||e.classList.contains('tick')||(!e.id&&!e.className))continue;if(e.offsetHeight>0)return true}return false}
function layout(){
  var de=document.documentElement,b=document.body,on=$('#fbapp>.screen.on'),id=on?on.id:'';
  var game=window.innerHeight>=640&&((id==='scr-home'&&!extra(on))||id==='scr-fuku');
  if(!game){de.classList.remove('fh-lock')}
  else{
    if(!de.classList.contains('fh-lock')){de.classList.add('fh-lock');try{window.scrollTo(0,0)}catch(e){}var nsc=$('.nh-sc');if(nsc)nsc.scrollTop=0}
    var lim=id==='scr-home'?$('#fhSide'):$('#fhBig');
    if(lim){var H=Math.floor(lim.getBoundingClientRect().top-on.getBoundingClientRect().top-6);if(H>200)de.style.setProperty('--fhH',H+'px')}
  }
  if(id==='scr-home'){
    var sb=$('#fhStage .sb'),bx=$('#fhStage .bx');
    if(sb&&bx){
      if(game){b.classList.remove('fh-short');if(sb.clientHeight<210)b.classList.add('fh-short')}else b.classList.remove('fh-short');
      var s=Math.min(sb.clientWidth/380,(sb.clientHeight-36)/300,1.3);var bu=$('#fhBub'),stg=$('#fhStage');if(bu&&stg){stg.style.setProperty('--ct',bu.offsetTop+'px');stg.style.setProperty('--cs',Math.min(1,Math.max(.8,sb.clientHeight/300)).toFixed(3))}if(s>0)bx.style.setProperty('--s',s.toFixed(3));
    }
  }
  if(id==='scr-fuku'){
    var m=$('#fhMap'),mb=$('#fhMap .mb');
    if(m&&mb){
      if(game){b.classList.remove('fh-hs');if(m.clientHeight<330)b.classList.add('fh-hs')}else b.classList.remove('fh-hs');
      var s2=Math.min(m.clientWidth/430,m.clientHeight/560,1.15);if(s2>0)mb.style.setProperty('--s',s2.toFixed(3));
    }
  }
}
function sync(){
  var on=$('#fbapp>.screen.on'),id=on?on.id:'';
  document.body.classList.toggle('fh-home',id==='scr-home');document.body.classList.toggle('fh-sheet',!!$('.sheet.on,#smSheet.on,.km-ov.on,#kc.on,#kp.on'));document.body.classList.toggle('fh-fuku',id==='scr-fuku');document.documentElement.classList.toggle('fh-hh',id==='scr-home');document.documentElement.classList.toggle('fh-ff',id==='scr-fuku');
  var big=$('#fhBig');if(big)big.classList.toggle('on',id==='scr-fuku');
  var tk=$('#scr-home .tick');if(tk&&!tk.__fh){tk.__fh=1;tk.style.cursor='pointer';tk.setAttribute('role','link');tk.title='みんなの実績を見る';tk.addEventListener('click',function(){window.open(OC,'_blank','noopener')})}
  var tp=$('#fhTop'),kp=$('#scr-home .kp-row');if(tp&&kp&&kp.parentNode!==tp)tp.insertBefore(kp,$('#nhLine',tp));
  if(tp){var ln=$('#nhLine',tp);tp.classList.toggle('one',!ln||getComputedStyle(ln).display==='none')}
  var st=$('#fhStamp span');if(st&&st.textContent!==days())st.textContent=days();
  var kb=$('.kc-card b'),bub=$('#fhBub');
  var zc=window.__fhZero||0;
  if(bub&&zc>0){var zh='<span class="tx"><span class="tc" style="--tc:#E0402C">在庫ゼロ</span><b>'+zc+'件、出品を止めよう</b></span><span class="go" style="background:linear-gradient(#FF6B5C,#E0402C);box-shadow:0 4px 0 #A3281A">見る ▶</span>';if(bub.__h!==zh){bub.__h=zh;bub.innerHTML=zh;bub.onclick=function(){window.fbOpenZero&&window.fbOpenZero()}}var kz=$('#fhKc');if(kz&&kz.textContent!=='在庫ゼロ '+zc+'件')kz.textContent='在庫ゼロ '+zc+'件'}
  else if(bub){var hasK=!!$('.kc-card [data-k=cont]');var p=pers(kb?kb.textContent.trim():'');var lab=hasK&&kb&&p[0]?p[0]:'';
    var html='<span class="tx">'+(lab?'<span class="tc" style="--tc:'+TC[lab]+'">'+lab+'</span>':'<span class="tc">館長より</span>')+'<b>'+(hasK&&kb?p[1]:'今日は何して稼ぐ？')+'</b></span><span class="go">'+(hasK&&kb?'続きから ▶':'えらぶ ▶')+'</span>';
    if(bub.__h!==html){bub.__h=html;bub.innerHTML=html;bub.onclick=function(){hit('.kc-card [data-k=cont]')||go('fuku')}}
    var kc=$('#fhKc'),kt=lab?lab+'の続き':'いつでも話せる';if(kc&&kc.textContent!==kt)kc.textContent=kt}
  layout();
}
var t=0,iv=setInterval(function(){try{if(document.body.classList.contains('nh-on')&&build()){clearInterval(iv)}else if(++t>160)clearInterval(iv)}catch(e){clearInterval(iv);try{console.log('fh',e)}catch(_){}}},250);
})();

/* 物販：「出品する」ボタン → スプレッドシートから選ぶ出品画面を図書館の中で開く */
(function(){
var CS='#fhSellBtn{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0 4px;border:0;border-radius:20px;padding:12px 14px;background:linear-gradient(120deg,#FF6B5C,#E0402C);box-shadow:0 5px 0 #A3281A;color:#fff;font:inherit;font-weight:900;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}#fhSellBtn:active{transform:translateY(4px);box-shadow:none}#fhSellBtn i{font-style:normal;font-size:30px;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.22);display:grid;place-items:center;flex:none}#fhSellBtn b{display:block;font-size:20px;line-height:1.25}#fhSellBtn small{display:block;font-size:12px;font-weight:800;opacity:.95}'+
'#fhSell{position:fixed;inset:0;z-index:2147483000;background:#CBE9F8;display:none;flex-direction:column}#fhSell.on{display:flex}#fhSell .bar{position:absolute;left:0;right:0;top:0;z-index:2;box-sizing:border-box;height:calc(env(safe-area-inset-top,0px) + 60px);display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.1);font-family:inherit;font-weight:900;color:#4A3622}#fhSell .bar button{flex:none;min-width:44px;height:44px!important;min-height:44px!important;line-height:44px!important;border:0;border-radius:22px;background:#F2EAD6;font:inherit;font-size:15px!important;font-weight:900;color:#4A3622;padding:0 16px!important;white-space:nowrap;cursor:pointer;box-sizing:border-box}#fhSell .bar span{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#fhSell iframe{position:absolute;left:0;right:0;bottom:0;top:calc(env(safe-area-inset-top,0px) + 60px);width:100%;height:calc(100% - env(safe-area-inset-top,0px) - 60px);border:0;background:#CBE9F8}';
function open(){var o=document.getElementById('fhSell');if(!o){var st=document.createElement('style');st.textContent=CS;document.head.appendChild(st);o=document.createElement('div');o.id='fhSell';o.innerHTML='<div class="bar"><button type="button">‹ 物販に戻る</button><span>スプレッドシートから出品</span></div><iframe title="出品" allow="clipboard-write; clipboard-read"></iframe>';document.body.appendChild(o);o.querySelector('button').onclick=function(){o.classList.remove('on')}}
  var f=o.querySelector('iframe');if(!f.src)f.src='/push/sell/?in=1&v='+Date.now();o.classList.add('on')}
window.fbSellOpen=open;
function put(){var bp=document.getElementById('bp-top');if(!bp||document.getElementById('fhSellBtn')){return}
  if(!document.getElementById('fh-sell-css')){var st=document.createElement('style');st.id='fh-sell-css';st.textContent=CS;document.head.appendChild(st)}
  var b=document.createElement('button');b.type='button';b.id='fhSellBtn';b.innerHTML='<i>📦</i><span><b>出品する</b><small>スプレッドシートから選ぶだけ・写真と説明文つき</small></span>';b.onclick=open;bp.insertBefore(b,bp.firstChild)}
var mo=null;setInterval(function(){var bp=document.getElementById('bp-top');if(bp&&!bp.__fh){bp.__fh=1;mo=new MutationObserver(put);mo.observe(bp,{childList:true})}put()},800);
/* DADAの新着：888円プランの人には「見るだけ・出品は2,999円プランから」と出す */
var FULLP=['prc_--92a40drq','prc_--dz6o0vm7'],PL=null;
function plan(){if(PL!==null)return;PL='?';var ms=window.$memberstackDom;if(!ms||!ms.getCurrentMember){PL=null;return}
  ms.getCurrentMember().then(function(r){var pc=(r&&r.data&&r.data.planConnections)||[];PL=pc.some(function(p){var py=p.payment||{};return (p.active!==false)&&(FULLP.indexOf(py.priceId)>=0||(+py.amount||0)>=2999)})?'all':'gadget'}).catch(function(){PL='gadget'})}
var NC='#fhNewLock{display:flex;align-items:center;gap:10px;margin:8px 0 0;padding:10px 12px;border-radius:14px;background:#FFF1E0;border:2px solid #F2B36B;color:#8A4B0F;font-weight:800;font-size:13px;line-height:1.4}#fhNewLock b{color:#C8402F}#fhNewLock a{flex:none;margin-left:auto;background:linear-gradient(#FF8A5C,#EE5B32);color:#fff;border-radius:14px;padding:7px 11px;font-size:12px;font-weight:900;text-decoration:none;box-shadow:0 3px 0 #B53A17;white-space:nowrap}';
function lock(){plan();var nw=document.getElementById('bp-new');if(!nw)return;var cd=nw.parentNode;if(!cd||document.getElementById('fhNewLock'))return;if(PL!=='gadget')return;
  if(!document.getElementById('fh-new-css')){var st=document.createElement('style');st.id='fh-new-css';st.textContent=NC;document.head.appendChild(st)}
  var d=document.createElement('div');d.id='fhNewLock';d.innerHTML='<span>🔒 新着は見るだけです。<b>出品できるのは2,999円プランから</b>（888円プランはガジェット系のみ）</span><a href="https://finbook888moneyplan.webflow.io/upgradeplan">プランを見る</a>';
  var h=cd.querySelector('.row');if(h&&h.nextSibling)cd.insertBefore(d,h.nextSibling);else cd.appendChild(d)}
setInterval(lock,800);
})();

/* ===== 在庫ゼロ速報：物販の画面に「出品中の商品」と「在庫ゼロ」を出す ===== */
(function(){
var API='https://finbook-push.toasovie-unei888.workers.dev',M=null,D=null,busy=false;
function $(s,r){return (r||document).querySelector(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mid(){if(M!==null)return Promise.resolve(M);var ms=window.$memberstackDom;if(!ms||!ms.getCurrentMember)return Promise.resolve('');
  return ms.getCurrentMember().then(function(r){var id=r&&r.data&&r.data.id;if(!id)return '';return crypto.subtle.digest('SHA-256',new TextEncoder().encode('fbpush:'+id)).then(function(b){M=Array.from(new Uint8Array(b)).slice(0,6).map(function(x){return x.toString(16).padStart(2,'0')}).join('');return M})}).catch(function(){return ''})}
function load(){if(busy)return Promise.resolve(D);busy=true;return mid().then(function(m){if(!m)return null;return fetch(API+'/mine?m='+m,{cache:'no-store'}).then(function(r){return r.json()})}).then(function(j){busy=false;if(j&&j.ok){D=j;window.__fhZero=j.items.filter(function(x){return x.z}).length;draw();if(j.items.length&&Date.now()-(j.t||0)>66e4)fetch(API+'/stock').catch(function(){}) /* 定期チェックが遅れている時は、開いた人のついでに確かめる */}return D}).catch(function(){busy=false;return D})}
function post(b){return mid().then(function(m){if(!m)return{ok:false};b.m=m;return fetch(API+'/mine',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}).then(function(r){return r.json()})}).catch(function(){return{ok:false}})}
var CS='#fhMine{margin:10px 0 4px;background:#fff;border-radius:20px;padding:12px;box-shadow:0 3px 0 #E6D9BC;font-weight:800;color:#4A3622}#fhMine h4{margin:0;font-size:16px;font-weight:900;display:flex;align-items:center;gap:8px}#fhMine h4 small{margin-left:auto;font-size:11px;color:#9A876A;font-weight:800}'+
'#fhMine .db{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:10px}#fhMine .db .t{border-radius:16px;padding:9px 4px 8px;text-align:center;background:#F4F8EE;border:2px solid #CFE6C2}#fhMine .db .t b{display:block;font-size:28px;line-height:1.05;font-weight:900;color:#2F8A36}#fhMine .db .t span{display:block;font-size:11.5px;font-weight:900;color:#6B7F5C;margin-top:2px}#fhMine .db .t.z{background:#FFF0EE;border-color:#F2A193;animation:fhzP 1.6s ease-in-out infinite}#fhMine .db .t.z b{color:#E0402C}#fhMine .db .t.z span{color:#C8402F}#fhMine .db .t.no{background:#F6F4EF;border-color:#E6E0D2}#fhMine .db .t.no b{color:#A89A80}#fhMine .db .t.ck{background:#EEF6FF;border-color:#BFD9F5}#fhMine .db .t.ck b{font-size:20px;color:#2A72C4;padding:5px 0 3px}#fhMine .db .t.ck span{color:#4A6F99}@keyframes fhzP{50%{box-shadow:0 0 0 4px rgba(224,64,44,.18)}}#fhMine .dbn{margin:8px 0 0;font-size:13px;font-weight:900;text-align:center}#fhMine .okl{margin-top:10px}#fhMine .okh{margin:0 0 2px;font-size:13px;font-weight:900;color:#2F8A36}#fhMine .it .fhst{font-style:normal!important;display:inline-block!important;margin:0 0 0 6px!important;border:0!important;border-radius:8px!important;padding:1px 7px!important;width:auto!important;height:auto!important;font-size:11px!important;line-height:1.5!important;font-weight:900!important;white-space:nowrap!important;vertical-align:1px;box-shadow:none!important}#fhMine .it .fhst.ok{background:#E3F4DC!important;color:#2F8A36!important}#fhMine .it .fhst.z{background:#E0402C!important;color:#fff!important}'+
'#fhMine .zb{margin:10px 0 0;border-radius:16px;background:#FFF0EE;border:2px solid #F2A193;padding:10px}#fhMine .zb>p{margin:0 0 8px;color:#C8402F;font-size:14px;font-weight:900}'+
'#fhMine .it{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px dashed #EFE4C9}#fhMine .zb .it{border-top-color:#F5C9C0}#fhMine .it:first-of-type{border-top:0}#fhMine .it img,#fhMine .it .ph{width:52px;height:52px;border-radius:10px;object-fit:cover;flex:none;background:#F2EAD6}'+
'#fhMine .it .tx{flex:1;min-width:0;font-size:13px;line-height:1.35}#fhMine .it .tx b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#fhMine .it .tx span{color:#9A876A;font-size:11px}'+
'#fhMine .bs{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#fhMine .bs a,#fhMine .bs button{border:0;border-radius:12px;padding:7px 10px;font:inherit;font-size:12px;font-weight:900;text-decoration:none;cursor:pointer;white-space:nowrap}'+
'#fhMine .stop{background:linear-gradient(#FF6B5C,#E0402C);color:#fff;box-shadow:0 3px 0 #A3281A}#fhMine .done{background:#2F8A36;color:#fff;box-shadow:0 3px 0 #1B5E22}#fhMine .lk,#fhMine .rm{background:#F2EAD6;color:#4A3622}'+
'#fhMine .uf{display:flex;gap:6px;margin-top:6px}#fhMine .uf input,#fhMine .ad input{flex:1;min-width:0;border:2px solid #E6D9BC;border-radius:12px;padding:8px 10px;font:inherit;font-size:14px;background:#FFFDF6}#fhMine .uf button,#fhMine .ad button{border:0;border-radius:12px;background:#2A72C4;color:#fff;font:inherit;font-weight:900;font-size:13px;padding:0 12px;cursor:pointer}'+
'#fhMine .uf[hidden]{display:none!important}#fhMine .sy{margin-top:12px;padding-top:10px;border-top:2px dashed #EFE4C9}#fhMine .syb{display:block;text-align:center;background:linear-gradient(#4FA3F0,#2A72C4);color:#fff;border-radius:16px;padding:12px;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 4px 0 #174C8C}#fhMine .gd{margin:0 0 12px;border-radius:18px;background:#EEF6FF;border:2px solid #9CC7F2;padding:12px}#fhMine .gh{margin:0;font-size:15px;font-weight:900;color:#174C8C}#fhMine .gh b{color:#E0402C}#fhMine .gbar{height:8px;border-radius:4px;background:#fff;margin:8px 0 6px;overflow:hidden}#fhMine .gbar i{display:block;height:100%;background:linear-gradient(90deg,#45B84E,#2F8A36)}#fhMine .gs{padding:8px 0;border-top:1px dashed #BFD8F2}#fhMine .gs:first-of-type{border-top:0}#fhMine .gt{margin:0;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:900;color:#4A3622}#fhMine .gt span{flex:none;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid #9CC7F2;display:grid;place-items:center;font-size:12px;color:#2A72C4}#fhMine .gs.ok .gt{color:#7A9A7A}#fhMine .gs.ok .gt span{background:#2F8A36;border-color:#2F8A36;color:#fff}#fhMine .gs.now .gt span{background:#2A72C4;border-color:#2A72C4;color:#fff}#fhMine .gx{margin:8px 0 2px 32px;font-size:13px;font-weight:700;line-height:1.6;color:#4A3622}#fhMine .gx ol{margin:0;padding-left:18px}#fhMine .gb{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#fhMine .gb a,#fhMine .gb button{border:0;border-radius:14px;padding:10px 12px;font:inherit;font-size:13px;font-weight:900;text-decoration:none;cursor:pointer;background:linear-gradient(#4FA3F0,#2A72C4);color:#fff;box-shadow:0 3px 0 #174C8C}#fhMine .gb [data-a=g-ok]{background:#fff;color:#2F8A36;box-shadow:inset 0 0 0 2px #2F8A36}#fhMine details{margin-top:10px}#fhMine summary{cursor:pointer;font-size:14px;color:#2A72C4}#fhMine .ad{display:flex;gap:6px;margin-top:10px}#fhMine .nt{margin:8px 0 0;font-size:11px;color:#9A876A;font-weight:700;line-height:1.5}';
function img(i){return i?'https://wsrv.nl/?url=img.fril.jp/img/'+i+'.jpg&w=120':''}
function row(x,z){var stop=x.u?(/\/item\/m[0-9A-Za-z]+$/.test(x.u)?x.u+'/':x.u):'https://jp.mercari.com/mypage/listings'; /* 末尾に / を付けると、メルカリのアプリでその商品が開く */
  return '<div class="it" data-c="'+esc(x.c)+'">'+(x.i?'<img alt="" loading="lazy" src="'+img(x.i)+'">':'<span class="ph"></span>')+'<div class="tx"><b>'+esc(x.n||x.c)+'</b><span>'+esc(x.c)+'<i class="fhst '+(z?'z':'ok')+'">'+(z?'在庫ゼロ':'在庫あり')+'</i></span>'+
   '<div class="bs">'+(z?'<a class="stop" href="'+esc(stop)+'" target="_blank" rel="noopener">メルカリで止める</a><button type="button" class="done" data-a="del">止めた</button>':'<button type="button" class="rm" data-a="del">リストから外す</button>')+(x.u?'':'<button type="button" class="lk" data-a="url">メルカリのリンクを貼る</button>')+'</div>'+
   '<div class="uf" hidden><input type="url" placeholder="https://jp.mercari.com/item/m…" inputmode="url"><button type="button" data-a="save">保存</button></div></div></div>'}
/* 在庫ゼロ速報の準備ガイド：やることを1つずつ画面で案内する（できたところは自動でチェック） */
var IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var BM="javascript:(function(){if(location.hostname!='jp.mercari.com'){location.href='https://jp.mercari.com/sell/create/';return}var s=document.createElement('script');s.src='https://finbook888moneyplan.webflow.io/push/sell/m.js?'+Date.now();document.body.appendChild(s)})()";
var SHARE='<svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-3px"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="#2A72C4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="#2A72C4" stroke-width="2.2" stroke-linecap="round"/></svg>';
function gget(){try{return JSON.parse(localStorage.getItem('fhg')||'{}')}catch(e){return{}}}
function gset(k){var g=gget();g[k]=1;try{localStorage.setItem('fhg',JSON.stringify(g))}catch(e){}}
function steps(){var g=gget(),synced=!!(D&&D.sync),alone=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches),kp=document.querySelector('.kp-row'),on=!!document.querySelector('.kp-row .sw');
  var S=[];
  if(IOS)S.push({k:'home',t:'図書館をホーム画面に入れる',ok:alone,b:'Safariで図書館を開いて、下の '+SHARE+'（共有）→「ホーム画面に追加」→「追加」。<br>次からは、ホーム画面の「おかねの図書館」から開いてください（通知はここからしか届きません）'});
  S.push({k:'push',t:'通知をオンにする',ok:on,b:kp?'下のボタンを押して、出てきた確認で「許可」を押してください。<div class="gb"><button type="button" data-a="g-push">🔔 通知をオンにする</button></div>':'通知はもうすぐ使えるようになります。それまでは、この画面とホームの館長のふきだしで在庫ゼロをお知らせします',skip:!kp});
  S.push({k:'login',t:'Safariのメルカリにログインする',ok:g.login||synced,b:'メルカリのアプリとは別に、Safariでも1回だけログインが必要です。<div class="gb"><a href="https://jp.mercari.com/" target="_blank" rel="noopener">Safariでメルカリを開く</a><button type="button" data-a="g-ok" data-k="login">ログインした ✓</button></div>'});
  S.push({k:'bm',t:'ブックマーク「図書館から出品」を作る',ok:g.bm||synced,b:'<ol><li>下の「ボタンのもとをコピー」を押す</li><li>Safariで好きなページを開いて、'+SHARE+'（共有）→「ブックマークを追加」→ 名前を「図書館から出品」にして保存</li><li>ブックマークの一覧（本のマーク）→ それを長押し →「編集」→ アドレスを全部消して、貼り付けて保存</li></ol><div class="gb"><button type="button" data-a="g-copy">ボタンのもとをコピー</button><button type="button" data-a="g-ok" data-k="bm">作った ✓</button></div>'});
  S.push({k:'sync',t:'メルカリの出品中を読み込む',ok:synced,b:'<ol><li>下のボタンでメルカリの「出品した商品」を開く</li><li>ブックマーク（本のマーク）→「図書館から出品」を押す</li><li>少し待つと、自動でここに戻ります</li></ol><div class="gb"><a href="'+LSTU()+'" target="_blank" rel="noopener">メルカリの「出品した商品」を開く</a></div>'});
  return S}
function guide(){var S=steps(),need=S.filter(function(x){return !x.skip}),done=need.filter(function(x){return x.ok}).length;if(done===need.length&&need.length)return '';
  var cur=S.filter(function(x){return !x.ok&&!x.skip})[0];
  return '<div class="gd"><p class="gh">在庫ゼロ速報の準備　<b>'+done+' / '+need.length+'</b></p><div class="gbar"><i style="width:'+Math.round(done/need.length*100)+'%"></i></div>'+S.map(function(x,i){var st=x.ok?'ok':(x===cur?'now':'');return '<div class="gs '+st+'"><p class="gt"><span>'+(x.ok?'✓':(i+1))+'</span>'+x.t+'</p>'+(x===cur||x.skip&&!x.ok?'<div class="gx">'+x.b+'</div>':'')+'</div>'}).join('')+'</div>'}
function draw(){var bp=document.getElementById('bp-top');if(!bp)return;var c=document.getElementById('fhMine');
  if(!c){if(!document.getElementById('fh-mine-css')){var st=document.createElement('style');st.id='fh-mine-css';st.textContent=CS;document.head.appendChild(st)}
    c=document.createElement('div');c.id='fhMine';var sb=document.getElementById('fhSellBtn');if(sb&&sb.nextSibling)bp.insertBefore(c,sb.nextSibling);else bp.insertBefore(c,bp.firstChild);c.addEventListener('click',act)}
  var it=(D&&D.items)||[],z=it.filter(function(x){return x.z}),n=it.filter(function(x){return !x.z});
  var ck=D&&D.t?new Date(D.t).toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'}):'--:--';
  var h=guide()+'<h4>📦 わたしの出品と在庫</h4><div class="db"><div class="t ok"><b>'+it.length+'</b><span>出品中</span></div><div class="t '+(z.length?'z':'no')+'"><b>'+z.length+'</b><span>在庫ゼロ</span></div><div class="t ck"><b>'+ck+'</b><span>在庫チェック</span></div></div>'+(it.length?'<p class="dbn">'+(z.length?'⚠️ 在庫が切れた商品があります。下の赤い商品をメルカリで止めてください':'✅ 出品中の商品はぜんぶ在庫あり')+'</p>':'');
  if(z.length)h+='<div class="zb"><p>⚠️ 在庫ゼロ '+z.length+'件　メルカリの出品を止めてください</p>'+z.map(function(x){return row(x,true)}).join('')+'</div>';
  if(!it.length)h+='<p class="nt">「出品する」から商品を選んで、写真・商品名・説明文のどれかを使うと、ここに入ります。在庫が切れたら通知でお知らせします。</p>';
  if(n.length){var top=n.slice(0,6),rest=n.slice(6);h+='<div class="okl"><p class="okh">在庫ありの出品 '+n.length+'件</p>'+top.map(function(x){return row(x,false)}).join('')+(rest.length?'<details><summary>ほか '+rest.length+'件を見る</summary>'+rest.map(function(x){return row(x,false)}).join('')+'</details>':'')+'</div>'}
  h+='<div class="sy"><a class="syb" href="'+LSTU()+'" target="_blank" rel="noopener">🔄 メルカリの出品中を読み込む</a><p class="nt">Safariでメルカリの「出品した商品」が開いたら、ブックマーク（本のマーク）の「図書館から出品」を押すだけ。小さい画面で開いてブックマークが出ないときは、右下のコンパスのマークで「Safariで開く」を押してください。出品中の商品を全部読んで、ここに入れます（パソコンで出した分も）。'+(D&&D.sync?'前回：'+new Date(D.sync).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'まだ読み込んでいません')+'</p></div>';
  h+='<details class="mn"><summary>番号を手で足す</summary><div class="ad"><input type="text" placeholder="管理番号（例 TE3）" autocapitalize="characters"><button type="button" data-a="add">足す</button></div></details><p class="nt">10分ごとに在庫を確かめます。</p>';
  if(c.__h!==h){var open=c.querySelector('details')&&c.querySelector('details').open;c.__h=h;c.innerHTML=h;if(open&&c.querySelector('details'))c.querySelector('details').open=true}}
function act(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a'),r=b.closest('.it'),code=r&&r.getAttribute('data-c');
  if(a==='g-ok'){gset(b.getAttribute('data-k'));var c0=document.getElementById('fhMine');if(c0)c0.__h='';draw();return}
  if(a==='g-copy'){var bt=b;(navigator.clipboard?navigator.clipboard.writeText(BM):Promise.reject()).then(function(){bt.textContent='コピーしました ✓'},function(){bt.textContent='もう一度押してください'});return}
  if(a==='g-push'){var kb=document.querySelector('.kp-row button');if(kb)kb.click();var n=0,iv=setInterval(function(){var c1=document.getElementById('fhMine');if(c1)c1.__h='';draw();if(document.querySelector('.kp-row .sw')||++n>30)clearInterval(iv)},1000);return}
  if(a==='del'){b.disabled=true;post({del:code}).then(load)}
  if(a==='url'){var f=r.querySelector('.uf');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('input').focus()}
  if(a==='save'){var v=r.querySelector('.uf input').value.trim();post({code:code,url:v}).then(function(j){if(j&&j.ok)load();else alertBox(r,'メルカリの商品ページのリンク（https://jp.mercari.com/item/…）を貼ってください')})}
  if(a==='add'){var inp=b.parentNode.querySelector('input'),v2=inp.value.trim().toUpperCase();if(!/^[A-Z0-9_-]{1,20}$/.test(v2))return;b.disabled=true;post({add:v2}).then(function(){inp.value='';b.disabled=false;load()})}}
function alertBox(r,t){var p=r.querySelector('.er');if(!p){p=document.createElement('p');p.className='nt er';p.style.color='#C8402F';r.querySelector('.tx').appendChild(p)}p.textContent=t}
window.fbOpenZero=function(){var t=document.querySelector('#nhome [data-nh=buppan]');if(t)t.click();var n=0,iv=setInterval(function(){var c=document.getElementById('fhMine');if(c||++n>20){clearInterval(iv);load();if(c)c.scrollIntoView({block:'start',behavior:'smooth'})}},250)};
setInterval(function(){var b=document.querySelector('#fhMap [data-f=buppan]');if(!b)return;var e=b.querySelector('.zbd'),n=window.__fhZero||0;if(n>0){if(!e){e=document.createElement('em');e.className='zbd';e.style.cssText='position:absolute;top:-12px;right:-4px;z-index:4;background:#E0402C;color:#fff;font-size:12px;font-weight:900;font-style:normal;border-radius:12px;padding:3px 9px;border:2px solid #fff;box-shadow:0 2px 0 rgba(0,0,0,.2);white-space:nowrap';b.appendChild(e)}e.textContent='⚠️ 在庫ゼロ '+n}else if(e)e.remove()},1500);
var last=0;setInterval(function(){var bp=document.getElementById('bp-top'),vis=bp&&bp.offsetParent;if(vis&&!document.getElementById('fhMine'))draw();var gap=vis?6e4:3e5;if(Date.now()-last>gap&&document.visibilityState!=='hidden'){last=Date.now();load()}},1500);
if(/[?&]zero=1/.test(location.search))setTimeout(window.fbOpenZero,2500);
/* メルカリで出品し終えて戻ってきたとき（#mmadd=[番号,メルカリの商品ID,商品名]）：今の出品中に1件足して、メルカリのページと紐付ける */
(function(){var h=location.hash.match(/mmadd=([^&]+)/);if(!h)return;var a=null;try{a=JSON.parse(decodeURIComponent(h[1]))}catch(e){}
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(!Array.isArray(a)||!a[0]||!a[1])return;var tries=0;(function go(){mid().then(function(m){if(!m){if(++tries<20)return setTimeout(go,500);return}
    fetch(API+'/mine?m='+m,{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      var cur=(j&&j.items||[]).filter(function(x){return x.u&&x.c!==a[0]}).map(function(x){return [x.c,((x.u.match(/\/item\/(m[0-9A-Za-z]+)/)||[])[1]||''),x.n||'']}).filter(function(x){return x[1]});
      cur.push([a[0],a[1],a[2]||'']);
      return post({sync:cur})}).then(function(r){load().then(function(){var t=document.createElement('div');t.textContent=r&&r.ok?'出品した「'+(a[2]||a[0])+'」を、メルカリと紐付けて記録しました':'記録できませんでした。物販の「メルカリの出品中を読み込む」を押してください';t.style.cssText='position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:2147483000;background:'+(r&&r.ok?'#2F8A36':'#C8402F')+';color:#fff;font-weight:800;font-size:14px;border-radius:14px;padding:12px 14px;text-align:center;box-shadow:0 6px 16px rgba(0,0,0,.25)';document.body.appendChild(t);setTimeout(function(){t.remove()},5000)})})})})()})();
/* メルカリの「出品した商品」から戻ってきたとき（#mmsync=…）：その内容で出品中の商品を入れ替える */
(function(){var h=location.hash.match(/mmsync=([^&]+)/);if(!h)return;var j=null;try{j=JSON.parse(decodeURIComponent(h[1]))}catch(e){}
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(!j||!Array.isArray(j.s))return;
  var tries=0;(function go(){mid().then(function(m){if(!m){if(++tries<20)return setTimeout(go,500);return}
    post({sync:j.s}).then(function(r){load().then(function(){window.fbOpenZero();var t=document.createElement('div');t.textContent=r&&r.ok?'メルカリの出品中 '+j.n+'件を読み込みました（図書館の商品 '+j.s.length+'件）':'読み込めませんでした。もう一度お試しください';t.style.cssText='position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:2147483000;background:'+(r&&r.ok?'#2F8A36':'#C8402F')+';color:#fff;font-weight:800;font-size:14px;border-radius:14px;padding:12px 14px;text-align:center;box-shadow:0 6px 16px rgba(0,0,0,.25)';document.body.appendChild(t);setTimeout(function(){t.remove()},5000)})})})})()})();
if('serviceWorker' in navigator&&navigator.serviceWorker.addEventListener)navigator.serviceWorker.addEventListener('message',function(e){if(e.data==='fb-zero')window.fbOpenZero()});
})();

/* ===== コインが増えたら「+1コイン ゲット！」をはっきり見せる（毎日のログインボーナスなど） ===== */
(function(){
function $(s){return document.querySelector(s)}
function num(){var e=document.getElementById('hdrCoin');if(!e)return null;var n=parseInt((e.textContent||'').replace(/[^\d]/g,''),10);return isNaN(n)?null:n}
function today(){var d=new Date(Date.now()+9*36e5);return d.toISOString().slice(0,10)}
function get(){try{return JSON.parse(localStorage.getItem('fh_coin')||'null')}catch(e){return null}}
function put(v){try{localStorage.setItem('fh_coin',JSON.stringify({v:v,d:today()}))}catch(e){}}
function busy(){return !!document.querySelector('.sheet.on,#smSheet.on,.km-ov.on,#kc.on,#kp.on,#fhSell.on,#fhCoinPop,#fhOb,#fhObResume,#fhBiz')}
var CS='#fhCoinPop{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:rgba(10,30,60,.45);animation:fhcF .25s ease}#fhCoinPop .bx{width:min(320px,86vw);background:linear-gradient(#FFF8E1,#FFE7A6);border:4px solid #fff;border-radius:28px;box-shadow:0 10px 0 #D19A1C,0 20px 40px rgba(0,0,0,.35);text-align:center;padding:22px 18px 18px;font-family:"M PLUS Rounded 1c",sans-serif;color:#5A3A0A;animation:fhcP .45s cubic-bezier(.2,1.6,.4,1)}#fhCoinPop .cn{font-size:64px;line-height:1;display:inline-block;animation:fhcS 1.2s ease-in-out infinite}#fhCoinPop b{display:block;font-size:40px;font-weight:900;color:#E07A00;text-shadow:0 3px 0 #fff;margin-top:6px}#fhCoinPop p{margin:6px 0 0;font-size:15px;font-weight:900}#fhCoinPop small{display:block;margin-top:4px;font-size:12px;font-weight:800;color:#8A6420}#fhCoinPop .ag{display:block;margin-top:10px;background:#fff;border-radius:12px;padding:7px 8px;font-style:normal;font-size:12.5px;font-weight:900;color:#B45A0A}#fhCoinPop button{margin-top:14px;width:100%;border:0;border-radius:18px;padding:13px;background:linear-gradient(#FFB020,#F08A24);color:#fff;font:inherit;font-size:17px;font-weight:900;box-shadow:0 5px 0 #B45A0A}'+
 '@keyframes fhcF{from{opacity:0}}@keyframes fhcP{from{transform:scale(.4);opacity:0}}@keyframes fhcS{50%{transform:translateY(-8px) rotate(-8deg)}}#hdrCoin.fh-up{animation:fhcU .9s ease 2}@keyframes fhcU{50%{transform:scale(1.35);color:#E07A00}}';
function show(diff,first){if(!document.getElementById('fh-coin-css')){var s=document.createElement('style');s.id='fh-coin-css';s.textContent=CS;document.head.appendChild(s)}
  var d=document.createElement('div');d.id='fhCoinPop';var days=(document.getElementById('stkDays')||{}).textContent||'';
  d.innerHTML='<div class="bx"><span class="cn">🪙</span><b>+'+diff+'コイン</b><p>'+(first?'ログインボーナス ゲット！':'コインが増えました！')+'</p><small>'+(first?'図書館を開くだけで、毎日1コインもらえます'+(days?'（連続'+days+'日目）':''):'')+'</small><em class="ag">🎁 コインはAmazonギフトなどと交換できます（1コイン＝1円分）</em><button type="button">受け取る</button></div>';
  document.body.appendChild(d);d.querySelector('button').onclick=function(){d.remove();var e=document.getElementById('hdrCoin');if(e){e.classList.remove('fh-up');void e.offsetWidth;e.classList.add('fh-up')}}}
var pend=null,t0=Date.now();
var last=null;setInterval(function(){var n=num();if(n===null||n===0){last=null;return}if(n!==last){last=n;return}var g=get(); /* 0（読み込み中）と、変わった直後の数は使わない */
  if(!g){if(Date.now()-t0>8000)put(n);return} /* 初めての人は、今の数を覚えるだけ */
  if(n>g.v&&!pend)pend={diff:n-g.v,first:g.d!==today()};
  if(n<g.v)put(n);
  if(pend&&!busy()&&Date.now()-t0>2500){show(pend.diff,pend.first);put(n);pend=null}
  else if(!pend&&g.d!==today()&&Date.now()-t0>15000)put(n); /* 日付だけ進める */
},1500);
})();

/* ===== 物販の画面：通知をオンにする理由と、オンにするボタン ===== */
(function(){
var CS='#fhPushAsk{margin:10px 0 4px;border-radius:20px;padding:14px;background:linear-gradient(#4FA3F0,#2A72C4);box-shadow:0 5px 0 #174C8C;color:#fff;font-weight:800;position:relative}#fhPushAsk h4{margin:0 0 6px;font-size:17px;font-weight:900}#fhPushAsk ul{margin:0;padding:0 0 0 2px;list-style:none;font-size:13px;line-height:1.7}#fhPushAsk li:before{content:"✓ ";color:#FFE27A;font-weight:900}#fhPushAsk .go{display:block;width:100%;margin-top:10px;border:0;border-radius:16px;padding:12px;background:#fff;color:#2A72C4;font:inherit;font-size:16px;font-weight:900;box-shadow:0 4px 0 rgba(0,0,0,.18);cursor:pointer}#fhPushAsk .x{position:absolute;top:8px;right:10px;border:0;background:none;color:#fff;font-size:18px;opacity:.8;cursor:pointer}';
function on(){return !!document.querySelector('.kp-row .sw')}
function hidden(){try{return Date.now()<+(localStorage.getItem('fh_pushask_x')||0)}catch(e){return false}}
setInterval(function(){var bp=document.getElementById('bp-top'),c=document.getElementById('fhPushAsk'),kp=document.querySelector('.kp-row');
  if(!bp||!kp||on()||hidden()){if(c)c.remove();return}
  if(c){var sb0=document.getElementById('fhSellBtn');if(sb0&&c.previousElementSibling!==sb0)bp.insertBefore(c,sb0.nextSibling);return}
  if(!document.getElementById('fh-pa-css')){var s=document.createElement('style');s.id='fh-pa-css';s.textContent=CS;document.head.appendChild(s)}
  c=document.createElement('div');c.id='fhPushAsk';
  c.innerHTML='<button type="button" class="x" aria-label="閉じる">×</button><h4>🔔 通知をオンにしておこう</h4><ul><li>出品した商品の在庫が切れたら、すぐ知らせます（止め忘れで売れてしまうのを防ぐ）</li><li>新しい売れ筋や、値下げのタイミングも届きます</li><li>うるさくしません。大事なときだけ届きます</li></ul><button type="button" class="go">通知をオンにする</button>';
  var sb=document.getElementById('fhSellBtn');if(sb&&sb.nextSibling)bp.insertBefore(c,sb.nextSibling);else bp.insertBefore(c,bp.firstChild);
  c.querySelector('.go').onclick=function(){var b=document.querySelector('.kp-row button');if(b)b.click()};
  c.querySelector('.x').onclick=function(){try{localStorage.setItem('fh_pushask_x',String(Date.now()+3*864e5))}catch(e){}c.remove()};
},1200);
})();

/* ===== はじめての流れ：動画 → 館長と目標づくり → 結果（型・今週やること）→ 通知 → 興味のあるもの ===== */
(function(){
var OWL='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b24aaa28bf72b2e55b67e33_fbh-owl.webp';
function $(s,r){return (r||document).querySelector(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var CS='#fhOb{position:fixed;inset:0;z-index:2147481000;background:rgba(8,25,50,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;color:#4A3622;animation:fhoF .25s ease}@keyframes fhoF{from{opacity:0}}@keyframes fhoP{from{transform:translateY(20px) scale(.95);opacity:0}}'+
'#fhOb .cd{position:relative;width:min(400px,100%);max-height:calc(100% - 20px);overflow:auto;background:#FFFDF6;border-radius:28px;border:4px solid #fff;box-shadow:0 10px 0 rgba(0,0,0,.18),0 20px 40px rgba(0,0,0,.35);padding:16px 16px 14px;animation:fhoP .35s cubic-bezier(.2,1.4,.4,1)}'+
'#fhOb .ow{display:block;margin:0 auto -4px;width:92px;filter:drop-shadow(0 6px 5px rgba(0,0,0,.25))}#fhOb .dt{display:flex;gap:5px;justify-content:center;margin:6px 0 10px}#fhOb .dt i{width:7px;height:7px;border-radius:50%;background:#E6D9BC}#fhOb .dt i.on{background:#2F8A36;width:20px;border-radius:4px}'+
'#fhOb h2{margin:0;font-size:21px;font-weight:900;text-align:center;line-height:1.35}#fhOb h2 em{font-style:normal;color:#E06A2C}#fhOb .s{margin:8px 0 0;text-align:center;font-size:14px;color:#7A6648;line-height:1.6}'+
'#fhOb .bt{display:block;width:100%;margin-top:12px;border:0;border-radius:18px;padding:14px;font:inherit;font-size:17px;font-weight:900;color:#fff;background:linear-gradient(#45B84E,#2F8A36);box-shadow:0 5px 0 #1B5E22;cursor:pointer}#fhOb .bt.b{background:linear-gradient(#4FA3F0,#2A72C4);box-shadow:0 5px 0 #174C8C}#fhOb .bt.o{background:linear-gradient(#FFB020,#F08A24);box-shadow:0 5px 0 #B45A0A}#fhOb .bt:active{transform:translateY(4px);box-shadow:none}'+
'#fhOb .gh{display:block;width:100%;margin-top:8px;border:0;background:none;font:inherit;font-size:13px;color:#9A876A;cursor:pointer;padding:6px}'+
'#fhOb .vd{position:relative;margin-top:10px;border-radius:18px;overflow:hidden;aspect-ratio:16/9;background:#000 center/cover}#fhOb .vd i{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:rgba(255,212,92,.95);border:4px solid #fff;display:grid;place-items:center;font-style:normal;font-size:24px}'+
'#fhOb .top{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:900;color:#174C8C;margin-bottom:10px}#fhOb .top img{width:34px}#fhOb .top .br{flex:1;height:8px;border-radius:4px;background:#E6EEF6;overflow:hidden}#fhOb .top .br i{display:block;height:100%;background:#45B84E}'+
'#fhOb .lg{display:flex;flex-direction:column;gap:8px;max-height:34vh;overflow:auto;margin-bottom:10px}#fhOb .m{display:flex;gap:8px;align-items:flex-end}#fhOb .m img{width:32px;flex:none}#fhOb .m p{margin:0;background:#EEF6FF;border-radius:16px 16px 16px 4px;padding:9px 12px;font-size:15px;line-height:1.5}#fhOb .me{align-self:flex-end;background:#2F8A36;color:#fff;border-radius:16px 16px 4px 16px;padding:8px 12px;font-size:14px}'+
'#fhOb .ch{display:grid;grid-template-columns:1fr 1fr;gap:8px}#fhOb .ch button{border:3px solid #9CC7F2;background:#fff;border-radius:16px;padding:11px 6px;font:inherit;font-size:15px;font-weight:900;color:#174C8C;cursor:pointer;line-height:1.3}#fhOb .ch button small{display:block;font-size:11px;color:#7A6648;font-weight:800}#fhOb .ch button:active{background:#2A72C4;color:#fff}'+
'#fhOb .rs{margin:-16px -16px 0;padding:18px 16px 12px;background:linear-gradient(#2E96E2,#7CC7F0);border-radius:24px 24px 0 0;text-align:center;color:#fff}#fhOb .rs small{display:inline-block;background:#fff;color:#2A72C4;border-radius:14px;padding:3px 12px;font-size:12px}#fhOb .rs b{display:block;font-size:28px;font-weight:900;text-shadow:0 3px 0 #174C8C;margin-top:6px}#fhOb .rs p{margin:2px 0 0;font-size:12px}'+
'#fhOb .gl{margin-top:12px;background:#fff;border:2px solid #F2E4C4;border-radius:18px;padding:12px}#fhOb .gl .g{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#7A6648}#fhOb .gl .g b{font-size:21px;color:#E06A2C;font-weight:900}#fhOb .gl p{margin:8px 0 0;font-size:13px;line-height:1.6}'+
'#fhOb .td{margin-top:10px;background:#fff;border:2px solid #F2E4C4;border-radius:18px;padding:10px 12px}#fhOb .td h4{margin:0 0 4px;font-size:14px;font-weight:900}#fhOb .td li{list-style:none;display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px dashed #EFE4C9;font-size:13px;line-height:1.4}#fhOb .td li:first-of-type{border-top:0}#fhOb .td li span{width:20px;height:20px;border-radius:50%;border:3px solid #9CC7F2;flex:none}#fhOb .td ul{margin:0;padding:0}'+
'#fhOb .wy li{list-style:none;display:flex;gap:10px;padding:7px 0;font-size:14px;line-height:1.5}#fhOb .wy ul{margin:8px 0 0;padding:0}#fhOb .wy li i{font-style:normal;font-size:22px;flex:none}#fhOb .wy small{color:#7A6648;font-weight:700}'+
'#fhOb .tg{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;justify-content:center}#fhOb .tg button{border-radius:20px;padding:9px 14px;font:inherit;font-size:14px;font-weight:900;background:#fff;border:3px solid #E6D9BC;color:#4A3622;cursor:pointer}#fhOb .tg button.on{background:#2F8A36;color:#fff;border-color:#2F8A36}'+
'#fhObResume{position:fixed;left:50%;bottom:calc(120px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147481000;border:0;border-radius:24px;padding:14px 22px;background:linear-gradient(#45B84E,#2F8A36);color:#fff;font-family:"M PLUS Rounded 1c",sans-serif;font-size:16px;font-weight:900;box-shadow:0 5px 0 #1B5E22,0 10px 20px rgba(0,0,0,.3);white-space:nowrap}'+
'#fhOb .zm{margin-top:10px;border-radius:18px;padding:12px;background:linear-gradient(#EEF6FF,#DDEBFB);border:2px solid #9CC7F2}#fhOb .zh{display:flex;gap:10px;align-items:center}#fhOb .zh img{width:46px;flex:none}#fhOb .zh b{display:block;font-size:16px;font-weight:900;color:#174C8C}#fhOb .zh small{display:block;font-size:12.5px;font-weight:800;color:#4A6F99;line-height:1.45}#fhOb .zb{display:block;margin-top:10px;text-align:center;text-decoration:none;border-radius:16px;padding:12px;font-size:16px;font-weight:900;color:#fff;background:linear-gradient(#4FA3F0,#2A72C4);box-shadow:0 4px 0 #174C8C}#fhOb .zb small,#fhOb .zs small{display:block;font-size:11.5px;font-weight:800;opacity:.9;margin-top:2px}#fhOb .zs{display:block;width:100%;margin-top:8px;border:0;border-radius:16px;padding:12px;font:inherit;font-size:16px;font-weight:900;color:#fff;background:linear-gradient(#45B84E,#2F8A36);box-shadow:0 4px 0 #1B5E22;cursor:pointer}#fhOb .zm p{margin:7px 0 0;font-size:11px;color:#4A6F99;text-align:center;font-weight:700}'+
'#fhOb .top{padding-right:34px}#fhOb .xx{position:absolute;right:10px;top:10px;z-index:3;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#7A6648;font-size:20px;font-weight:900;line-height:1;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.15)}'+
'#fhOb .lc-top{margin:-16px -16px 0;padding:12px;background:linear-gradient(#FFB020,#F08A24);border-radius:24px 24px 0 0;text-align:center;color:#fff}#fhOb .lc-top span{font-size:13px}#fhOb .lc-top b{display:block;font-size:30px;font-weight:900;text-shadow:0 3px 0 #B45A0A}#fhOb .lc-top small{display:block;font-size:12px;font-weight:900;margin-top:2px}'+
'#fhOb .lc{display:flex;align-items:center;gap:10px;margin-top:10px;border-radius:18px;padding:12px;background:#fff;border:3px solid #CFE6C2;text-decoration:none;color:#4A3622}#fhOb .lc i{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-style:normal;font-weight:900;color:#fff;font-size:12px}#fhOb .lc i.g{background:#06C755}#fhOb .lc i.o{background:#2A72C4;font-size:20px}#fhOb .lc span{flex:1;min-width:0}#fhOb .lc b{display:block;font-size:15px;font-weight:900}#fhOb .lc small{display:block;font-size:12px;color:#7A6648;font-weight:700}#fhOb .lc em{flex:none;font-style:normal;font-size:13px;font-weight:900;color:#fff;background:#06C755;border-radius:12px;padding:8px 10px;box-shadow:0 3px 0 #04762A}#fhOb .lc.ok{border-color:#06C755;background:#F0FBF3}#fhOb .lc.ok em{background:#fff;color:#06A73A;box-shadow:none;border:2px solid #06C755}'+
'body.fh-ob #kc,body.fh-ob #kp,body.fh-ob .km-ov,body.fh-ob #smSheet,body.fh-ob #fhCoinPop{display:none!important}'+
'#fhGoalPill{display:flex;align-items:center;gap:8px;margin:0;background:#fff;border-radius:16px;padding:8px 12px;font-size:13px;font-weight:900;box-shadow:0 3px 0 rgba(0,0,0,.12);cursor:pointer}#fhGoalPill b{color:#E06A2C}#fhGoalPill span{margin-left:auto;font-size:11px;color:#2A72C4}#fhMap .rec{position:absolute;top:-12px;left:-6px;z-index:3;background:#E0402C;color:#fff;font-size:11px;font-weight:900;border-radius:10px;padding:2px 8px;border:2px solid #fff;font-style:normal}';
/* 質問 */
var Q=[
 {k:'w',q:'お金がほしい一番の理由は？',o:[['生活','生活費の足しにしたい'],['借金','借金を返したい'],['貯金','貯金をふやしたい'],['趣味','旅行や趣味に使いたい'],['独立','いずれ独立したい']]},
 {k:'a',q:'月にいくら増やしたい？',o:[['5000','5千円'],['10000','1万円'],['30000','3万円'],['50000','5万円'],['100000','10万円以上']]},
 {k:'t',q:'いつまでに？',o:[['1','1か月'],['3','3か月'],['6','半年']]},
 {k:'h',q:'1日に使える時間はどのくらい？',s:'正直に答えてね。あとから変えられるよ',o:[['10','10分','すきま時間だけ'],['30','30分','夜に少し'],['60','1時間','しっかり'],['0','休みの日だけ','平日はむり']]},
 {k:'m',q:'最初に使えるお金は？',s:'なくても大丈夫だよ',o:[['0','0円'],['10000','1万円まで'],['50000','5万円まで'],['99999','それ以上']]},
 {k:'l',q:'自分に近いのは？',o:[['sp','スマホをよく触る'],['te','手先が器用'],['ta','人と話すのが好き'],['ko','コツコツが得意']]}];
var TYPES={
 suki:{n:'すきま時間型',d:'短い時間で、元手なしで始める形',tr:['poi','buppan'],cap:20000},
 sp:{n:'スマホ副業型',d:'スマホだけで、毎日少しずつ進める形',tr:['buppan','poi'],cap:50000},
 te:{n:'手に職型',d:'ブランド品を直して、大きく稼ぐ形',tr:['repair','poi'],cap:300000},
 mamo:{n:'まず守る型',d:'出ていくお金を減らしてから増やす形',tr:['kotei','poi'],cap:20000},
 fu:{n:'育てる型',d:'余裕のお金を、教わりながら育てる形',tr:['trade','poi'],cap:0}};
var TASK={poi:['お小遣い作り：美容モニターに申しこむ','poi'],buppan:['かんたん物販：まず3つ出品する','buppan'],kotei:['固定費見直し：スマホ代をチェックする','kotei'],repair:['ブランド品なおし：相場を見てみる','repair'],trade:['おかねを育てる：無料Zoomの日を決める','trade']};
function capOf(ty,h){if(ty==='sp')return h>=60?50000:h>=30?30000:20000;return TYPES[ty].cap}
function judge(A){var w=A.w,h=+A.h,m=+A.m,l=A.l;
  if(m>=50000&&(w==='貯金'||w==='独立')&&l!=='te')return 'fu';
  if(l==='te'&&(h>=60||h===0)&&m>=10000)return 'te';
  if((w==='借金'||w==='生活')&&h<=10&&h!==0)return 'mamo';
  if(h>=30||h===0)return 'sp';return 'suki'}
function yen(n){n=+n;return n>=10000?(n/10000)+'万円':n.toLocaleString()+'円'}
var S={step:0,A:{},log:[],tags:[]},EL=null;
function dots(i){var h='';for(var j=0;j<5;j++)h+='<i'+(j===i?' class="on"':'')+'></i>';return '<div class="dt">'+h+'</div>'}
function open(){if(!document.getElementById('fh-ob-css')){var st=document.createElement('style');st.id='fh-ob-css';st.textContent=CS;document.head.appendChild(st)}
  if(!EL){EL=document.createElement('div');EL.id='fhOb';document.body.appendChild(EL);EL.addEventListener('click',act)}document.body.classList.add('fh-ob');draw()}
function close(){if(EL){EL.remove();EL=null}document.body.classList.remove('fh-ob')}
function draw(){var h='';var st=S.step;
  if(st===0){var th=(function(){var i=document.querySelector('#introMini img');return i?i.currentSrc||i.src:''})();
    h='<img class="ow" src="'+OWL+'" alt="">'+dots(0)+'<h2>ようこそ、<em>おかねの図書館</em>へ！</h2><p class="s">まずは2分の動画で、ここで何ができるかを見てみよう</p><div class="vd" data-a="vid" style="background-image:url('+th+')"><i>▶</i></div><button class="bt" data-a="vid">動画を見る（約2分）</button><button class="gh" data-a="next">見ないで進む</button>'}
  else if(st===10){S.lj=S.lj||ls('fh_lj');S.oj=S.oj||ls('fh_oj');var L=S.lj,O=S.oj;
    h='<div class="lc-top"><span>🎁 2つとも入ると</span><b>+10コイン</b><small>Amazonギフトなどと交換できます（1コイン＝1円分）</small></div><h2 style="margin-top:12px">まずはこの2つに<br><em>入っておこう</em></h2><p class="s">大事なお知らせ・お得な案件・みんなの実績は、ここに流れてきます</p>'+
     '<a class="lc'+(L?' ok':'')+'" data-a="lj" href="'+LINEU+'" target="_blank" rel="noopener"><i class="g">LINE</i><span><b>公式LINE（フクロウ館長）</b><small>相談・大事なお知らせが届く</small></span><em>'+(L?'✓ 追加した':'友だち追加')+'</em></a>'+
     '<a class="lc'+(O?' ok':'')+'" data-a="oj" href="'+OCU+'" target="_blank" rel="noopener"><i class="o">💬</i><span><b>オープンチャット</b><small>みんなの実績・お得な情報が流れる</small></span><em>'+(O?'✓ 参加した':'参加する')+'</em></a>'+
     '<button class="bt o" data-a="claim"'+(L&&O?'':' disabled style="opacity:.45"')+'>'+(S.cl?S.cl:(L&&O?'2つとも入った！10円分のコインをもらう':'上の2つを押してから'))+'</button><button class="gh" data-a="next">あとで入る（10円分のコインはもらえません）</button>'}
  else if(st===1){h='<img class="ow" src="'+OWL+'" alt="">'+dots(1)+'<h2>はじめまして！<br>館長のフクロウです</h2><p class="s">まずは <b style="color:#E06A2C">3分で「あなたの目標」</b> を<br>いっしょに決めよう。<br>決めると、毎週やることが出てくるよ</p><button class="bt" data-a="next">目標を決める（3分）</button><button class="gh" data-a="later">あとで（「館長に相談」からいつでも）</button>'}
  else if(st===2){var qi=S.qi||0,q=Q[qi];
    h='<div class="top"><img src="'+OWL+'" alt="">目標づくり<div class="br"><i style="width:'+Math.round(qi/Q.length*100)+'%"></i></div>'+(qi+1)+'/'+Q.length+'</div><div class="lg">'+S.log.map(function(x){return x[0]==='o'?'<div class="m"><img src="'+OWL+'" alt=""><p>'+x[1]+'</p></div>':'<div class="me">'+esc(x[1])+'</div>'}).join('')+
     '<div class="m"><img src="'+OWL+'" alt=""><p>'+q.q+(q.s?'<br><small style="color:#7A6648">'+q.s+'</small>':'')+'</p></div></div><div class="ch">'+q.o.map(function(o,i){return '<button data-a="ans" data-i="'+i+'">'+o[1]+(o[2]?'<small>'+o[2]+'</small>':'')+'</button>'}).join('')+'</div>'+(qi?'<button class="gh" data-a="back">ひとつ戻る</button>':'')}
  else if(st===3){var G=S.G,ty=TYPES[G.ty];
    h='<img class="ow" src="'+OWL+'" alt=""><h2 style="font-size:18px">ちょっと待って！</h2><p class="s" style="text-align:left;color:#4A3622;font-size:15px">'+G.why+'</p><div class="ch" style="grid-template-columns:1fr;margin-top:12px"><button data-a="fix" data-v="down">目標を '+yen(G.cap)+' にする</button>'+(G.canTime?'<button data-a="fix" data-v="time">時間をふやす（1日1時間）</button>':'')+'<button data-a="fix" data-v="keep">このまま、長い目でやる</button></div>'}
  else if(st===4){var G2=S.G,t2=TYPES[G2.ty],tasks=t2.tr.map(function(k){return TASK[k]});
    h='<div class="rs"><small>あなたの型</small><b>'+t2.n+'</b><p>'+t2.d+'</p></div>'+
     '<div class="gl"><div class="g">目標<b>'+(G2.ty==='fu'?'まずは相談から':(S.A.t==='1'?'1か月':S.A.t==='3'?'3か月':'半年')+'で 月'+yen(G2.a))+'</b></div><p>🦉 '+G2.msg+'</p></div>'+
     '<div class="td"><h4>今週やること</h4><ul>'+tasks.map(function(x){return '<li><span></span>'+x[0]+'</li>'}).join('')+'<li><span></span>通知をオンにする（大事なことを取りこぼさない）</li></ul></div>'+
     '<div class="zm"><div class="zh"><img src="'+OWL+'" alt=""><div><b>どうやって進める？</b><small>どちらを選んでも大丈夫。あとから変えられます</small></div></div>'+
     '<a id="fhObZoom" class="zb" data-a="zoomgo" href="'+LINEU+'" target="_blank" rel="noopener">🎥 館長と一緒に進める<small>無料のZoomで、目標と進め方を相談（伴走）</small></a>'+
     '<button type="button" class="zs" data-a="selfgo">🚀 自分で進める<small>今週やることから、さっそく始める</small></button>'+
     '<p>館長と進める：押すと館長LINEに、名前・登録メール・診断の結果が入った文が出ます。そのまま送るだけ</p></div>'}
  else if(st===5){h='<img class="ow" src="'+OWL+'" alt="">'+dots(3)+'<h2>通知をオンにしておくと<br><em>取りこぼさない</em></h2><div class="wy"><ul><li><i>📦</i><span><b>在庫が切れたらすぐ分かる</b><br><small>止め忘れて売れてしまうのを防げる</small></span></li><li><i>💰</i><span><b>もらえる案件が出たら届く</b><br><small>数が少ない案件は早い者勝ち</small></span></li><li><i>📅</i><span><b>今週やることを届ける</b><br><small>うるさくしません</small></span></li></ul></div><button class="bt b" data-a="push">通知をオンにする</button><button class="gh" data-a="next">いまはしない</button>'}
  else if(st===6){var TG=['お小遣い作り','かんたん物販','ブランド品なおし','おかねを育てる','固定費見直し','お金の知識','節約・税金'];
    h='<img class="ow" src="'+OWL+'" alt="">'+dots(4)+'<h2>気になるものを<br>えらんでね（いくつでも）</h2><p class="s">選んだものの新しい情報を、先に届けます</p><div class="tg">'+TG.map(function(t){return '<button data-a="tag" data-v="'+t+'"'+(S.tags.indexOf(t)>=0?' class="on"':'')+'>'+t+'</button>'}).join('')+'</div><button class="bt o" data-a="done">はじめる！</button>'}
  EL.innerHTML='<div class="cd"><button type="button" class="xx" data-a="x" aria-label="閉じる">×</button>'+h+'</div>';
  if(st===4)zoomLink();var lg=EL.querySelector('.lg');if(lg)lg.scrollTop=lg.scrollHeight}
function pushOn(){return !!document.querySelector('.kp-row .sw')}
var LINEU=(function(){var a=document.querySelector('#nhLine a');return a&&a.href?a.href:'https://lin.ee/N3bt3gB'})(),OCU='https://line.me/ti/g2/L7w_jCfRmJo83RhsmRSwkKOkuwMXG3-yN39kQQ';
function zoomLink(){var G=S.G||{},ty=TYPES[G.ty]||{},A=S.A||{};var goal=G.ty==='fu'?'まずは相談から':((A.t==='1'?'1か月':A.t==='3'?'3か月':'半年')+'で月'+yen(G.a||0));
  function set(n,m){var t='初回Zoom相談（目標と進め方）をお願いします\n\nお名前：'+(n||'')+'\n登録メール：'+(m||'')+'\n型：'+(ty.n||'')+'\n目標：'+goal;var a=document.getElementById('fhObZoom');if(a)a.href='https://line.me/R/oaMessage/%40473rjhho/?'+encodeURIComponent(t)}
  set('','');var ms=window.$memberstackDom;if(ms&&ms.getCurrentMember)ms.getCurrentMember().then(function(r){var d=r&&r.data;if(!d)return;var f=d.customFields||{};set(f['first-name']||f.name||'',(d.auth&&d.auth.email)||'')}).catch(function(){})}
function lineDone(){return !!ls('fh_line')}
function claimLine(){var ms=window.$memberstackDom;if(!ms||!ms.getCurrentMember)return Promise.reject();return ms.getCurrentMember().then(function(r){var id=r&&r.data&&r.data.id;if(!id)throw 0;return fetch('https://finbook-streak.toasovie-unei888.workers.dev',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({member_id:id,line:1})})}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw 0;var got=(j.awarded||[]).some(function(x){return x.kind==='line'});if(j.coins!=null){try{var d=new Date(Date.now()+9*36e5).toISOString().slice(0,10);localStorage.setItem('fh_coin',JSON.stringify({v:+j.coins,d:d}))}catch(e){}if(window.setCoins)try{window.setCoins(j.coins)}catch(e){}var hc=document.getElementById('hdrCoin');if(hc&&!window.setCoins)hc.textContent=(+j.coins).toLocaleString()}return {got:got}})}
function nextFrom(st){if(st===0)return lineDone()?1:10;if(st===10)return 1;if(st===4){if(document.querySelector('.kp-row')&&!pushOn())return 5;return 6}return st+1}
function finishGoal(){var A=S.A,ty=judge(A),cap=capOf(ty,+A.h),a=+A.a;S.G={ty:ty,a:a,cap:cap};
  if(ty!=='fu'&&cap&&a>cap){S.G.why=(+A.h===0?'休みの日だけ':'1日'+(A.h==='60'?'1時間':A.h+'分'))+'だと、'+TYPES[ty].n+'で月'+yen(cap)+'くらいが現実的だよ。月'+yen(a)+'をめざすなら、時間をふやすか、長い目でやるのがいいかな。';S.G.canTime=A.h!=='60'&&ty!=='te';S.step=3}else{msg();S.step=4}}
function msg(){var G=S.G,A=S.A,t=TYPES[G.ty],first=Math.max(5000,Math.round(G.a/(+A.t>=3?3:1)/5000)*5000);
  G.msg=G.ty==='fu'?'余裕のお金を、まずは無料Zoomで「どう育てるか」相談しよう。いきなり大きく入れないのが大事だよ。':(t.tr.map(function(k){return {poi:'お小遣い作り',buppan:'かんたん物販',kotei:'固定費見直し',repair:'ブランド品なおし',trade:'おかねを育てる'}[k]}).join('＋')+' がいちばん近道。'+(+A.t>=3?'最初の1か月は月'+yen(Math.min(first,G.a))+'をめざそう。':'まずは1つ目からやってみよう。'))}
function save(){var g={zc:S.zc||'',ty:S.G.ty,a:S.G.a,t:S.A.t,ans:S.A,tags:S.tags,at:Date.now()};ls('fh_goal',g);ls('fh_ob',{done:1});
  var ms=window.$memberstackDom;if(ms&&ms.getMemberJSON&&ms.updateMemberJSON){ms.getMemberJSON().then(function(r){var j=(r&&r.data)||{};j.fhGoal=g;return ms.updateMemberJSON({json:j})}).catch(function(){})}}
function act(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
  if(a==='vid'){close();ls('fh_ob_vid',1);if(typeof window.fbPlayIntro==='function'){var nav=document.querySelector('#nhNav [data-k=home]');if(nav)nav.click();document.documentElement.classList.remove('fh-lock');window.fbPlayIntro();setTimeout(function(){var bx=document.getElementById('introBox');if(bx&&bx.offsetHeight>20)bx.scrollIntoView({block:'center',behavior:'smooth'})},300)}
    var r=document.createElement('button');r.id='fhObResume';r.type='button';r.textContent='▶ 見たら、次へ（目標づくり）';r.onclick=function(){r.remove();S.step=lineDone()?1:10;open()};document.body.appendChild(r);return}
  if(a==='x'){if(!ls('fh_goal')&&!(ls('fh_ob')||{}).done){var q=ls('fh_ob')||{};q.until=Date.now()+864e5;q.later=(q.later||0)+1;ls('fh_ob',q)}close();return}
  if(a==='zoomgo'||a==='selfgo'){S.zc=a==='zoomgo'?'zoom':'self';setTimeout(function(){S.step=nextFrom(4);draw()},a==='zoomgo'?800:0);return}
  if(a==='lj'){S.lj=1;ls('fh_lj',1);setTimeout(draw,600);return}
  if(a==='oj'){S.oj=1;ls('fh_oj',1);setTimeout(draw,600);return}
  if(a==='claim'){if(!(S.lj&&S.oj)||S.busy)return;S.busy=1;S.cl='受け取っています…';draw();claimLine().then(function(r){S.busy=0;ls('fh_line',1);S.cl=r.got?'🎉 10円分のコインをもらいました！':'✓ 受け取り済みです';draw();setTimeout(function(){S.cl='';S.step=1;draw()},1600)}).catch(function(){S.busy=0;S.cl='うまくいきませんでした。もう一度押してください';draw()});return}
  if(a==='next'){S.step=nextFrom(S.step);if(S.step===2){S.qi=0;S.log=[]}draw();return}
  if(a==='later'){var p=ls('fh_ob')||{};p.later=(p.later||0)+1;p.until=Date.now()+864e5;ls('fh_ob',p);close();return}
  if(a==='back'){S.qi--;S.log.splice(-2,2);draw();return}
  if(a==='ans'){var q=Q[S.qi],o=q.o[+b.getAttribute('data-i')];S.A[q.k]=o[0];S.log.push(['o',q.q],['u',o[1]]);S.qi++;if(S.qi>=Q.length)finishGoal();draw();return}
  if(a==='fix'){var v=b.getAttribute('data-v');if(v==='down')S.G.a=S.G.cap;if(v==='time'){S.A.h='60';S.G.ty=judge(S.A);S.G.cap=capOf(S.G.ty,60);if(S.G.a>S.G.cap)S.G.a=S.G.cap}msg();S.step=4;draw();return}
  if(a==='push'){close();var kb=document.querySelector('.kp-row button');if(kb)kb.click();var n=0,iv=setInterval(function(){n++;if((!document.querySelector('#kp.on')&&n>3)||n>120){clearInterval(iv);S.step=6;open()}},1000);return}
  if(a==='tag'){var t=b.getAttribute('data-v'),i=S.tags.indexOf(t);if(i>=0)S.tags.splice(i,1);else S.tags.push(t);b.classList.toggle('on');return}
  if(a==='done'){save();close();var first=TYPES[S.G.ty].tr[0];var tile=document.querySelector('#nhome [data-nh='+first+']');if(tile)setTimeout(function(){tile.click()},300);return}}
/* 目標を、副業をえらぶ画面に出す（おすすめの印も） */
setInterval(function(){var g=ls('fh_goal'),hub=document.getElementById('fhHub');if(!g||!hub)return;var ty=TYPES[g.ty];if(!ty)return;
  if(!document.getElementById('fhGoalPill')){var p=document.createElement('div');p.id='fhGoalPill';p.innerHTML='🎯 <em>あなたの型</em><span>'+ty.n+'</span><em style="background:#E06A2C">目標</em><b>'+(g.ty==='fu'?'まずは相談':'月'+yen(g.a))+'</b><span class="gm">見直す ›</span>';p.onclick=function(){S={step:2,qi:0,A:{},log:[],tags:g.tags||[]};open()};var vd=hub.querySelector('.vid');if(vd)hub.insertBefore(p,vd);}
  ty.tr.forEach(function(k,i){var bt=document.querySelector('#fhMap [data-f='+k+']');if(bt&&!bt.querySelector('.rec')){var r=document.createElement('em');r.className='rec';r.textContent=i?'おすすめ':'あなたに一番';bt.appendChild(r)}})},1000);
/* 始めるタイミング：ホームが出ていて、ほかの画面が開いていない時 */
var t0=Date.now(),tm=setInterval(function(){var p=ls('fh_ob')||{};if(p.done||ls('fh_goal')){clearInterval(tm);return}if(p.later>=3||(p.until&&Date.now()<p.until)){clearInterval(tm);return}
  if(Date.now()-t0<2500||!document.body.classList.contains('fh-ready'))return;var on=document.querySelector('#fbapp>.screen.on');if(!on||on.id!=='scr-home')return;
  if(document.querySelector('.sheet.on,#smSheet.on,#kp.on,#fhCoinPop,#fhSell.on'))return;clearInterval(tm);S.step=ls('fh_ob_vid')?(lineDone()?1:10):0;open()},1500);
window.fbGoalStart=function(k){S={step:k||1,qi:0,A:{},log:[],tags:[]};open()};
})();

/* ===== 初めてのビジネス（ゼロから一緒に事業を考える）：押すと説明と動画 → 公式LINEでZoom相談 ===== */
(function(){
var OWL='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b24aaa28bf72b2e55b67e33_fbh-owl.webp';
var LINE='https://lin.ee/N3bt3gB';
var VIDEO=''; /* 説明動画ができたら Vimeo の埋め込みURL（https://player.vimeo.com/video/…）を入れる */
var CS='#fhBiz{position:fixed;inset:0;z-index:2147481000;background:rgba(8,25,50,.6);display:flex;align-items:flex-end;justify-content:center;font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;color:#4A3622;animation:fhbF .2s ease}@keyframes fhbF{from{opacity:0}}@keyframes fhbU{from{transform:translateY(40px)}}'+
'#fhBiz .cd{position:relative;width:min(460px,100%);max-height:92%;overflow:auto;background:#FFFDF6;border-radius:28px 28px 0 0;padding:0 16px calc(18px + env(safe-area-inset-bottom,0px));animation:fhbU .3s ease;-webkit-overflow-scrolling:touch}'+
'#fhBiz .fbz-hd{display:block!important;margin:0 -16px;padding:18px 16px 14px;background:linear-gradient(#FF8DBE,#E0559A);color:#fff;text-align:center;position:relative}#fhBiz .fbz-hd img{width:70px;display:block;margin:0 auto 2px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}#fhBiz .fbz-hd b{display:block!important;font-size:24px;font-weight:900;text-shadow:0 2px 0 #A3306B}#fhBiz .fbz-hd span{display:block!important;font-size:13px;margin-top:2px}'+
'#fhBiz .x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#A3306B;font-size:20px;font-weight:900;cursor:pointer}'+
'#fhBiz .ld{margin-top:14px;background:#FFF0F6;border:2px solid #FFC9DF;border-radius:18px;padding:12px 14px}#fhBiz .ld b{display:block;font-size:17px;font-weight:900;color:#C23D7E;line-height:1.4}#fhBiz .ld p{margin:6px 0 0;font-size:14px;line-height:1.7}'+'#fhBiz .vd{margin:14px 0 0;border-radius:18px;overflow:hidden;aspect-ratio:16/9;background:#000}#fhBiz .vd iframe{width:100%;height:100%;border:0;display:block}'+
'#fhBiz h4{margin:16px 0 6px;font-size:15px;font-weight:900;color:#C23D7E}#fhBiz ul{margin:0;padding:0}#fhBiz li{list-style:none;display:flex;gap:10px;align-items:flex-start;padding:7px 0;font-size:14px;line-height:1.5;border-top:1px dashed #EFE4C9}#fhBiz li:first-child{border-top:0}'+
'#fhBiz li i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;background:#FFD9EA;color:#C23D7E;display:grid;place-items:center;font-size:13px;font-weight:900}#fhBiz li small{display:block;color:#7A6648;font-weight:700;font-size:12px}'+
'#fhBiz .bx{background:#fff;border:2px solid #F2E4C4;border-radius:18px;padding:6px 12px}'+
'#fhBiz .go{display:block;margin-top:16px;text-align:center;text-decoration:none;border-radius:18px;padding:15px;font-size:17px;font-weight:900;color:#fff;background:linear-gradient(#45C35A,#06A73A);box-shadow:0 5px 0 #04762A}#fhBiz .go:active{transform:translateY(4px);box-shadow:none}#fhBiz .nt{margin:8px 0 0;text-align:center;font-size:12px;color:#7A6648}';
function css(){if(document.getElementById('fh-biz-css'))return;var st=document.createElement('style');st.id='fh-biz-css';st.textContent=CS;document.head.appendChild(st)}
css();
window.fbOpenBiz=function(){css();if(document.getElementById('fhBiz'))return;var el=document.createElement('div');el.id='fhBiz';
 el.innerHTML='<div class="cd"><div class="fbz-hd"><button class="x" type="button" aria-label="閉じる">×</button><img src="'+OWL+'" alt=""><b>🚀 初めてのビジネス</b><span>（ゼロから一緒に事業を考える）</span><em style="display:inline-block;margin-top:6px;background:#fff;color:#C23D7E;border-radius:12px;padding:3px 12px;font-size:13px;font-style:normal;font-weight:900">Zoom無料相談・1時間</em></div>'+
 (window.fbIntroVid?window.fbIntroVid('biz'):'')+
 '<div class="ld"><b>あなただけのビジネスを、いっしょに作ります</b><p>趣味や好きなこと、得意なことまで聞いたうえで、あなたに合ったビジネスを館長がいっしょに考えます。</p></div>'+
 '<h4>こんな人におすすめ</h4><div class="bx"><ul><li><i>✓</i><span>副業の次は、<b>自分の事業</b>を持ちたい</span></li><li><i>✓</i><span>やりたいことはあるけど、<b>形にできない</b></span></li><li><i>✓</i><span>何から始めればいいか、<b>まだ決まっていない</b></span></li></ul></div>'+
 '<h4>Zoomでいっしょにやること</h4><div class="bx"><ul><li><i>1</i><span>好きなこと・得意なことを聞く<small>使える時間とお金も、いっしょに整理します</small></span></li><li><i>2</i><span>利益が出る形を考える<small>何を・誰に・いくらで売るかを決めます</small></span></li><li><i>3</i><span>最初の一歩を決める<small>次の日から動けるところまで落とし込みます</small></span></li></ul></div>'+
 '<h4>申しこみの流れ</h4><div class="bx"><ul><li><i>1</i><span>下のボタンから公式LINEを開く</span></li><li><i>2</i><span>出てきた文を、そのまま送る<small>名前と登録メールが入っています</small></span></li><li><i>3</i><span>日にちを決めて、Zoomで話す<small>無料・1時間です</small></span></li></ul></div>'+
 '<a class="go" id="fhBizGo" href="'+LINE+'" target="_blank" rel="noopener">公式LINEで無料相談を申しこむ</a><p class="nt">返信は平日10時〜19時です</p></div>';
 el.addEventListener('click',function(e){if(e.target===el||e.target.closest('.x')){el.remove()}});document.body.appendChild(el)
 var ms=window.$memberstackDom;function setL(n,m){var t='初めてのビジネスの無料Zoom相談をお願いします\n\nお名前：'+(n||'')+'\n登録メール：'+(m||'');var g=document.getElementById('fhBizGo');if(g)g.href='https://line.me/R/oaMessage/%40473rjhho/?'+encodeURIComponent(t)}
 setL('','');if(ms&&ms.getCurrentMember){ms.getCurrentMember().then(function(r){var d=r&&r.data;if(!d)return;var f=d.customFields||{};setL(f['first-name']||f.name||'',(d.auth&&d.auth.email)||'')}).catch(function(){})}
};
})();


/* ===== 各副業の上に「館長からひとこと」の説明＋1分動画（見るかは自由） ===== */
(function(){
var VB='https://finbook888moneyplan.webflow.io/push/hub/v/';var VID={biz:VB+'biz.mp4?v=2',repair:VB+'repair.mp4?v=2',trade:VB+'trade.mp4?v=2'}; /* 1分動画ができたら Vimeo の埋め込みURLを入れる */
var CS='.fhIn{margin:10px 0 12px;background:#FFFDF6;border:3px solid #fff;border-radius:20px;padding:12px 14px;box-shadow:0 4px 0 rgba(0,0,0,.12);font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;color:#4A3622;text-align:left;display:flex;gap:10px;align-items:flex-start}.fhIn img{width:52px;flex:none}.fhIn b{display:block;font-size:16px;font-weight:900;line-height:1.4;color:var(--c,#2A72C4)}.fhIn p{margin:5px 0 0;font-size:13.5px;line-height:1.7;font-weight:700}'+
'.fhVb{display:flex;align-items:center;gap:8px;width:100%;margin-top:10px;border:0;border-radius:14px;padding:10px 12px;background:#2A2A3A;color:#fff;font:inherit;font-size:14px;font-weight:900;cursor:pointer;text-align:left}.fhVb i{font-style:normal;width:26px;height:26px;border-radius:50%;background:#FFD45C;color:#4A3622;display:grid;place-items:center;font-size:12px;flex:none}.fhVb small{margin-left:auto;font-size:11px;color:#C9C9D6;font-weight:700}'+
'#fhVp{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}#fhVp .v{width:min(560px,100%);aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden}#fhVp iframe{width:100%;height:100%;border:0}#fhVp button{margin-top:14px;border:0;border-radius:20px;padding:10px 26px;font:inherit;font-size:15px;font-weight:900;background:#fff;color:#333}';
function css(){if(!document.getElementById('fh-in-css')){var s=document.createElement('style');s.id='fh-in-css';s.textContent=CS;document.head.appendChild(s)}}
var OWL='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b24aaa28bf72b2e55b67e33_fbh-owl.webp';
window.fbIntroVid=function(k){return VID[k]?'<button type="button" class="fhVb" data-fhv="'+k+'"><i>▶</i>1分の動画で見る<small>見なくてもOK</small></button>':''};
document.addEventListener('click',function(e){var b=e.target.closest('[data-fhv]');if(!b)return;e.preventDefault();e.stopPropagation();var u=VID[b.getAttribute('data-fhv')];if(!u)return;css();var o=document.createElement('div');o.id='fhVp';o.innerHTML='<div class="v"><video src="'+u+'" controls autoplay playsinline style="width:100%;height:100%;display:block;background:#000"></video></div><button type="button">とじる</button>';o.querySelector('button').onclick=function(){var v=o.querySelector('video');if(v)v.pause();o.remove()};document.body.appendChild(o)},true);
var TX={
 repair:{c:'#7A49BF',t:'館長の仕入れ先で、リペアを手伝えます',p:'ブランドバッグを安く仕入れて、きれいに直して、高く売る副業です。館長はブランドバッグを仕入れている場所を持っているので、そこでリペア（なおし）のお手伝いができます。'},
 trade:{c:'#C8402F',t:'トレード歴約10年の館長が解説します',p:'館長は高校生のころから金融の教育を受けてきて、トレードは約10年。チャートの見方、相場の仕組み、自動で売買するシステムのことまで、トレードと暗号通貨の知識をもとに解説します。投資でだまされた経験もあるので、だまされないための見分け方も伝えます。'}};
function card(k){css();var x=TX[k],d=document.createElement('div');d.className='fhIn';d.id='fhIn-'+k;d.style.setProperty('--c',x.c);d.innerHTML='<img src="'+OWL+'" alt=""><div><b>'+x.t+'</b><p>'+x.p+'</p>'+window.fbIntroVid(k)+'</div>';return d}
setInterval(function(){
 var r=document.getElementById('scr-repair');if(r&&!document.getElementById('fhIn-repair')){var h=r.querySelector('.rp-head');if(h)h.insertAdjacentElement('afterend',card('repair'))}
 var kc=document.getElementById('kc');if(kc&&kc.classList.contains('on')&&!document.getElementById('fhIn-trade')&&/Zoom/.test(kc.textContent)&&/相談しませんか/.test(kc.textContent)){var bx=kc.querySelector('.bx')||kc.firstElementChild;var t=card('trade');t.style.margin='10px 0';var im=t.querySelector('img');if(im)im.remove();var pf=bx.querySelector('p.f')||bx.querySelector('a');if(pf)bx.insertBefore(t,pf);else bx.appendChild(t)}
},700);
})();

/* ===== クーポンを先に読み込んでおく（押した瞬間に開けるように） ===== */
(function(){
document.addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('[data-k=coupon]')){var f=document.getElementById('cpFrame');if(f&&!f.src&&f.getAttribute('data-src'))f.src=f.getAttribute('data-src')+'?v='+Date.now()}},{passive:true,capture:true});
var t0=Date.now(),tm=setInterval(function(){
  if(!document.body.classList.contains('fh-ready')||Date.now()-t0<1500)return;
  clearInterval(tm);
  var go=function(){var f=document.getElementById('cpFrame');if(f&&!f.src&&f.getAttribute('data-src'))f.src=f.getAttribute('data-src')+'?v='+Date.now()};
  if(window.requestIdleCallback)requestIdleCallback(go,{timeout:1500});else setTimeout(go,300);
},1000);
})();


/* ===== お知らせ：一度開いたら赤い数字を消す（新しいお知らせが来たらまた出る） ===== */
(function(){
function sig(){return [].map.call(document.querySelectorAll('#nwList .tx'),function(e){return e.textContent.trim()}).join('|')}
function seen(){try{return localStorage.getItem('fh_nw')||''}catch(e){return ''}}
function upd(){var b=document.querySelector('#nhBell b');if(!b)return;var g=sig();b.style.display=g&&g===seen()?'none':''}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#nhBell')){try{localStorage.setItem('fh_nw',sig())}catch(x){}upd()}},true);
setInterval(upd,800);upd();
})();


/* ===== 経済ニュース：海外・日本の経済ニュースを、館長がやさしく要約（自動で増える） ===== */
(function(){
var API='https://finbook-news.toasovie-unei888.workers.dev/news';
var OWL='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6b24aaa28bf72b2e55b67e33_fbh-owl.webp';
var TC={'景気':'#2F8A36','金利':'#2A72C4','株・為替':'#7A49BF','物価':'#C2560F','暗号通貨':'#9A6A00','会社':'#4A6F99','海外':'#C8402F','お金':'#2F8A36','話題':'#C8402F','雑学':'#B03A78','恋愛とお金':'#D0457E','お店のウラ側':'#7A49BF','仕事・給料':'#2A72C4','節約':'#2F8A36','仮想通貨':'#9A6A00'};
var D=null,F='すべて',LV='すべて',TL={'金利':'ローン・貯金','景気':'世の中のお金','株・為替':'株・円とドル','暗号通貨':'仮想通貨'};function tl(t){return TL[t]||t}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function ago(t){var m=Math.round((Date.now()-t)/6e4);if(m<60)return Math.max(1,m)+'分前';var h=Math.round(m/60);if(h<24)return h+'時間前';return Math.round(h/24)+'日前'}
var CS='#fhNews{position:fixed;inset:0;z-index:2147480000;background:#F4F9FF;display:flex;flex-direction:column;font-family:"M PLUS Rounded 1c",sans-serif;font-weight:800;color:#3A2E22;animation:fhnU .25s ease}@keyframes fhnU{from{transform:translateY(30px);opacity:0}}'+
'#fhNews .hd{flex:none;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 10px;background:linear-gradient(#2E96E2,#5BB4EE);color:#fff;display:flex;align-items:center;gap:10px}#fhNews .hd img{width:46px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.2))}#fhNews .hd b{display:block;font-size:19px;font-weight:900;text-shadow:0 2px 0 #1C6FB0}#fhNews .hd small{display:block;font-size:12px;opacity:.95}#fhNews .x{margin-left:auto;flex:none;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.95);color:#2A72C4;font-size:22px;font-weight:900;cursor:pointer}'+
'#fhNews .ch{flex:none;display:flex;gap:6px;overflow-x:auto;padding:10px 12px 6px;-webkit-overflow-scrolling:touch}#fhNews .ch button{flex:none;border:2px solid #CFE0F2;background:#fff;color:#4A6F99;border-radius:16px;padding:6px 12px;font:inherit;font-size:13px;font-weight:900;cursor:pointer}#fhNews .ch button.on{background:#2A72C4;border-color:#2A72C4;color:#fff}'+
'#fhNews .ls{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 12px calc(20px + env(safe-area-inset-bottom,0px))}'+
'#fhNews .cd{background:#fff;border-radius:20px;padding:13px 14px;margin-top:10px;box-shadow:0 3px 0 #DCE8F4}#fhNews .tp{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#8A9BB0}#fhNews .tg{color:#fff;border-radius:10px;padding:2px 9px;font-size:11.5px;font-weight:900}#fhNews .nw{background:#E0402C;color:#fff;border-radius:8px;padding:1px 6px;font-size:10.5px}'+
'#fhNews h3{margin:7px 0 6px;font-size:17px;line-height:1.4;font-weight:900}#fhNews ul{margin:0;padding:0}#fhNews li{list-style:none;position:relative;padding:3px 0 3px 16px;font-size:14px;line-height:1.55;font-weight:700}#fhNews .lvr{display:flex;gap:6px;align-items:center;margin:0 0 8px;overflow-x:auto}#fhNews .lvr span{font-size:12px;font-weight:900;color:#5A6B7E;flex:none}#fhNews .lvr button{flex:none;border:2px solid #CFE0F0;background:#fff;border-radius:14px;padding:4px 12px;font:inherit;font-size:13px;font-weight:900;color:#3A4A5C;cursor:pointer}#fhNews .lvr button.on{background:#1C6FB8;border-color:#1C6FB8;color:#fff}#fhNews .lvb{border-radius:8px;padding:1px 7px;font-size:11px;font-weight:900}#fhNews .lv1{background:#E3F7EA;color:#17713A}#fhNews .lv2{background:#FFF1E0;color:#A35400}#fhNews .lv3{background:#EFE9FB;color:#5B3DB0}#fhNews .he{margin-top:8px;background:#FFF0F6;border-radius:12px;padding:9px 11px;font-size:14px;line-height:1.65;font-weight:800;color:#5A2A44}#fhNews .he b{display:block;font-size:12px;color:#B03A78;margin-bottom:2px}#fhNews li b{display:inline-block;color:#1C6FB8;font-size:12px;background:#E8F3FC;border-radius:6px;padding:0 6px;margin-right:6px}#fhNews .mr{margin-top:8px;background:#F4F9FE;border-radius:12px;padding:8px 10px}#fhNews .mr summary{font-size:13px;font-weight:900;color:#1C6FB8;cursor:pointer;list-style:none}#fhNews .mr summary::-webkit-details-marker{display:none}#fhNews .mr p{margin:6px 0 0;font-size:14px;line-height:1.7;font-weight:700;color:#3A4A5C}#fhNews li:before{content:"";position:absolute;left:3px;top:11px;width:7px;height:7px;border-radius:50%;background:#5BB4EE}'+
'#fhNews .wd{margin-top:8px;background:#FFF7E0;border-radius:12px;padding:7px 10px;font-size:12.5px;line-height:1.5;color:#7A5A12}#fhNews .kc{display:flex;gap:8px;align-items:flex-start;margin-top:8px;background:#EEF6FF;border-radius:14px;padding:8px 10px;font-size:13px;line-height:1.5;color:#174C8C}#fhNews .kc img{width:30px;flex:none}'+
'#fhNews .ft{display:flex;align-items:center;margin-top:9px;font-size:11px;color:#9AA8B8}#fhNews .ft a{margin-left:auto;color:#2A72C4;font-weight:900;text-decoration:none;font-size:12.5px}#fhNews .em{text-align:center;padding:40px 10px;color:#8A9BB0;font-size:14px}#fhNews .nt{margin:14px 4px 0;font-size:11px;line-height:1.6;color:#9AA8B8;text-align:center}'+
'#fhNews .sg{flex:none;display:flex;gap:6px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 8px;background:#1E2A38}#fhNews .sg button{flex:1;border:0;border-radius:14px;padding:9px 4px;font:inherit;font-size:14px;font-weight:900;background:rgba(255,255,255,.12);color:#fff;cursor:pointer}#fhNews .sg button.on{background:#FFD45C;color:#4A3622}#fhNews.tab{z-index:58}#fhNews.tab .hd{padding-top:10px}#fhNews.tab .x{display:none}#fhNews.tab .ls{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))}'+
'#fhNewsBtn{position:relative}#fhNewsBtn .dot{position:absolute;top:-2px;right:4px;background:#E0402C;color:#fff;border-radius:8px;padding:0 5px;font-size:10px;font-weight:900;font-style:normal;border:2px solid #fff;line-height:1.5}';
function css(){if(!document.getElementById('fh-news-css')){var st=document.createElement('style');st.id='fh-news-css';st.textContent=CS;document.head.appendChild(st)}}
function load(){return fetch(API,{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){D=j;mark();return j}).catch(function(){return D})}
function mark(){var b=document.getElementById('fhNewsBtn');if(!b||!D||!D.items||!D.items.length)return;var seen=+ls('fh_news_seen')||0,n=D.items.filter(function(x){return x.at>seen}).length;var d=b.querySelector('.dot');if(n>0&&seen){if(!d){d=document.createElement('em');d.className='dot';b.appendChild(d)}d.textContent=n>9?'9+':n}else if(!seen&&D.items.length){if(!d){d=document.createElement('em');d.className='dot';b.appendChild(d)}d.textContent='NEW'}else if(d)d.remove()}
function draw(el){var it=(D&&D.items)||[],seen=+ls('fh_news_seen')||0;var tags=['すべて'];it.forEach(function(x){if(tags.indexOf(x.tag)<0)tags.push(x.tag)});
  var lvb=el.querySelector('.lvr');if(!lvb){lvb=document.createElement('div');lvb.className='lvr';var chb=el.querySelector('.ch');chb.parentNode.insertBefore(lvb,chb)}lvb.innerHTML='<span>レベル</span>'+['すべて','初級','中級','上級'].map(function(l){return '<button type="button" data-l="'+l+'"'+(l===LV?' class="on"':'')+'>'+l+'</button>'}).join('');
  var list=it.filter(function(x){return (F==='すべて'||x.tag===F)&&(LV==='すべて'||(x.level||'中級')===LV)});
  el.querySelector('.ch').innerHTML=tags.map(function(t){return '<button type="button" data-t="'+esc(t)+'"'+(t===F?' class="on"':'')+'>'+esc(tl(t))+'</button>'}).join('');
  el.querySelector('.ls').innerHTML=(list.length?list.map(function(x){var c=TC[x.tag]||'#2F8A36';return '<div class="cd"><div class="tp"><span class="tg" style="background:'+c+'">'+esc(tl(x.tag))+'</span>'+(x.level?'<span class="lvb lv'+(x.level==='初級'?1:x.level==='中級'?2:3)+'">'+esc(x.level)+'</span>':'')+(x.lang==='en'?'🌏 海外':'🇯🇵 日本')+'<span>・'+ago(x.at)+'</span>'+(seen&&x.at>seen?'<span class="nw">NEW</span>':'')+'</div><h3>'+esc(x.title)+'</h3><ul>'+(x.points||[]).map(function(p){var m=String(p).match(/^([^：:]{2,12})[：:]\s*(.+)$/);return '<li>'+(m?'<b>'+esc(m[1])+'</b>'+esc(m[2]):esc(p))+'</li>'}).join('')+'</ul>'+(x.more?'<details class="mr"><summary>▼ もっとくわしく読む</summary><p>'+esc(String(x.more).replace(/^もっとくわしく[：:]\s*/,''))+'</p></details>':'')+(x.hee?'<div class="he"><b>へぇ〜ポイント</b>'+esc(x.hee)+'</div>':'')+(x.word?'<div class="wd">📖 '+esc(x.word)+'</div>':'')+(x.kancho?'<div class="kc"><img src="'+OWL+'" alt=""><span>'+esc(x.kancho)+'</span></div>':'')+'<div class="ft">出どころ：'+esc(x.src)+'<a href="'+esc(x.link)+'" target="_blank" rel="noopener">元の記事 ›</a></div></div>'}).join(''):'<p class="em">ニュースを集めています。少しあとで開いてみてください</p>')+
   '<p class="nt">海外や日本の経済ニュースを、AIがやさしく要約しています。細かいところは元の記事で確かめてください。新しいニュースは自動で増えます</p>'}
window.fbNews=function(opt){css();opt=opt||{};var el=document.getElementById('fhNews');if(el)return;el=document.createElement('div');el.id='fhNews';if(opt.tab)el.className='tab';
  el.innerHTML=(opt.tab?'<div class="sg"><button type="button" data-g="feed">▶ ショート</button><button type="button" data-g="list">📚 カテゴリー</button><button type="button" class="on">📰 ニュース</button></div>':'')+'<div class="hd"><img src="'+OWL+'" alt=""><div><b>📰 経済ニュース</b><small>話題のニュースを館長がやさしく解説</small></div><button class="x" type="button" aria-label="閉じる">×</button></div><div class="ch"></div><div class="ls"><p class="em">読みこみ中…</p></div>';
  document.body.appendChild(el);
  el.addEventListener('click',function(e){var g=e.target.closest('[data-g]');if(g){var m=g.getAttribute('data-g');el.remove();var t=document.querySelector('#lfWrap .lf-seg [data-m='+m+']')||document.querySelector('#scr-learn .lf-mode [data-m='+m+']');if(t)t.click();return}if(e.target.closest('.x')){el.remove();return}var lb=e.target.closest('[data-l]');if(lb){LV=lb.getAttribute('data-l');draw(el);el.querySelector('.ls').scrollTop=0;return}var b=e.target.closest('[data-t]');if(b){F=b.getAttribute('data-t');draw(el);el.querySelector('.ls').scrollTop=0}});
  var show=function(){draw(el);var top=D&&D.items&&D.items[0];if(top)ls('fh_news_seen',String(Math.max(top.at,+ls('fh_news_seen')||0)));mark()};
  if(D)show();load().then(show)};
setTimeout(function(){load()},4000);setInterval(load,15*6e4);setInterval(mark,2000);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#nhNav')){var n=document.querySelector('#fhNews.tab');if(n)n.remove()}},true);
})();

/* ===== まなぶ：「ショート／カテゴリー／ニュース」の3つに。知識の一覧にも経済ニュース ===== */
(function(){
function open(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(window.fbNews)window.fbNews({tab:true})}
setInterval(function(){
  [].forEach.call(document.querySelectorAll('#lfWrap .lf-seg,#scr-learn .lf-mode'),function(sg){if(sg.querySelector('.fh-ntab'))return;var b=document.createElement('button');b.type='button';b.className='fh-ntab';b.textContent=sg.classList.contains('lf-mode')?'📰 ニュース':'ニュース';b.addEventListener('click',open,true);sg.appendChild(b)});
  var c=document.querySelector('#lfChips .fh-nchip');if(c)c.remove();
  var g=document.getElementById('subB');
  if(g&&!g.querySelector('.fh-ncard')){var a=document.createElement('a');a.className='lg kv-card fh-ncard';a.href='#';a.innerHTML='<span class="th pic"><img src="/push/hub/news-thumb.jpg" alt=""></span><span class="bd"><span class="nm">経済ニュース</span><span class="ds">毎日ふえる・館長がやさしく要約</span><span class="pill">▶ 見る</span></span>';a.addEventListener('click',open,true);g.insertBefore(a,g.firstChild)}
},800);
})();

/* ===== 売れたら：送る写真3枚の見本（名前・メール・受注番号は消してある） ===== */
(function(){
var IM='/push/hub/img/rei/',R=[
 ['rei1.webp','メルカリの売れた画面','「SOLD」と売れた値段が見える画面'],
 ['rei2.webp','DADAの原価の写真','商品名と値段（原価）が見える画面'],
 ['rei3.webp','DADAの注文完了画面','受注番号が見える画面（番号は消してあります）']];
var CS='#fhRei{margin:10px 0 4px;padding:10px;border-radius:16px;background:#FFF8E6;border:2px dashed #F2B36B}#fhRei p{margin:0 0 8px;font-size:13px;font-weight:900;color:#8A4B0F}#fhRei .r{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#fhRei button{position:relative;border:0;padding:0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 3px 0 rgba(0,0,0,.12);cursor:pointer;font:inherit;text-align:center}#fhRei img{display:block;width:100%;height:104px;object-fit:cover;object-position:top}#fhRei button em{position:absolute;top:4px;left:4px;background:#E0402C;color:#fff;font-style:normal;font-size:11px;font-weight:900;border-radius:8px;padding:1px 6px}#fhRei button span{display:block;padding:5px 3px 6px;font-size:11px;font-weight:900;color:#4A3622;line-height:1.3}'+
'#fhReiV{position:fixed;inset:0;z-index:2147483100;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 18px;box-sizing:border-box}#fhReiV .h{color:#fff;text-align:center;margin-bottom:10px}#fhReiV .h b{display:block;font-size:18px;font-weight:900}#fhReiV .h small{font-size:13px;color:#FFE27A;font-weight:800}#fhReiV img{max-width:100%;max-height:68vh;border-radius:12px;background:#fff}#fhReiV .n{display:flex;gap:10px;margin-top:12px}#fhReiV .n button{border:0;border-radius:14px;padding:11px 16px;font:inherit;font-weight:900;font-size:15px;background:#fff;color:#4A3622;cursor:pointer}#fhReiV .n button.c{background:#E0402C;color:#fff}#fhReiV .n button:disabled{opacity:.35}';
function view(i){var v=document.getElementById('fhReiV');if(!v){v=document.createElement('div');v.id='fhReiV';document.body.appendChild(v);v.onclick=function(e){var a=e.target.getAttribute('data-r');if(a==='x'||e.target===v)v.remove();else if(a)view(+a)}}
  var x=R[i];v.innerHTML='<div class="h"><b>見本 '+(i+1)+'／3　'+x[1]+'</b><small>赤い枠のところが写っていればOK</small><br><small style="color:#fff">'+x[2]+'</small></div><img alt="" src="'+IM+x[0]+'"><div class="n"><button data-r="'+(i-1)+'"'+(i?'':' disabled')+'>‹ 前</button><button class="c" data-r="x">とじる</button><button data-r="'+(i+1)+'"'+(i<2?'':' disabled')+'>次 ›</button></div>'}
setInterval(function(){var rp=document.getElementById('bp-rep');if(!rp||document.getElementById('fhRei'))return;var sh=rp.querySelector('.shots');if(!sh)return;
  if(!document.getElementById('fh-rei-css')){var s=document.createElement('style');s.id='fh-rei-css';s.textContent=CS;document.head.appendChild(s)}
  var d=document.createElement('div');d.id='fhRei';d.innerHTML='<p>📸 見本：この3枚を送ります（タップで大きく）</p><div class="r">'+R.map(function(x,i){return '<button type="button" data-i="'+i+'"><em>見本'+(i+1)+'</em><img alt="" loading="lazy" src="'+IM+x[0]+'"><span>'+x[1]+'</span></button>'}).join('')+'</div>';
  d.onclick=function(e){var b=e.target.closest('button[data-i]');if(b)view(+b.getAttribute('data-i'))};
  sh.parentNode.insertBefore(d,sh)},1000);
})();

/* ===== ポイ活：始めた人の数・みんなが受け取った額・あなたがもらえる額・ランキング・時給・押したらコイン ===== */
(function(){
var API='https://finbook-agent-register.toasovie-unei888.workers.dev/poi/';
var IT=[["p1","届いた商品を、送り返すだけ","毎月10,000〜15,000円",10000,2,1],["p2","Zoomで説明を聞いて、そのとおりに進める","毎月5,000円",5000,3,1],["p3","10,000円入れて、すぐ引き出す","約5,000〜10,000円",5000,2,1],["p4","仮想通貨を20,000円分買って、すぐ売る","4,000円",4000,3,0],["p5","仮想通貨のアプリに10,000円入れる","1,000円",1000,3,0],["p6","投資のアプリで1回売り買いする","5,000円",5000,3,0],["p7","仮想通貨のアプリで10,000円分売り買いする","4,000円",4000,3,0],["p8","FXのアプリに8つ登録するだけ","40,000円",40000,2,0],["p9","投資のアプリに登録するだけ","5,000円分",5000,1,0],["pa","TikTokの軽いアプリを入れて登録する","2,750円",2750,1,0],["pb","仮想通貨のアプリに、招待コードで登録","1,500円",1500,1,0],["pc","ネット銀行の口座をアプリで作る","1,500円",1500,1,0],["pd","仮想通貨のアプリに、招待リンクで登録","1,500円",1500,1,0],["pe","仮想通貨のアプリに、招待コードで登録","1,000円",1000,1,0],["pf","仮想通貨のアプリに、紹介コードで登録","1,000円",1000,1,0],["pg","お金のアプリに登録して、1,000円入れる","1,500円",1500,2,0],["ph","楽天ポイントで仮想通貨を1回買う","500円",500,2,0],["pi","三菱UFJ銀行の口座をスマホで作る","20,000円",20000,2,0],["pj","楽天銀行の口座をスマホで作る","13,000円",13000,2,0],["pk","みずほ銀行の口座をスマホで作る","10,000円",10000,2,0],["pl","SBI新生銀行の口座をスマホで作る","1,500円",1500,2,0],["pm","株のアプリに登録して、100円だけ買う","16,000円",16000,2,0],["pn","積み立てのアプリで5,000円積み立てる","11,000円",11000,2,0],["po","株のアプリに登録して、100円だけ買う","8,000円",8000,2,0],["pp","株のアプリに登録して、NISAを始める","7,000円",7000,2,0],["pq","株のアプリに登録するだけ","1,500円",1500,2,0],["pr","株のアプリに登録するだけ","1,000円",1000,2,0],["ps","投資のアプリに10,000円入れる","3,000円",3000,3,0],["pt","クレジットカードを作る（年会費0円）","15,000円",15000,2,0],["pu","クレジットカードを作る（年会費0円）","12,000円",12000,2,0],["pv","クレジットカードを作る（年会費0円）","10,000円",10000,2,0],["pw","クレジットカードを作る（年会費0円）","8,000円",8000,2,0],["px","クレジットカードを作る（年会費0円）","5,000円",5000,2,0],["py","カードを作って、5,000円使う","5,000円",5000,2,0],["pz","クレジットカードを作る（年会費0円）","4,000円",4000,2,0],["p10","クレジットカードを作る（年会費0円）","2,400円",2400,2,0],["p11","5つのサイトに無料で登録する","合計約2,100円",2110,1,0],["p12","動画アプリを無料で試して、31日以内にやめる","2,000円",2000,1,0],["p13","カーシェアに無料で登録するだけ","1,500円",1500,1,0],["p14","動画アプリを無料で試して、期間内にやめる","550円",550,1,0],["p15","レンタルを無料で試して、30日以内にやめる","400円",400,1,0],["p16","仕事探しのサイトに登録して、経歴を書く","2,000円",2000,2,0],["p17","動画を10分見て、期間内にやめる","500円",500,2,0],["p18","男性向けのアンケートに登録して、電話で説明を聞く","11,000円",11000,3,0],["p1e","保険の人の話を聞くだけ","最大35,000円",35000,3,0],["p1g","お客さんとしてお店に行き、感想を報告する","1件2,000〜3,000円",3000,3,0],["p1l","時計の抽選に申し込んで、当たったらお店へ","来店30,000円〜",0,4,0],["p1m","住宅展示場を1〜2時間見学する","PayPay 20,000円",20000,4,1],["p1n","住宅展示場を30分見学する","1社5,000円",5000,4,0]]; /* [id,やること,もらえる額,目安の円,手間(1〜4),全プランで使える] */
var MIN={1:5,2:20,3:60,4:240},DEF=['p1','p2','p1m','p3'],FULLP=['prc_--92a40drq','prc_--dz6o0vm7'];
var S=null,PL=null,busy={};
function yen(n){return Math.round(n).toLocaleString('ja-JP')}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function by(id){for(var i=0;i<IT.length;i++)if(IT[i][0]===id)return IT[i]}
function hourly(x){if(!x||!x[3]||!MIN[x[4]])return 0;return Math.round(x[3]*60/MIN[x[4]]/100)*100}
function st(id){try{var d=JSON.parse(localStorage.getItem('pk3-done')||'{}');var v=d[id];return typeof v==='number'?v:(v?1:0)}catch(e){return 0}}
function tok(){try{return window.$memberstackDom&&$memberstackDom.getMemberCookie&&$memberstackDom.getMemberCookie()}catch(e){return null}}
function plan(){if(PL!==null)return;PL='?';var ms=window.$memberstackDom;if(!ms||!ms.getCurrentMember){PL=null;return}
  ms.getCurrentMember().then(function(r){var pc=(r&&r.data&&r.data.planConnections)||[];PL=pc.some(function(p){var py=p.payment||{};return (p.active!==false)&&(FULLP.indexOf(py.priceId)>=0||(+py.amount||0)>=2999)})?'all':'free';draw()}).catch(function(){PL='free';draw()})}
function usable(x){return PL==='all'||x[5]===1}
function stats(){fetch(API+'stats',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){S=j;draw()}).catch(function(){})}
var CS='#fhPoi{margin:0 0 14px}#fhPoi .cnt{display:flex;gap:8px;margin-bottom:10px}#fhPoi .cnt div{flex:1;border-radius:16px;padding:10px 8px;text-align:center;background:linear-gradient(#FF8A5C,#E0402C);color:#fff;box-shadow:0 4px 0 #A3281A}#fhPoi .cnt div+div{background:linear-gradient(#4FC36A,#2F8A36);box-shadow:0 4px 0 #1B5E22}#fhPoi .cnt small{display:block;font-size:11px;font-weight:800;opacity:.95}#fhPoi .cnt b{display:block;font-size:26px;font-weight:900;line-height:1.15}#fhPoi .cnt b i{font-style:normal;font-size:14px;margin-left:2px}#fhPoi .cnt b.up{animation:fhPU .7s}@keyframes fhPU{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}'+
'#fhPoi .mt{border-radius:18px;padding:12px 14px;background:#fff;border:3px solid #FFC94D;box-shadow:0 4px 0 rgba(0,0,0,.08);margin-bottom:10px}#fhPoi .mt small{font-size:12px;font-weight:800;color:#8A6A2E}#fhPoi .mt b{display:block;font-size:34px;font-weight:900;color:#E0402C;line-height:1.1}#fhPoi .mt b span{font-size:13px;color:#8A6A2E;margin-left:6px}#fhPoi .mt .bar{height:12px;border-radius:8px;background:#F1E7D2;overflow:hidden;margin:8px 0 4px}#fhPoi .mt .bar i{display:block;height:100%;background:linear-gradient(90deg,#FFC94D,#2F8A36);border-radius:8px;transition:width .8s}#fhPoi .mt p{margin:0;font-size:12px;font-weight:800;color:#6B5A3A}#fhPoi .mt p em{font-style:normal;color:#2A72C4}'+
'#fhPoi .rk{border-radius:18px;background:linear-gradient(#FFF6DB,#fff);border:3px solid #F2B336;padding:12px;box-shadow:0 4px 0 rgba(0,0,0,.08)}#fhPoi .rk{margin-bottom:12px}#fhPoi .rk h4{margin:0 0 12px;font-size:19px;font-weight:900;color:#8A4B0F}#fhPoi .r1{border-radius:16px;background:#fff;padding:12px;border:2px solid #FFD66B;position:relative}#fhPoi .r1 .md{position:absolute;top:-12px;left:10px;background:linear-gradient(#FFD34D,#E9A400);color:#5A3A00;font-weight:900;font-size:12px;border-radius:10px;padding:2px 9px;box-shadow:0 2px 0 #A87400}#fhPoi .r1 h5{margin:6px 0 4px;font-size:18px;font-weight:900;color:#3A2A12;line-height:1.35}#fhPoi .r1 .am{font-size:22px;font-weight:900;color:#E0402C}#fhPoi .tg{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}#fhPoi .tg span{font-size:12px;font-weight:900;border-radius:10px;padding:3px 8px;background:#FFF1E0;color:#B5531A}#fhPoi .tg span.hw{background:#E8F7EC;color:#1B7A34}#fhPoi .tg span.pp{background:#FFE6E3;color:#C8402F}'+
'#fhPoi .go{display:block;width:100%;border:0;border-radius:16px;padding:13px;background:linear-gradient(#FF8A5C,#E0402C);color:#fff;font:inherit;font-size:18px;font-weight:900;box-shadow:0 5px 0 #A3281A;cursor:pointer}#fhPoi .go:active{transform:translateY(4px);box-shadow:none}#fhPoi .go small{display:block;font-size:11px;opacity:.95}#fhPoi .rr{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin-top:10px;border:2px solid #FFD66B;border-radius:16px;background:#fff;padding:12px 10px;font:inherit;text-align:left;box-shadow:0 3px 0 rgba(0,0,0,.08);cursor:pointer}#fhPoi .rr i{font-style:normal;font-size:28px}#fhPoi .rr span{flex:1;font-size:15px;font-weight:900;color:#3A2A12;line-height:1.35}#fhPoi .rr span small{display:block;font-size:12px;color:#1B7A34}#fhPoi .rr small{color:#C8402F!important}#fhPoi .rr i.n{font-size:12px;font-weight:900;background:#F1E7D2;color:#8A4B0F;border-radius:8px;padding:3px 6px;white-space:nowrap}#fhPoi .rr .g2{flex:none;border:0;border-radius:12px;padding:9px 11px;background:linear-gradient(#FF8A5C,#E0402C);color:#fff;font:inherit;font-size:13px;font-weight:900;box-shadow:0 3px 0 #A3281A;cursor:pointer;white-space:nowrap}#fhPoi .rr .g2:active{transform:translateY(3px);box-shadow:none}'+
'#fhPoiHw{display:inline-block;margin:6px 0 2px;font-size:13px;font-weight:900;color:#1B7A34;background:#E8F7EC;border-radius:10px;padding:4px 10px}'+
'#fhCoinPop{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%) scale(.6);z-index:2147483200;background:linear-gradient(#FFE27A,#F2B336);color:#5A3A00;border-radius:24px;padding:18px 26px;text-align:center;font-weight:900;box-shadow:0 8px 0 #A87400,0 10px 30px rgba(0,0,0,.25);opacity:0;transition:all .25s;pointer-events:none}#fhCoinPop.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#fhCoinPop b{display:block;font-size:40px;line-height:1.1}#fhCoinPop small{font-size:13px}';
function pop(add,msg){var p=document.getElementById('fhCoinPop');if(!p){p=document.createElement('div');p.id='fhCoinPop';document.body.appendChild(p)}p.innerHTML='🪙<b>+'+add+'コイン</b><small>'+esc(msg)+'</small>';p.classList.add('on');clearTimeout(p.__t);p.__t=setTimeout(function(){p.classList.remove('on')},1800)}
function send(kind,id){var k=kind+id;if(busy[k])return;busy[k]=1;var t=tok();if(!t)return;
  fetch(API+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:t,id:id})}).then(function(r){return r.json()}).then(function(j){
    if(!j||!j.ok)return;if(S&&j.people){if(j.people>S.people){S.people=j.people;S.__up=1}S.rank=S.rank||{};if(kind==='start'&&j.fresh)S.rank[id]=j.n}
    if(j.add>0)pop(j.add,kind==='start'?'やると決めたボーナス！':'申し込みおつかれさま！');draw()}).catch(function(){})}
var ORDER=['p1','pmon','p1e','p2','p8'],MON={pmon:['pmon','モニターを、Zoomでまとめて申し込む','合計 25,000〜150,000円',25000,3,1]};
var NM={p2:'FX（XM・HFM）：Zoomで説明を聞いて進めるだけ',p8:'FX：アプリに8つ登録するだけ',p1e:'保険の人の話を聞くだけ'};
function item(id){var x=MON[id]||by(id);if(x&&NM[id]){x=x.slice();x[1]=NM[id]}return x}
function rankList(){return ORDER.map(item).filter(Boolean)}
function draw(){var pk=document.getElementById('pk3');if(!pk)return;plan();
  if(!document.getElementById('fh-poi-css')){var s=document.createElement('style');s.id='fh-poi-css';s.textContent=CS;document.head.appendChild(s)}
  var box=document.getElementById('fhPoi');if(!box){box=document.createElement('div');box.id='fhPoi';var anchor=document.getElementById('pk3-stats');if(anchor)anchor.style.display='none';pk.insertBefore(box,pk.firstChild);box.style.marginTop='10px';
    box.addEventListener('click',function(e){var b=e.target.closest('[data-fhgo]');if(!b)return;var id=b.getAttribute('data-fhgo'),x0=item(id);if(id==='pmon'){send('start',id);var mo=document.getElementById('pk3-mon');if(mo&&mo.offsetParent){mo.scrollIntoView({behavior:'smooth',block:'start'});mo.style.boxShadow='0 0 0 4px #FFC94D';setTimeout(function(){mo.style.boxShadow=''},1800)}else window.open('https://s.lmes.jp/landing-qr/2012767897-HFFa0zFg?uLand=iJAZFB','_blank','noopener');return}if(x0&&usable(x0))send('start',id);
      var t=document.createElement('button');t.type='button';t.setAttribute('data-open',id);t.style.display='none';pk.appendChild(t);
      var c=document.getElementById('pk3-'+id);if(c&&!c.classList.contains('op'))t.click();t.remove();
      setTimeout(function(){var c2=document.getElementById('pk3-'+id);if(c2){c2.scrollIntoView({behavior:'smooth',block:'start'});c2.style.boxShadow='0 0 0 4px #FFC94D';setTimeout(function(){c2.style.boxShadow=''},1800)}},80)})}
  var U=IT.filter(usable),tot=0,mv=0,got=0,lock=0;U.forEach(function(x){tot+=x[3];var s=st(x[0]);if(s>=1)mv+=x[3];if(s>=3)got+=x[3]});
  if(PL==='free')IT.forEach(function(x){if(x[5]!==1)lock+=x[3]});
  var R=(S&&S.rank)||{},L=rankList(),h='';
  if(L.length){var a=L[0],ha=hourly(a);
    h+='<div class="rk"><h4>👑 みんなが選んでるランキング</h4><div class="r1"><span class="md">🥇 1位</span><h5>'+esc(a[1])+'</h5><div class="am">'+esc(a[2])+'</div><div class="tg">'+(ha?'<span class="hw">⚡ 時給にすると 約'+yen(ha)+'円</span>':'')+(R[a[0]]?'<span class="pp">🔥 '+R[a[0]]+'人が選んだ</span>':'')+'</div><button type="button" class="go" data-fhgo="'+a[0]+'">これをやる<small>押すと +5コイン</small></button></div>';
    var MD=['🥈','🥉','4位','5位'];
    L.slice(1).forEach(function(x,i){var hx=hourly(x),lk=!usable(x);h+='<div class="rr"><i'+(i>1?' class="n"':'')+'>'+MD[i]+'</i><span>'+esc(x[1])+'<small>'+esc(x[2])+(hx?'　⚡ 時給 約'+yen(hx)+'円':'')+(R[x[0]]?'　🔥 '+R[x[0]]+'人':'')+(lk?'　🔒 コンプリート':'')+'</small></span><button type="button" class="g2" data-fhgo="'+x[0]+'">'+(lk?'見る ›':'これをやる ›')+'</button></div>'});
    h+='</div>'}
  h+='<div class="cnt"><div><small>🔥 これまでに始めた人</small><b class="'+(S&&S.__up?'up':'')+'">'+(S?yen(S.people):'…')+'<i>人</i></b></div><div><small>💰 みんなが受け取った額</small><b>'+(S?'約'+yen(S.yen/10000)+'<i>万円</i>':'…')+'</b></div></div>';
  h+='<div class="mt"><small>あなたが今もらえるお金</small><b>¥'+yen(tot-got)+'<span>まだ受け取っていません</span></b><div class="bar"><i style="width:'+(tot?Math.max(2,Math.round(mv/tot*100)):0)+'%"></i></div><p>動き出した額 <em>¥'+yen(mv)+'</em>　受け取った額 <em>¥'+yen(got)+'</em>'+(lock?'<br>コンプリートにすると、さらに ¥'+yen(lock)+' 分の案件が使えます':'')+'</p></div>';
  if(box.__h!==h){box.__h=h;box.innerHTML=h;if(S)S.__up=0}
  /* 「あなたの1件」にも時給を出す */
  var pick=document.querySelector('#pk3-pick .pk-one');if(pick&&!pick.querySelector('#fhPoiHw')){var nx=pick.querySelector('[data-qnext],[data-applied]');var id=nx&&(nx.getAttribute('data-qnext')||nx.getAttribute('data-applied'));var x=id&&by(id),hw=hourly(x);var am=pick.querySelector('.po-amt');if(hw&&am){var e=document.createElement('div');e.id='fhPoiHw';e.textContent='⚡ 時給にすると 約'+yen(hw)+'円';am.parentNode.insertBefore(e,am.nextSibling)}}}
/* 元からある「これをやる」「申し込んだ！」「申し込んだら押す」でもコインと人数を数える */
document.addEventListener('click',function(e){var t;if(!document.getElementById('pk3'))return;
  if((t=e.target.closest('#pk3-pick [data-qdo]'))){var c=t.closest('.pk-one'),n=c&&c.querySelector('[data-qnext]');if(n)send('start',n.getAttribute('data-qnext'))}
  else if((t=e.target.closest('#pk3 [data-applied]'))){send('start',t.getAttribute('data-applied'));send('applied',t.getAttribute('data-applied'))}
  else if((t=e.target.closest('#pk3 [data-done]'))){var id=t.getAttribute('data-done');if(!st(id)){send('start',id);send('applied',id)}}
},true);
var last=0;setInterval(function(){var pk=document.getElementById('pk3');if(!pk||!pk.offsetParent)return;if(Date.now()-last>60000){last=Date.now();stats()}draw()},1000);
})();
