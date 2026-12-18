/* おかねの図書館：商品リスト（スプレッドシート）と、商品の中身（ラクマの出品ページ）を読む */
(function(){
var SHEET='1L7tDjhDwKfcKLzs7OhHnTPOeuun9gAkyQXEyw2xYenM';
function csv(t){var R=[],r=[],f='',q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'){r.push(f);R.push(r);r=[];f=''}else if(c!=='\r')f+=c}if(f||r.length){r.push(f);R.push(r)}return R}
window.NSB_LIST=function(){
  return fetch('https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?tqx=out:csv&sheet='+encodeURIComponent('在庫あり')).then(function(r){return r.text()}).then(function(t){
    var seen={},out=[];csv(t).slice(1).forEach(function(r){
      var code=(r[0]||'').trim(),url=(r[3]||'').trim().split('?')[0];
      if(!code||seen[code]||!/^https:\/\/item\.fril\.jp\/[0-9a-f]{20,}$/.test(url))return;seen[code]=1;
      out.push({c:code,n:(r[2]||'').trim(),u:url,k:(r[5]||'').trim()||'その他',dada:(r[7]||'').trim()});
    });return out});
};
window.NSB_IMG=function(x){return 'https://wsrv.nl/?url=img.fril.jp/img/'+x+'.jpg'};
var C={};
window.NSB_GET=function(it){
  if(C[it.c])return C[it.c];
  try{var s=sessionStorage.getItem('nsb:'+it.c);if(s)return C[it.c]=Promise.resolve(JSON.parse(s))}catch(e){}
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
    var x={t:t,d:tx,p:p,s:sh.trim(),i:im};
    try{sessionStorage.setItem('nsb:'+it.c,JSON.stringify(x))}catch(e){}
    return x;
  }).catch(function(e){delete C[it.c];throw e});
};
window.NSB_FILES=function(code,x){return Promise.all(x.i.slice(0,20).map(function(y,n){return fetch(window.NSB_IMG(y)).then(function(r){if(!r.ok)throw new Error('img');return r.blob()}).then(function(b){return new File([b],code+'-'+(n+1)+'.jpg',{type:'image/jpeg'})})}))};
})();
