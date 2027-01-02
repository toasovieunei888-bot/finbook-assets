/*! L_machi.js  おかねの図書館：会員ホームの「みんなの広場（ゲーム）」ボタンと、ゲームをホームの上に全画面で開く
    ・右下「マイル」のすぐ上に、横長のボタンを出す（真ん中のフクロウにかぶらない）（ホーム画面を開いているときだけ）
    ・押すと別ページに飛ばず、その場でゲームが開く（「リンクを開く」の確認が出ない）
    ・ゲームの「ホームへ」で閉じる。ゲームの記録はこのサイトの保存場所と、本番の窓口に残る */
(function(){
if(window.__mc)return;window.__mc=1;
var CHQ=null;try{var m=location.search.match(/[?&]ch=([^&]+)/);if(m){var p=decodeURIComponent(m[1]).split('.');CHQ={k:p[0],nm:(p.slice(2).join('.')||'だれか').slice(0,10)}}}catch(e){}try{var m2=location.search.match(/[?&]dg=([^&]+)/);if(m2&&!CHQ){var p2=decodeURIComponent(m2[1]).split('.');CHQ={k:'dg',nm:(p2.slice(1).join('.')||'ともだち').slice(0,10)}}}catch(e){}
/* ゲーム本体：GitHubの最新を読む（直すたびにWebflowを書き換えなくていい）。読めないときは固定の版 */
var GAMES=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/machi/index.html','https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/machi/index.html'];
var css=''+
'#mcBtn{position:fixed;z-index:61;border:0;padding:6px 16px 6px 6px;display:none;flex-direction:row;align-items:center;gap:9px;background:linear-gradient(160deg,#8a2a3c 0%,#6B1F2C 55%,#4a1420 100%);border-radius:99px;box-shadow:0 0 0 3px #E9CF98,0 5px 0 3px #8a6a2c,0 10px 22px rgba(107,31,44,.45);font-family:"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif;-webkit-tap-highlight-color:transparent;cursor:pointer;overflow:visible;animation:mcBob 2.6s ease-in-out infinite}'+
'#mcBtn::before{content:"";position:absolute;inset:-3px;border-radius:99px;box-shadow:0 0 0 0 rgba(240,180,41,.7);animation:mcRing 2.2s ease-out infinite;pointer-events:none}'+
'#mcBtn::after{content:"";position:absolute;inset:0;border-radius:99px;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);background-size:250% 100%;animation:mcShine 3.2s ease-in-out infinite;pointer-events:none}'+
'@keyframes mcRing{0%{box-shadow:0 0 0 0 rgba(240,180,41,.75)}70%{box-shadow:0 0 0 14px rgba(240,180,41,0)}100%{box-shadow:0 0 0 0 rgba(240,180,41,0)}}'+
'@keyframes mcShine{0%,55%{background-position:150% 0}100%{background-position:-60% 0}}'+
'#mcBtn .mcc{position:relative;flex:0 0 54px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#9fe0ff 0,#5cc0f2 45%,#3a9ee0 100%);box-shadow:0 0 0 3px #fff,0 0 0 5px #E9CF98;overflow:hidden}'+
'#mcBtn .mcc svg{position:absolute;left:0;top:0;width:100%;height:100%}'+
'#mcBtn .mct{position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-start;line-height:1.1}'+
'#mcBtn .mcg{background:linear-gradient(135deg,#ffe08a,#f0a020);color:#6B1F2C;font-size:11.5px;font-weight:900;letter-spacing:.1em;border-radius:99px;padding:2px 9px;box-shadow:0 1.5px 0 #b9760a;white-space:nowrap}'+
'#mcBtn .mcn{margin-top:4px;color:#fff6dc;font-size:15.5px;font-weight:900;white-space:nowrap;letter-spacing:.03em;text-shadow:0 2px 0 rgba(0,0,0,.25)}'+
'#mcBtn .mcd{position:absolute;left:-4px;top:-8px;min-width:20px;height:20px;border-radius:10px;background:#e8503a;color:#fff;font-size:11px;font-weight:900;display:grid;place-items:center;box-shadow:0 0 0 2.5px #fff;z-index:3;animation:mcPop .5s ease-in-out 3}'+
'#mcBtn .mcd.new{background:linear-gradient(135deg,#ffe08a,#f0b429);color:#6B1F2C;font-size:9px;letter-spacing:.04em;padding:0 5px;animation:none}'+
'#mcBtn .mcb{position:absolute;right:4px;bottom:calc(100% + 10px);background:#fff;color:#5b3a1e;font-size:12px;font-weight:900;border-radius:12px;padding:6px 10px;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.18);opacity:0;transform:translateY(4px);transition:opacity .35s,transform .35s;pointer-events:none}'+
'#mcBtn .mcb::after{content:"";position:absolute;right:22px;bottom:-6px;border:6px solid transparent;border-top-color:#fff;border-bottom:0}'+
'#mcBtn .mcb.on{opacity:1;transform:none;animation:mcbPop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes mcbPop{0%{transform:scale(.5) translateY(8px);opacity:0}100%{transform:none;opacity:1}}#mcBtn .mcb{transform-origin:85% 100%;font-size:12.5px;padding:7px 12px;white-space:normal;width:max-content;max-width:min(280px,calc(100vw - 24px));line-height:1.45;text-align:left}#mcBtn .mcb .mbt{display:inline-block;font-size:10.5px;color:#fff;background:#6B1F2C;border-radius:99px;padding:1px 8px;margin-right:6px;vertical-align:1px}'+
'#mcBtn:active{transform:scale(.95)}'+
'#mcBtn .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff;opacity:0;animation:mcSp 2.4s linear infinite}'+
'@keyframes mcBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
'@keyframes mcPop{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}'+
'@keyframes mcSp{0%{opacity:0;transform:scale(.4)}20%{opacity:1;transform:scale(1)}40%,100%{opacity:0;transform:scale(.4)}}'+
'#mcOv{position:fixed;inset:0;z-index:2147483000;background:#2a5a8a;display:none}'+
'#mcOv.on{display:block}'+
'#mcOv iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#2a5a8a}'+
'#mcLd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;font:900 16px "M PLUS Rounded 1c",sans-serif;background:radial-gradient(circle at 50% 35%,#7fd0f5,#2f86c8)}'+
'#mcLd i{width:54px;height:54px;border-radius:50%;border:6px solid rgba(255,255,255,.35);border-top-color:#fff;animation:mcRot .9s linear infinite}'+
'#mcLd small{font-size:12px;opacity:.85}'+
'#mcX{position:absolute;left:10px;top:calc(10px + env(safe-area-inset-top));z-index:2;border:0;border-radius:99px;background:rgba(0,0,0,.35);color:#fff;font:800 13px sans-serif;padding:7px 12px;display:none}'+
'@keyframes mcRot{to{transform:rotate(360deg)}}'+
'html.mc-lock,html.mc-lock body{overflow:hidden!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* 丸の中の絵：空・山・家が3軒・木（ひと目で「まち」と分かる） */
var town='<svg viewBox="0 0 78 78"><circle cx="58" cy="18" r="7" fill="#fff6c4"/><ellipse cx="20" cy="20" rx="10" ry="4" fill="#fff" opacity=".85"/><path d="M0 52 Q20 36 40 50 T78 46 V78 H0Z" fill="#7fcf5a"/><path d="M0 60 Q30 50 78 58 V78 H0Z" fill="#5fb246"/>'+
 '<g><rect x="8" y="44" width="16" height="13" fill="#fff3e0"/><path d="M6 45 L16 36 L26 45Z" fill="#e8604c"/><rect x="14" y="50" width="4" height="7" fill="#8a5a32"/></g>'+
 '<g><rect x="29" y="38" width="20" height="17" fill="#fff"/><path d="M26 39 L39 27 L52 39Z" fill="#6B1F2C"/><rect x="36" y="46" width="6" height="9" fill="#C9A86A"/><rect x="31" y="41" width="4" height="4" fill="#ffe08a"/><rect x="43" y="41" width="4" height="4" fill="#ffe08a"/></g>'+
 '<g><rect x="55" y="46" width="15" height="12" fill="#d6ecff"/><path d="M53 47 L62.5 38 L72 47Z" fill="#4a7fc1"/><rect x="60" y="51" width="4" height="7" fill="#8a5a32"/></g>'+
 '<circle cx="4" cy="54" r="5" fill="#3f9a3a"/><circle cx="75" cy="54" r="5" fill="#3f9a3a"/><path d="M33 78 Q39 62 45 78Z" fill="#efe3c7"/></svg>';
var btn=document.createElement('button');btn.type='button';btn.id='mcBtn';btn.setAttribute('aria-label','みんなの広場（ゲーム）をひらく');
btn.innerHTML='<span class="mcc">'+town+'<i class="sp" style="left:14px;top:12px"></i><i class="sp" style="left:60px;top:30px;animation-delay:.8s"></i><i class="sp" style="left:34px;top:8px;animation-delay:1.6s"></i></span><span class="mct"><span class="mcg">ゲーム</span><span class="mcn">みんなの広場</span></span><span class="mcd" style="display:none">!</span><span class="mcb"></span>';
document.body.appendChild(btn);

/* ゲームの記録から「きょうやれること」を出して、押したくなる一言にする */
function LS(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function today(){var d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()}
function hints(){var h=[],n=LS('machi_news')||{},first=!LS('machi_dg'),d=today(),R=function(a){return a[(d+h.length)%a.length]};if(CHQ){h.push(CHQ.k=='dg'?['相性',CHQ.nm+'さんとの相性が出ました']:['挑戦状',CHQ.nm+'さんから挑戦状が届いています']);return h}
 if(first)return[['1分診断','あなたは16種類のどの動物？'],['1分診断','答えるだけで、あなたの分身ができる'],['1分診断','あなたの稼ぎ方タイプ、当ててみせます'],['あなたの家','街にあなたの家が建つ土地、空いてます']];
 if(PK.n>0)h.push(['メッセージ',(PK.last||'会員')+'さんから届いています']);
 var gs=LS('machi_gs')||{},nm={df:'大富豪',pk:'ポーカー',bj:'ブラックジャック',bb:'ばば抜き',ot:'オセロ',c4:'4つならべ',gm:'五目ならべ',sp:'スピード',nn:'七並べ',sj:'神経衰弱',pl:'パレット',jr:'人狼'},bk=null,bs=0;
 for(var k in gs){if(nm[k]&&(gs[k].st||0)>bs){bs=gs[k].st;bk=k}}
 if(bk&&bs>=2)h.push([nm[bk],bs+'連勝中！'+((gs[bk].bs||0)<=bs?'自己ベスト更新中':'あと'+((gs[bk].bs||0)-bs+1)+'勝で最高記録')]);
 if(gs.df&&gs.df.top)h.push(['大富豪','大富豪になった回数 '+gs.df.top+'回。次は何回目？']);
 var q=LS('machi_qk');if(q&&q.best){var qn={fish:'1分つり',bug:'1分虫とり',quiz:'お金クイズ'};for(var k2 in qn)if(q.best[k2]){h.push(['自己ベスト',qn[k2]+' '+q.best[k2]+(k2=='quiz'?'点':'匹')+'…塗りかえられる？']);break}}
 var w=LS('machi_weeds');if(w&&w.length>=3)h.push(['まちの評価','家の前に雑草が'+w.length+'本…住人が帰っちゃう？']);
 var br=LS('machi_bbread');if(br){var nn=Object.keys(br)[0];if(nn)h.push(['ばば抜き',nn+'の読み当て '+br[nn].ok+'/'+br[nn].n+'。クセ、見抜けた？'])}
 if(n.day!==d||!n.fuku)h.push(['ふくびき','きょうの1回、まだ引いてない！']);
 h.push(R([['大富豪','けんたが3連勝中…止めに行く？'],['大富豪','りょうが「革命」をねらってる'],['大富豪','今週の大富豪、まだ空席あり']]));
 h.push(R([['ばば抜き','まゆがジョーカーを持ってニヤニヤ…'],['ばば抜き','さくらは顔に出る。読めるかな？'],['ばば抜き','うそつき住人にだまされるな']]));
 h.push(R([['カジノ','ポーカー卓にひと席あいてます'],['カジノ','ディーラーのミケが待ってるよ'],['カジノ','チップを倍にできたらメダル']]));
 h.push(R([['人狼','今夜、村でだれかが消える…'],['人狼','占い師はだれ？ うそをついてるのは？']]));
 h.push(R([['対戦','友だちとオセロで勝負できる'],['対戦','合言葉4けたで友だちと1対1'],['1分チャレンジ','60秒で何匹つれる？']]));
 return h}
/* まちで話しかけられたら、ホームのボタンに赤い数字と「〇〇さんからメッセージ」を出す */
var PK={n:0,last:''};
function pkPeek(){try{if(document.hidden||(ov&&ov.classList.contains('on'))||!window.$memberstackDom)return;var t=$memberstackDom.getMemberCookie&&$memberstackDom.getMemberCookie();if(!t)return;
 fetch('https://minna-no-machi-api.toasovie-unei888.workers.dev/pokes',{method:'POST',headers:{authorization:'Bearer '+t,'content-type':'application/json'},body:'{"peek":1}'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j)return;var was=PK.n;PK.n=j.n||0;PK.last=j.last||'';if(PK.n>was&&btn.style.display!=='none'){bub.innerHTML='<b class="mbt">メッセージ</b>'+(PK.last||'会員')+'さんから届いています';bub.classList.add('on');setTimeout(function(){bub.classList.remove('on')},3500)}place()}).catch(function(){})}catch(e){}}
setTimeout(pkPeek,2500);setInterval(pkPeek,45000);document.addEventListener('visibilitychange',function(){if(!document.hidden)pkPeek()});
function dot(){if(PK.n>0)return PK.n>9?'9+':String(PK.n);var n=LS('machi_news')||{},first=!LS('machi_dg');if(first)return 'new';return (n.day!==today()||!n.fuku)?'!':''}
var bub=btn.querySelector('.mcb'),hi=0;
setInterval(function(){if(btn.style.display==='none')return;var H=hints();var x=H[hi++%H.length];bub.innerHTML=typeof x=='string'?x:'<b class="mbt">'+x[0]+'</b>'+x[1];bub.classList.add('on');setTimeout(function(){bub.classList.remove('on')},3400)},5000);

/* 「副業」の丸の上に置く。ホーム画面のときだけ出す */
function place(){var big=document.getElementById('fhBig'),home=document.getElementById('scr-home'),ov=document.getElementById('mcOv');
 var show=big&&big.offsetParent!==null&&(!home||home.offsetParent!==null||getComputedStyle(home).display!=='none')&&!(ov&&ov.classList.contains('on'));
 var open=document.querySelector('.sheet.on,#smSheet.on,.kc-ov.on,[class*="modal"].on');if(open)show=false;
 if(!show){btn.style.display='none';return}
 var side=document.querySelector('#fhSide .r');if(side&&side.offsetParent!==null){var sr=side.getBoundingClientRect();btn.style.left='auto';btn.style.right=Math.max(6,innerWidth-sr.right)+'px';btn.style.bottom=(innerHeight-sr.top+12)+'px'}else{var r=big.getBoundingClientRect();btn.style.left='auto';btn.style.right='10px';btn.style.bottom=(innerHeight-r.top+12)+'px'}
 btn.style.display='flex';
 var d=dot(),el=btn.querySelector('.mcd');if(!d){el.style.display='none';return}el.style.display='grid';if(el.dataset.k!==d){el.dataset.k=d;el.textContent=d==='new'?'NEW':d;el.classList.toggle('new',d==='new')}}
setInterval(place,500);addEventListener('resize',place);setTimeout(place,300);

/* ゲームをひらく：本体を取ってきて、このページと同じ場所で動かす（ログインと保存がそのまま使える） */
var ov=null,url=null,urlAt=0;
function getGame(i){return fetch(GAMES[i]+(i==0?'?t='+Date.now():''),{cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(h){if(h.indexOf('みんなのまち')<0)throw 'bad';return h}).catch(function(e){if(i+1<GAMES.length)return getGame(i+1);throw e})}
/* 1/2 速くする：一度読んだゲームをスマホに残して使い回す。新しい版が出たとき（machi/ver.txt が変わったとき）だけ読み直す。
   ホームを開いて少したったら裏で先に読んでおくので、押したらすぐ開く */
var VERU=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/machi/ver.txt','https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/machi/ver.txt'];
function getVer(i){i=i||0;if(i>=VERU.length)return Promise.resolve('');return fetch(VERU[i]+(i==0?'?t='+Date.now():''),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){t=t.trim();if(!/^[0-9a-f]{6,40}$/.test(t))throw 0;return t}).catch(function(){return getVer(i+1)})}
var CK='https://finbook.local/machi-game';
function cachedGame(){if(!window.caches)return getGame(0);
 return Promise.all([getVer(),caches.open('machi-v1')]).then(function(a){var v=a[0],c=a[1];
  return c.match(CK).then(function(r){if(r&&v&&r.headers.get('x-ver')===v)return r.text().then(function(h){if(h.indexOf('みんなのまち')<0)throw 0;return h});
   return getGame(0).then(function(h){if(v){try{c.put(CK,new Response(h,{headers:{'content-type':'text/html','x-ver':v}}))}catch(e){}}return h})})}).catch(function(){return getGame(0)})}
var warmed=false;function warm(){if(warmed||url)return;warmed=true;cachedGame().then(function(h){if(url)return;url=URL.createObjectURL(new Blob([h],{type:'text/html'}));urlAt=Date.now()}).catch(function(){warmed=false})}
setTimeout(function(){try{(window.requestIdleCallback||function(f){setTimeout(f,1)})(warm)}catch(e){}},4000);
function openGame(){
 if(!ov){ov=document.createElement('div');ov.id='mcOv';ov.innerHTML='<div id="mcLd"><i></i>まちへ移動中…<small>はじめては少し時間がかかります</small></div><button id="mcX" type="button">‹ ホームへ</button>';document.body.appendChild(ov);
  ov.querySelector('#mcX').onclick=closeGame}
 ov.classList.add('on');document.documentElement.classList.add('mc-lock');place();
 var ld=ov.querySelector('#mcLd');
 if(ov.querySelector('iframe')){ld.style.display='none';return}
 ld.style.display='flex';
 var t=setTimeout(function(){ov.querySelector('#mcX').style.display='block'},6000);
 (url&&Date.now()-urlAt<600000?Promise.resolve(url):cachedGame().then(function(h){if(url)try{URL.revokeObjectURL(url)}catch(e){}url=URL.createObjectURL(new Blob([h],{type:'text/html'}));urlAt=Date.now();return url}))
 .then(function(u){var f=document.createElement('iframe');f.src=u;f.allow='autoplay';f.onload=function(){clearTimeout(t);setTimeout(function(){ld.style.display='none'},400)};ov.appendChild(f)})
 .catch(function(){ld.innerHTML='通信がうまくいきませんでした<small>もう一度ためしてください</small>';ov.querySelector('#mcX').style.display='block'})}
function closeGame(){if(!ov)return;PK.n=0;setTimeout(pkPeek,1500);ov.classList.remove('on');document.documentElement.classList.remove('mc-lock');setTimeout(place,50);
 /* 閉じたら少し待って（保存が終わってから）ゲームを止める。電池を使わないように */
 setTimeout(function(){if(ov.classList.contains('on'))return;var f=ov.querySelector('iframe');if(f)f.parentNode.removeChild(f)},2500)}
addEventListener('message',function(e){if(e.data==='machi-close')closeGame()});
btn.addEventListener('click',function(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}openGame()});
window.fbMachi={open:openGame,close:closeGame};
/* 挑戦状リンク（?ch=）で開いたら、そのままゲームを開く */
if(CHQ)setTimeout(function(){try{openGame()}catch(e){}},1200);
/* ログインスタンプ＋きょうのひとこと（N_diary.js）を読み込む。GitHubの最新を読み、だめなら固定の配信 */
(function(){var U=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/N_diary.js?t='+Date.now(),'https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/N_diary.js'];
 function ld(i){if(i>=U.length)return;fetch(U[i],{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){if(t.indexOf('fb_diary_')<0)throw 0;(0,eval)(t)}).catch(function(){ld(i+1)})}
 setTimeout(function(){ld(0)},300)})();
/* 毎朝の宝箱（O_takara.js）：テスト用サイト（webflow.io）でだけ読み込む。本番では読み込まない */
if(/\.webflow\.io$/.test(location.hostname))(function(){var U=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/O_takara.js?t='+Date.now(),'https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/O_takara.js'];
 function ld(i){if(i>=U.length)return;fetch(U[i],{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){if(t.indexOf('__tk')<0)throw 0;(0,eval)(t)}).catch(function(){ld(i+1)})}
 setTimeout(function(){ld(0)},200)})();
})();
