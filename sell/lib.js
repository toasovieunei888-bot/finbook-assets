/* おかねの図書館：商品リスト（スプレッドシート）と、商品の中身（ラクマの出品ページ）を読む */
(function(){
/* 全商品（2,999円・5,999円プラン）とガジェット系（888円・999円プラン）の2つのシート */
var SHEETS={all:'1L7tDjhDwKfcKLzs7OhHnTPOeuun9gAkyQXEyw2xYenM',gadget:'1V-4OvNurFtYXpG7V_3IU9Z0j-B7iumgQQW6iZ6BJ_FY'};
var FULL=['prc_--92a40drq','prc_--dz6o0vm7'];
/* 会員のプランを見て、全商品かガジェット系かを決める（分からない時はガジェット系） */
window.NSB_PLAN=function(){
  var ms=null;try{ms=(window.parent&&window.parent.$memberstackDom)||window.$memberstackDom}catch(e){}
  if(!ms)try{ms=window.$memberstackDom}catch(e){}
  if(!ms||!ms.getCurrentMember)return Promise.resolve('gadget');
  var pr;try{pr=ms.getCurrentMember()}catch(e){return Promise.resolve('gadget')}
  var to=new Promise(function(ok){setTimeout(function(){ok(null)},2500)}); /* 返事が来ない時は待たずにガジェット系で出す */
  return Promise.race([pr,to]).then(function(r){
    var pc=(r&&r.data&&r.data.planConnections)||[];
    var full=pc.some(function(p){var st=String(p.status||'').toUpperCase();if(/CANCEL|ENDED|EXPIRED/.test(st)&&!p.active)return false;var py=p.payment||{};return FULL.indexOf(py.priceId)>=0||(+py.amount||0)>=2999});
    return full?'all':'gadget'}).catch(function(){return 'gadget'});
};
function csv(t){var R=[],r=[],f='',q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'){r.push(f);R.push(r);r=[];f=''}else if(c!=='\r')f+=c}if(f||r.length){r.push(f);R.push(r)}return R}
function parse(t){
    var seen={},out=[];csv(t).slice(1).forEach(function(r){
      var code=(r[0]||'').trim(),url=(r[3]||'').trim().split('?')[0];
      if(!code||seen[code]||!/^https:\/\/item\.fril\.jp\/[0-9a-f]{20,}$/.test(url))return;seen[code]=1;
      out.push({c:code,n:(r[2]||'').trim(),u:url,k:(r[5]||'').trim()||'その他',dada:(r[7]||'').trim()});
    });return out}
function get(u){return fetch(u,{cache:'no-store',credentials:'omit'}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.text()}).then(parse)}
/* 読み方を2通り試す（gviz → CSV書き出し）。どちらも0件なら空で返す */
function one(SHEET){
  var b='https://docs.google.com/spreadsheets/d/'+SHEET,t=Math.floor(Date.now()/3e5);
  return get(b+'/gviz/tq?tqx=out:csv&sheet='+encodeURIComponent('在庫あり')+'&t='+t).catch(function(){return[]}).then(function(x){
    if(x.length)return x;return get(b+'/export?format=csv&gid=0&t='+t).catch(function(){return[]})})
}
var GCAT=['スマホケース','スマホフィルム','iPadケース','iPadフィルム'];
/* mode：'all'＝全商品 / 'gadget'＝ガジェット系 / 指定なし＝両方（番号で探す時） */
window.NSB_LIST=function(mode){
  if(mode==='all')return one(SHEETS.all);
  /* ガジェット系：ガジェットのシートが読めない時は、全商品のシートからガジェットのカテゴリだけ出す */
  if(mode==='gadget')return one(SHEETS.gadget).then(function(x){if(x.length)return x;return one(SHEETS.all).then(function(a){return a.filter(function(z){return GCAT.indexOf(z.k)>=0})})});
  return Promise.all([one(SHEETS.all),one(SHEETS.gadget).catch(function(){return[]})]).then(function(a){var seen={},out=[];a[0].concat(a[1]).forEach(function(x){if(!seen[x.c]){seen[x.c]=1;out.push(x)}});return out});
};
/* 会員ごとの「出品中の商品」に入れる（在庫ゼロになったら通知するため） */
var API='https://finbook-push.toasovie-unei888.workers.dev',MP=null;
window.NSB_M=function(){if(MP)return MP;MP=new Promise(function(ok){var ms=null;try{ms=(window.parent&&window.parent.$memberstackDom)||window.$memberstackDom}catch(e){}if(!ms||!ms.getCurrentMember)return ok('');
  var to=setTimeout(function(){ok('')},3000);
  ms.getCurrentMember().then(function(r){var id=r&&r.data&&r.data.id;if(!id)return ok('');return crypto.subtle.digest('SHA-256',new TextEncoder().encode('fbpush:'+id)).then(function(b){clearTimeout(to);ok(Array.from(new Uint8Array(b)).slice(0,6).map(function(x){return x.toString(16).padStart(2,'0')}).join(''))})}).catch(function(){ok('')})});
  return MP};
window.NSB_POST=function(b){return NSB_M().then(function(m){if(!m)return {ok:false};b.m=m;return fetch(API+'/mine',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b),keepalive:true}).then(function(r){return r.json()}).catch(function(){return {ok:false}})})};
window.NSB_MINE=function(code,name,img){return NSB_POST({add:code,n:name||'',i:img||''})};

/* メルカリで選ぶカテゴリ（ガジェットはメルカリの名前に置きかえる。ほかはラクマと同じ並び） */
window.NSB_MCAT=function(it,x){var k=it.k||'',t=((x&&x.t)||it.n||'')+' '+((x&&x.d)||'').slice(0,200),ip=/iphone/i.test(t),pad=/ipad/i.test(t),P='スマホ・タブレット・パソコン';
  if(k==='iPadケース'||(pad&&/ケース|カバー/.test(t)&&!/フィルム/.test(k)))return [P,'タブレット','iPadアクセサリー','iPadケース'];
  if(k==='iPadフィルム')return [P,'タブレット','iPadアクセサリー','iPad保護フィルム'];
  if(k==='スマホケース')return ip?[P,'スマートフォン・携帯電話','iPhoneアクセサリー','iPhone用ケース']:[P,'スマートフォン・携帯電話','Androidアクセサリー','Android用ケース'];
  if(k==='スマホフィルム')return ip?[P,'スマートフォン・携帯電話','iPhoneアクセサリー','iPhone保護フィルム']:[P,'スマートフォン・携帯電話','Androidアクセサリー','Android保護フィルム'];
  var c=(x&&x.cat)||[];if(!c.length)return null;var last=c[c.length-1]||'';
  if(c.indexOf('ペット用品')>=0){var pk=['犬','猫','小動物','鳥','魚','爬虫類'].filter(function(a){return last.indexOf(a)===0})[0];return ['ペット用品',pk?(pk==='魚'?'魚用品・水草':pk==='爬虫類'?'爬虫類・両生類用品':pk+'用品'):'すべて']}
  if(c[0]==='スマホ/家電/カメラ'&&c[1]==='スマホアクセサリー'){
    if(/iPhone/.test(last))return [P,'スマートフォン・携帯電話','iPhoneアクセサリー',/フィルム/.test(last)?'iPhone保護フィルム':'iPhone用ケース'];
    if(/Android/.test(last))return [P,'スマートフォン・携帯電話','Androidアクセサリー',/フィルム/.test(last)?'Android保護フィルム':'Android用ケース'];
    if(/フィルム/.test(last))return ip?[P,'スマートフォン・携帯電話','iPhoneアクセサリー','iPhone保護フィルム']:[P,'スマートフォン・携帯電話','Androidアクセサリー','Android保護フィルム'];
    var SA=['イヤホンジャック','ストラップ','スマホカメラレンズ','スマホショルダーストラップ','スマホスタンド','スマホリング・バンカーリング','モバイルバッテリー','自撮り棒・スタビライザー','充電ケーブル','電源アダプター・充電器','防水ケース'];
    var hit=SA.filter(function(a){return a.indexOf(last)>=0||last.indexOf(a.split('・')[0])>=0})[0]||(/充電器/.test(last)?'電源アダプター・充電器':/ケーブル/.test(last)?'充電ケーブル':/リング/.test(last)?'スマホリング・バンカーリング':'その他');
    return [P,'スマートフォン・携帯電話','スマホアクセサリー',hit]}
  if(c[0]==='レディース'||c[0]==='メンズ'||c[0]==='キッズ・ベビー'||c[0]==='ベビー・キッズ')return ['ファッション'].concat(c);
  return c};
window.NSB_IMG=function(x){return 'https://wsrv.nl/?url=img.fril.jp/img/'+x+'.jpg'};
var C={};
window.NSB_GET=function(it){
  if(C[it.c])return C[it.c];
  try{var s=sessionStorage.getItem('nsb2:'+it.c);if(s)return C[it.c]=Promise.resolve(JSON.parse(s))}catch(e){}
  function page(n){return fetch('https://r.jina.ai/'+it.u,{headers:{'X-Return-Format':'html'}}).then(function(r){return r.text().then(function(h){if(!r.ok||h.indexOf('img.fril.jp/img/')<0)throw new Error('get');return h})}).catch(function(e){if(n>=3)throw e;return new Promise(function(ok){setTimeout(ok,2500*(n+1))}).then(function(){return page(n+1)})})}
  return C[it.c]=page(0).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html');
    var im=[];h.replace(/img\.fril\.jp\/img\/(\d+\/l\/\d+)/g,function(m,x){if(im.indexOf(x)<0)im.push(x)});
    var de=d.querySelector('.item__description__line-limited')||d.querySelector('.item__description')||[].filter.call(d.querySelectorAll('div,p'),function(e){return /#N|\(ゆうパ/.test(e.textContent)&&e.textContent.length>40}).sort(function(a,b){return a.textContent.length-b.textContent.length})[0];
    var tx=de?de.textContent.replace(/[ \t]+\n/g,'\n').replace(/^\s+|\s+$/g,''):'';
    var t=(d.title||'').split('の通販')[0].trim()||it.n;
    var p=+(((d.body&&d.body.textContent||'').match(/¥\s?([\d,]+)/)||[])[1]||'0').replace(/,/g,'');
    var sh=(tx.match(/(ゆうパケットポストmini|ゆうパケットポスト|ゆうパケットプラス|ゆうパケット|ゆうパック|宅急便コンパクト|宅急便|ネコポス)[^\n]*$/)||[])[1]||'';
    if(!im.length||!tx)throw new Error('empty');
    /* ラクマのカテゴリ（例：スマホ/家電/カメラ › スマホアクセサリー › iPadケース） */
    var cat=[];[].some.call(d.querySelectorAll('th'),function(th){if(th.textContent.trim()!=='カテゴリ')return false;var td=th.nextElementSibling;if(td)cat=[].map.call(td.querySelectorAll('a'),function(a){return a.textContent.trim()}).filter(Boolean);return true});
    var x={t:t,d:tx,p:p,s:sh.trim(),i:im,cat:cat};
    try{sessionStorage.setItem('nsb2:'+it.c,JSON.stringify(x))}catch(e){}
    return x;
  }).catch(function(e){delete C[it.c];throw e});
};
window.NSB_FILES=function(code,x){return Promise.all(x.i.slice(0,20).map(function(y,n){return fetch(window.NSB_IMG(y)).then(function(r){if(!r.ok)throw new Error('img');return r.blob()}).then(function(b){return new File([b],code+'-'+(n+1)+'.jpg',{type:'image/jpeg'})})}))};
})();
/* DADAの原価（税込） */
(function(){var C={};
window.NSB_COST=function(it){if(!it.dada)return Promise.reject(new Error('nodada'));if(C[it.c])return C[it.c];
  try{var s=sessionStorage.getItem('nsbc:'+it.c);if(s)return C[it.c]=Promise.resolve(+s)}catch(e){}
  return C[it.c]=fetch('https://r.jina.ai/'+it.dada,{headers:{'X-Return-Format':'html'}}).then(function(r){return r.text()}).then(function(h){var m=h.match(/([\d,]+)円\(内税\)/);if(!m)throw new Error('cost');var v=+m[1].replace(/,/g,'');try{sessionStorage.setItem('nsbc:'+it.c,String(v))}catch(e){}return v}).catch(function(e){delete C[it.c];throw e})};
/* ゆうゆうメルカリ便の送料＋資材（2026年1月時点のメルカリ公式の表） */
window.NSB_SHIP=function(s){s=s||'';if(/mini/i.test(s))return[180,'ゆうパケットポストmini 160円＋専用封筒20円'];if(/ゆうパケットポスト/.test(s))return[220,'ゆうパケットポスト 215円＋シール5円'];if(/ゆうパケットプラス/.test(s))return[520,'ゆうパケットプラス 455円＋専用箱65円'];if(/ゆうパケット/.test(s))return[230,'ゆうパケット 230円'];if(/ゆうパック/.test(s))return[770,'ゆうパック 60サイズ 770円（大きいと上がる）'];return[0,'']};
})();
