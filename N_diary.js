/* おかねの図書館：ログインスタンプ ＋ きょうのひとこと（日記）
   ・スタンプのシートを開くと、いちばん上に「今日の日付」「はじまりの日から○日目」
   ・今日のひとこと：毎日ちがう問い（プライベートのこと）に、気分スタンプ＋一言で記録
   ・記録した日は、カレンダーのスタンプが自分の気分の顔に変わる。過去の日を押すと見返せる
   ・1か月前／1年前の今日の記録が出てくる
   ・保存はこの端末＋サーバー（本人だけが読める。機種変更しても残る） */
(function(){if(window.__ndy)return;window.__ndy=1;
var MOODS=[['😆','最高'],['🙂','いい日'],['😐','ふつう'],['😪','つかれた'],['😢','しんどい']];
var QS=['今日いちばん笑ったことは？','今日食べて、おいしかったものは？','今日あった、小さないいことは？','今日だれと話した？','今日がんばったことは？','明日の自分に、ひとこと','今日の空はどんなだった？','最近ハマっていることは？','今日「ありがとう」と思ったことは？','今日いちばん心が動いたことは？','今日の自分に点数をつけるなら？','今週の楽しみは？','今日、行った場所は？','今日見た、きれいなものは？','いま欲しいものは？','今日ちょっとムッとしたことは？（書いてスッキリ）','今日の「えらい！」は？','最近会いたい人は？','今日の服、どうだった？','今日いちばん長くいた場所は？','寝る前にやりたいことは？','今日聞いた音楽は？','今日の天気と気分は？','子どもの頃の夢、思い出せる？','今年中にやりたいことは？','今日買ったものは？','最近うれしかった言葉は？','今日の「なんかいい感じ」は？','いま一番の悩みは？（ここだけの話）','今日、自分をほめるなら？'];
function jst(){return new Date(Date.now()+9*36e5)}
function dk(d){d=d||jst();return d.getUTCFullYear()+'-'+('0'+(d.getUTCMonth()+1)).slice(-2)+'-'+('0'+d.getUTCDate()).slice(-2)}
function fromKey(k){var p=k.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]))}
var WD=['日','月','火','水','木','金','土'];
var MID='guest',START=null;
function K(){return 'fb_diary_'+MID}
function load(){try{return JSON.parse(localStorage.getItem(K())||'{}')}catch(e){return{}}}
function save(d){try{localStorage.setItem(K(),JSON.stringify(d))}catch(e){}}
function DB(){var d=load();d.days=d.days||{};d.log=d.log||{};return d}
var NEWDAY=null;function markLogin(){var d=DB();if(NEWDAY===null){NEWDAY=!d.log[dk()]&&Object.keys(d.log).length>0;try{var ck='fb_coin_seen_'+dk();if(localStorage.getItem(ck))NEWDAY=false}catch(e){}}d.log[dk()]=1;try{var sk=+(window._fbsk||0);for(var i=1;i<Math.min(sk,400);i++){var x=new Date(jst().getTime()-i*864e5);d.log[dk(x)]=1}}catch(e){}if(!d.first)d.first=dk();save(d)}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(k){var d=fromKey(k);return d.getUTCFullYear()+'年'+(d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日'}
function qOf(k){var d=fromKey(k),n=Math.floor(d.getTime()/864e5);return QS[n%QS.length]}
var VIEW=null,SEL=null;
var COV=[[0,'はじまりの表紙','#f3ead8','#b09a80'],[7,'銅の表紙','#f1d2b4','#a0622f'],[30,'銀の表紙','#e8edf3','#6a7a8c'],[100,'金の表紙','#fff0c0','#b8862a'],[365,'虹の表紙','#ffe0f0','#8a3a9a']];
var MCOL=['#ffb74d','#aed581','#e0d6c4','#90a4ae','#7986cb'];var YEAR=0;
function cov(n){var c=COV[0];COV.forEach(function(x){if(n>=x[0])c=x});var nx=COV.filter(function(x){return x[0]>n})[0];return{c:c,nx:nx}}
/* サーバー保存（会員本人だけが読める）：開いたときに取ってきて合わせる・書いたら送る */
var API='https://minna-no-machi-api.toasovie-unei888.workers.dev';
function tok(){try{var m=window.$memberstackDom;return m&&m.getMemberCookie?m.getMemberCookie():''}catch(e){return''}}
function api(path,body){var t=tok();if(!t)return Promise.reject(0);return fetch(API+path,{method:body?'POST':'GET',headers:{'content-type':'application/json',authorization:'Bearer '+t},body:body?JSON.stringify(body):undefined}).then(function(r){if(!r.ok)throw r.status;return r.json()})}
function pushDay(k,e){return api('/diary/save',{day:k,mood:e.m,txt:e.t||'',q:e.q||''}).then(function(){var d=DB();if(d.days[k]){d.days[k].sv=1;save(d)}}).catch(function(){})}
var SYNCED=0;
function sync(){if(SYNCED)return Promise.resolve();return api('/diary').then(function(j){SYNCED=1;var d=DB(),srv={};(j.rows||[]).forEach(function(r){var k=String(r.day).slice(0,10),at=Date.parse(r.updated_at)||0;srv[k]=at;var l=d.days[k];if(!l||(l.at||0)<at){d.days[k]={m:r.mood,t:r.txt||'',q:r.q||'',at:at,sv:1};d.log[k]=1}});save(d);
 var n=0;Object.keys(d.days).forEach(function(k){var e=d.days[k];if(n<40&&(e.t||e.m!=null)&&(!srv[k]||(e.at||0)>srv[k])){n++;pushDay(k,e)}});var h=document.getElementById('ndy');if(h)render(h)}).catch(function(){})}
function css(){if(document.getElementById('ndyCss'))return;var s=document.createElement('style');s.id='ndyCss';s.textContent='.nd-dt span{display:block;font-size:12px;font-weight:800;color:#e9cf9a}.nd-dt b{display:block;font-size:22px!important;font-weight:900;margin:2px 0}.nd-dt b i{font-style:normal;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#C9A86A;color:#6B1F2C;font-size:16px;vertical-align:2px}.nd-dt small{font-size:12px;font-weight:800;color:#F2DAAD}.nd-st{text-align:center!important;font-size:12px!important;line-height:1.1!important}.nd-st em{display:block;font-size:34px!important}.sp-t{font-size:19px;font-weight:900;color:#fff6dc;margin:8px 0 2px}.sp-d1{font-size:13px;font-weight:700;color:#F2DAAD;opacity:.9;margin:0 0 8px;line-height:1.5}.nd-step .sp-row{display:flex;gap:8px}.nd-step .sp-row button{flex:1;padding:12px 0!important;font-size:16px!important}.nd-qc{padding:0!important;box-shadow:0 0 0 2px #ead9b8!important}.nd-qo{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:13px 14px;text-align:left;font-family:inherit;color:#6B1F2C}.nd-qo span{font-size:22px}.nd-qo b{font-size:15px;font-weight:900}.nd-qo small{flex:1;font-size:11px;font-weight:700;color:#a08a6a}.nd-qo i{font-style:normal;font-size:22px;color:#C9A86A}'+
'#ndy{margin:4px 0 14px;font-family:"M PLUS Rounded 1c",sans-serif;color:#4a121d}'+
'#ndy .nd-top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:18px;background:linear-gradient(135deg,#6b1f2c,#8a2a3c);color:#fff6dc;box-shadow:0 3px 0 #3e0f18}'+
'#ndy .nd-dt b{display:block;font-size:30px;font-weight:900;line-height:1}#ndy .nd-dt span{font-size:12px;font-weight:800;color:#e9cf9a}'+
'#ndy .nd-st{text-align:right;font-size:11px;font-weight:800;color:#e9cf9a;line-height:1.5}#ndy .nd-st em{font-style:normal;font-size:24px;font-weight:900;color:#ffd76a}'+
'#ndy .nd-back{margin-top:8px;padding:10px 12px;border-radius:14px;background:#fff6dc;box-shadow:inset 0 0 0 1.5px #e9cf9a;font-size:12.5px;line-height:1.5}#ndy .nd-back small{display:block;font-weight:900;color:#9a7a50}'+
'#ndy .nd-q{margin-top:10px;padding:12px;border-radius:18px;background:#fff;box-shadow:0 0 0 2px #f0c04a,0 4px 12px rgba(240,180,60,.2)}'+
'#ndy .nd-q small{display:block;font-size:11px;font-weight:900;color:#c9a86a;letter-spacing:.1em}#ndy .nd-q b{display:block;font-size:16px;font-weight:900;margin:2px 0 8px}'+
'#ndy .nd-md{display:flex;gap:6px;margin-bottom:8px}#ndy .nd-md button{flex:1;border:0;border-radius:12px;padding:6px 0 4px;background:#f6efe2;font-size:22px;line-height:1;transition:.15s;font-family:inherit}'+
'#ndy .nd-md button i{display:block;font-style:normal;font-size:9.5px;font-weight:800;color:#8a6a50;margin-top:3px}#ndy .nd-md button.on{background:#fff6d0;box-shadow:0 0 0 2.5px #f0b429;transform:translateY(-3px)}'+
'#ndy textarea{width:100%;box-sizing:border-box;min-height:62px;border:0;border-radius:12px;padding:10px;background:#f6efe2;font:700 14px "M PLUS Rounded 1c",sans-serif;color:#4a121d;resize:none;outline:none}'+
'#ndy .nd-pv{margin:6px 2px 0;font-size:10.5px;line-height:1.5;color:#9a7a50}#ndy .nd-pv a{color:#6b1f2c}'+
'#ndy .nd-sv{display:block;width:100%;margin-top:8px;border:0;border-radius:14px;padding:12px;font:900 15px "M PLUS Rounded 1c",sans-serif;color:#fff;background:linear-gradient(#8a2a3c,#6b1f2c);box-shadow:0 4px 0 #3e0f18}#ndy .nd-sv:disabled{opacity:.45}'+
'#ndy .nd-done{display:flex;gap:10px;align-items:flex-start}#ndy .nd-done .m{font-size:34px;line-height:1}#ndy .nd-done p{margin:0;font-size:14px;line-height:1.6;white-space:pre-wrap}#ndy .nd-ed{border:0;background:none;color:#9a7a50;font:800 12px inherit;font-family:inherit;text-decoration:underline;margin-top:4px}'+
'#ndy .nd-cal{margin-top:12px;padding:12px;border-radius:18px;background:#fffaf0;box-shadow:inset 0 0 0 1.5px #ecdcc0}'+
'#ndy .nd-ch{display:flex;align-items:center;justify-content:space-between;font-weight:900;margin-bottom:6px}#ndy .nd-ch button{width:32px;height:32px;border:0;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #e9cf9a;font-size:16px;font-weight:900;color:#6b1f2c}'+
'#ndy .nd-g{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}#ndy .nd-g .w{font-size:10px;font-weight:900;color:#b09a80}'+
'#ndy .nd-g .d{position:relative;aspect-ratio:1;border:0;border-radius:10px;background:#f3ead8;font:800 11px inherit;font-family:inherit;color:#b09a80;padding:0;display:grid;place-items:center}'+
'#ndy .nd-g .d.lg{background:#fff;box-shadow:inset 0 0 0 1.5px #f0c04a;color:#6b1f2c}#ndy .nd-g .d.lg:after{content:"";position:absolute;width:7px;height:7px;border-radius:50%;background:#f0b429;bottom:4px}'+
'#ndy .nd-g .d.mo{background:#fff6d0;box-shadow:inset 0 0 0 1.5px #f0b429;font-size:19px}#ndy .nd-g .d.mo:after{display:none}#ndy .nd-g .d.mo span{position:absolute;top:1px;left:3px;font-size:8px;color:#9a7a50}'+
'#ndy .nd-g .d.td{box-shadow:0 0 0 2.5px #6b1f2c!important}#ndy .nd-g .d.sel{transform:scale(1.1);box-shadow:0 0 0 2.5px #d0203a!important}#ndy .nd-g .d.fu{opacity:.35}'+
'#ndy .nd-sum{display:flex;gap:6px;margin-top:8px}#ndy .nd-sum div{flex:1;text-align:center;background:#fff;border-radius:12px;padding:6px 2px;font-size:10.5px;font-weight:800;color:#8a6a50}#ndy .nd-sum b{display:block;font-size:20px;font-weight:900;color:#6b1f2c}'+
'#ndy .nd-pk{margin-top:8px;padding:10px 12px;border-radius:14px;background:#fff;font-size:13px;line-height:1.6}#ndy .nd-pk small{display:block;font-weight:900;color:#9a7a50}#ndy .nd-pk .q{color:#9a7a50;font-size:11.5px}'+
'#ndy .nd-cov{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding:8px 10px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--c);font-size:11px;font-weight:800;color:#8a6a50}#ndy .nd-cov b{color:var(--c);font-size:13px}'+
'#ndy .nd-yb{display:block;width:100%;margin-top:8px;border:0;border-radius:12px;padding:9px;background:#fff;box-shadow:inset 0 0 0 1.5px #e9cf9a;font:900 12.5px "M PLUS Rounded 1c",sans-serif;color:#6b1f2c}'+
'#ndy .nd-yr{margin-top:8px;padding:10px;border-radius:14px;background:#fff}#ndy .nd-yr .yh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}#ndy .nd-yr .yh button{border:0;background:none;color:#9a7a50;font:800 11px inherit;font-family:inherit}'+
'#ndy .yr{display:flex;align-items:center;gap:1.5px;margin:1.5px 0}#ndy .yr i{font-style:normal;width:16px;font-size:9px;font-weight:900;color:#b09a80}#ndy .yr u{flex:1;aspect-ratio:1;border-radius:2px;text-decoration:none}#ndy .yr u.x{visibility:hidden}'+
'#ndy .yl{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;font-size:10px;font-weight:800;color:#8a6a50}#ndy .yl u{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:3px;vertical-align:-1px}'+
'#ndy .nd-step{margin:10px 0;padding:12px 14px 14px;border-radius:18px;background:linear-gradient(140deg,#6B1F2C,#8a3340);color:#F2DAAD;box-shadow:0 6px 18px rgba(107,31,44,.25)}#ndy .sp-h{display:flex;justify-content:space-between;align-items:center}#ndy .sp-h b{font-size:12px;letter-spacing:.14em;color:#C9A86A}#ndy .sp-h span{font-size:11px;font-weight:800;color:#e9c98a}#ndy .sp-bar{height:5px;border-radius:9px;background:rgba(255,255,255,.15);margin:7px 0 9px;overflow:hidden}#ndy .sp-bar i{display:block;height:100%;background:linear-gradient(90deg,#C9A86A,#f6dfa8);border-radius:9px}#ndy .sp-t{font-size:18px;font-weight:900;color:#fff}#ndy .sp-d{margin:4px 0 2px;font-size:13.5px;line-height:1.55;color:#fff3dc}#ndy .sp-l{margin:0 0 10px;font-size:11.5px;color:#e0c08a}#ndy .nd-step{padding:10px 12px 8px!important}#ndy .sp-bar{margin:6px 0 8px!important}#ndy .sp-row{display:flex;align-items:center;gap:6px}#ndy .sp-row .sp-t{flex:1;font-size:16px!important;line-height:1.3}#ndy .sp-row button{border:0;border-radius:11px;padding:9px 12px;font:900 13px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}#ndy .sp-more{display:block;margin:4px 0 0;padding:2px 0;border:0;background:none;color:#e0c08a;font:800 10.5px inherit;font-family:inherit;cursor:pointer}#ndy .sp-x{display:none}#ndy .nd-step.open .sp-x{display:block}#ndy .sp-x .sp-d{margin:4px 0 2px!important;font-size:12.5px!important}#ndy .sp-x .sp-l{margin:0 0 4px!important}#ndy .sp-m{font-size:11.5px;font-weight:800;color:#f2daad;margin:-2px 0 8px}#ndy .sp-m b{color:#ffd76a;font-size:14px}#ndy .nd-coin{display:flex;align-items:center;gap:10px;margin:10px 0 0;padding:10px 12px;border-radius:16px;background:linear-gradient(135deg,#fff3c4,#f0c860);box-shadow:0 4px 14px rgba(201,168,106,.45)}#ndy .nd-coin em{font-style:normal;flex:0 0 46px;height:46px;border-radius:50%;display:grid;place-items:center;font:900 18px inherit;font-family:inherit;color:#6b3a00;background:radial-gradient(circle at 35% 30%,#fff7c8,#f0b429 60%,#b07a10);box-shadow:0 2px 0 #8a5a10}#ndy .nd-coin b{display:block;font-size:15px;color:#4a1620}#ndy .nd-coin small{font-size:11px;color:#7a4a10;font-weight:700}#ndy .sp-b{display:flex;gap:8px}#ndy .sp-b button{flex:1;border:0;border-radius:12px;padding:11px 8px;font:900 13.5px inherit;font-family:inherit;cursor:pointer}#ndy .sp-go{background:rgba(255,255,255,.14);color:#fff}#ndy .sp-dn{background:linear-gradient(180deg,#f3d08a,#C9A86A);color:#4a1620}#ndy .sp-ok{display:flex;gap:10px;align-items:center}#ndy .sp-ok em{font-style:normal;width:36px;height:36px;border-radius:50%;background:#C9A86A;color:#4a1620;display:grid;place-items:center;font-weight:900;font-size:18px;flex:0 0 36px}#ndy .sp-ok b{display:block;color:#fff;font-size:14px}#ndy .sp-ok small{color:#e9c98a;font-size:11.5px}'+
'#ndy .pop{animation:ndPop .5s cubic-bezier(.2,1.6,.4,1)}@keyframes ndPop{from{transform:scale(.3)}}';
document.head.appendChild(s)}
var QOPEN=0;function render(host){var d=DB(),t=dk(),now=jst(),e=d.days[t];var start=START||d.first||t;var nd=Math.floor((fromKey(t)-fromKey(start))/864e5)+1;
 var ago=[[30,'1か月前の今日'],[365,'1年前の今日'],[7,'1週間前の今日']].map(function(a){var x=new Date(fromKey(t).getTime()-a[0]*864e5),k=dk(new Date(x.getTime()));var ee=d.days[k];return ee&&ee.t?{l:a[1],e:ee,k:k}:null}).filter(Boolean)[0];
 if(!VIEW)VIEW=[now.getUTCFullYear(),now.getUTCMonth()];
 var y=VIEW[0],m=VIEW[1],first=new Date(Date.UTC(y,m,1)).getUTCDay(),dim=new Date(Date.UTC(y,m+1,0)).getUTCDate(),cells='';
 for(var i=0;i<7;i++)cells+='<div class="w">'+WD[i]+'</div>';for(i=0;i<first;i++)cells+='<div></div>';
 for(var dd=1;dd<=dim;dd++){var k=y+'-'+('0'+(m+1)).slice(-2)+'-'+('0'+dd).slice(-2),ee=d.days[k],cls='d'+(ee&&ee.m!=null?' mo':d.log[k]?' lg':'')+(k===t?' td':'')+(k===SEL?' sel':'')+(k>t?' fu':'');
  cells+='<button class="'+cls+'" data-k="'+k+'">'+(ee&&ee.m!=null?'<span>'+dd+'</span>'+MOODS[ee.m][0]:dd)+'</button>'}
 var mk=y+'-'+('0'+(m+1)).slice(-2),inMonth=Object.keys(d.log).filter(function(k){return k.indexOf(mk)===0}).length;
 var totalLog=Object.keys(d.log).length,totalRec=Object.keys(d.days).filter(function(k){return d.days[k].t||d.days[k].m!=null}).length;
 var pk=SEL&&SEL!==t&&d.days[SEL]?d.days[SEL]:null;
 var stk=0;for(var sd=fromKey(t).getTime();d.log[dk(new Date(sd))];sd-=864e5)stk++;
 host.innerHTML='<div class="nd-top"><div class="nd-dt"><span>'+(now.getUTCMonth()+1)+'月'+now.getUTCDate()+'日（'+WD[now.getUTCDay()]+'）</span><b>今日のスタンプ <i>✓</i></b><small>+1コイン もらいました・明日もまた もらえます</small></div><div class="nd-st"><em>'+Math.max(1,stk)+'</em>日<br>連続</div></div>'+
 '<div class="nd-step" id="ndStep"></div>'+
 (ago?'<div class="nd-back"><small>'+ago.l+'（'+fmt(ago.k)+'）'+(ago.e.m!=null?' '+MOODS[ago.e.m][0]:'')+'</small>'+esc(ago.e.t)+'</div>':'')+
 '<div class="nd-q" id="ndQ"></div>'+
 '<div class="nd-cal"><div class="nd-ch"><button id="ndP">‹</button><span>'+y+'年'+(m+1)+'月　ログインした日 '+inMonth+'日</span><button id="ndN">›</button></div><div class="nd-g">'+cells+'</div>'+
 (pk?'<div class="nd-pk"><small>'+fmt(SEL)+' '+(pk.m!=null?MOODS[pk.m][0]+' '+MOODS[pk.m][1]:'')+'</small><div class="q">'+esc(pk.q||'')+'</div>'+esc(pk.t||'（ひとことなし）')+'</div>':(SEL&&SEL!==t?'<div class="nd-pk"><small>'+fmt(SEL)+'</small>'+(d.log[SEL]?'この日はログインだけ':'この日の記録はありません')+'</div>':''))+
 '<div class="nd-sum"><div><b>'+totalLog+'</b>ログインした日</div><div><b>'+totalRec+'</b>記録した日</div><div><b>'+nd+'</b>はじまりから</div></div>'+covHtml(totalRec)+yearHtml(d,y)+'</div>';
 drawStep(host.querySelector('#ndStep'));var qel=host.querySelector('#ndQ');if(QOPEN||(e&&(e.t||e.m!=null)))drawQ(qel,e);else{qel.className='nd-q nd-qc';qel.innerHTML='<button class="nd-qo"><span>📝</span><b>今日の気分を残す</b><small>自分だけの日記・やらなくてもOK</small><i>›</i></button>';qel.querySelector('.nd-qo').onclick=function(){QOPEN=1;qel.className='nd-q';drawQ(qel,e)}}var yb=host.querySelector('#ndYb');if(yb)yb.onclick=function(){YEAR=!YEAR;render(host)};var cal=host.querySelector('.nd-cal');var cv=cov(totalRec).c;if(cal){cal.style.background=cv[2];cal.style.boxShadow='inset 0 0 0 2px '+cv[3]}
 host.querySelector('#ndP').onclick=function(){VIEW=m?[y,m-1]:[y-1,11];render(host)};host.querySelector('#ndN').onclick=function(){VIEW=m==11?[y+1,0]:[y,m+1];render(host)};
 host.querySelectorAll('.nd-g .d').forEach(function(b){b.onclick=function(){var k=b.dataset.k;if(k>t)return;SEL=SEL===k?null:k;render(host)}})}
function covHtml(n){var o=cov(n);return'<div class="nd-cov" style="--c:'+o.c[3]+'"><b>📔 '+o.c[1]+'</b><span>'+(o.nx?'あと'+(o.nx[0]-n)+'日記録すると「'+o.nx[1]+'」':'いちばん上の表紙です')+'</span></div>'}
function yearHtml(d,y){if(!YEAR)return'<button class="nd-yb" id="ndYb">'+y+'年の気分を色で見る</button>';var r='';for(var m=0;m<12;m++){r+='<div class="yr"><i>'+(m+1)+'</i>';var dim=new Date(Date.UTC(y,m+1,0)).getUTCDate();for(var dd=1;dd<=31;dd++){if(dd>dim){r+='<u class="x"></u>';continue}var k=y+'-'+('0'+(m+1)).slice(-2)+'-'+('0'+dd).slice(-2),e=d.days[k];r+='<u style="background:'+(e&&e.m!=null?MCOL[e.m]:d.log[k]?'#fff':'#efe6d4')+'"></u>'}r+='</div>'}
 return'<div class="nd-yr"><div class="yh"><b>'+y+'年の気分</b><button id="ndYb">とじる</button></div>'+r+'<div class="yl">'+MOODS.map(function(x,i){return'<span><u style="background:'+MCOL[i]+'"></u>'+x[1]+'</span>'}).join('')+'</div></div>'}
function drawQ(q,e,edit){var t=dk(),qq=(e&&e.q)||qOf(t);
 if(e&&(e.t||e.m!=null)&&!edit){q.innerHTML='<small>今日のひとこと</small><b>'+esc(qq)+'</b><div class="nd-done"><span class="m pop">'+(e.m!=null?MOODS[e.m][0]:'📝')+'</span><div><p>'+esc(e.t||'')+'</p><button class="nd-ed">書きなおす</button></div></div>';q.querySelector('.nd-ed').onclick=function(){drawQ(q,e,1)};return}
 var mood=e&&e.m!=null?e.m:null;
 q.innerHTML='<small>今日のひとこと</small><b>'+esc(qq)+'</b><div class="nd-md">'+MOODS.map(function(x,i){return'<button data-i="'+i+'" class="'+(mood===i?'on':'')+'">'+x[0]+'<i>'+x[1]+'</i></button>'}).join('')+'</div><textarea maxlength="200" placeholder="ひとことでOK。あとから見返せます（自分だけが見られます・機種変更しても残ります）">'+esc(e&&e.t||'')+'</textarea><p class="nd-pv">書いた内容は保存され、ご本人だけが見られます（<a href="https://finbook888.com/privacy" target="_blank" rel="noopener">プライバシーポリシー</a>）。ほかの人の病気など、人に知られたくないことは書かないでください</p><button class="nd-sv"'+(mood==null?' disabled':'')+'>記録する</button>';
 var sv=q.querySelector('.nd-sv'),ta=q.querySelector('textarea');
 q.querySelectorAll('.nd-md button').forEach(function(b){b.onclick=function(){mood=+b.dataset.i;q.querySelectorAll('.nd-md button').forEach(function(x){x.classList.toggle('on',x===b)});sv.disabled=false;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}}});
 sv.onclick=function(){var d=DB();d.days[t]={m:mood,t:(ta.value||'').trim().slice(0,200),q:qq,at:Date.now()};d.log[t]=1;save(d);pushDay(t,d.days[t]);SEL=null;var host=document.getElementById('ndy');if(host)render(host);try{window.dispatchEvent(new CustomEvent('fb-diary',{detail:{day:t}}))}catch(_){}}}
/* 今日の1歩（72日）：かんたん物販＋お小遣い作り（モニター）＋動画。1日1つ、5分以内。
   [タイトル, やること, できたら分かること] */
const STEP72=(()=>{const S=[
["1分で分かる物販","かんたん物販の1分動画を見る","仕入れ・撮影・発送なしで始められる仕組み"],
["物販のLINEを追加","青たぬき（物販の公式LINE）を友だち追加して、商品リストを受け取る","出品できる商品の一覧が手に入る"],
["気になる商品3つ","商品リストを開いて、売れそうな商品に3つ印をつける","自分が選ぶ目線ができる"],
["売れた値段を見る","印をつけた商品をメルカリで検索して、「売り切れ」の値段を見る","いくらで売れているか分かる"],
["はじめての出品","1つ目を出品する（リストの文章をコピーして貼るだけ）","出品は5分で終わる"],
["動画 第1章","まなぶ→かんたん物販の第1章を見る","物販の全体の流れ"],
["2つ目の出品","2つ目を出品する","2回目はもっと早い"],
["お小遣い作り","お小遣い作りの美容モニターを開いて、内容を読む","商品を受け取って送り返すだけでもらえる仕組み"]];
const LIST=[["今日の出品","リストから1つ出品する","出品数がふえるほど売れるチャンスがふえる"],
["ちがうジャンル","今まで出していないジャンルから1つ出品する","どのジャンルが売れやすいか分かってくる"],
["いいね多めを狙う","いいねが付いている出品と同じジャンルから1つ出品する","反応がある所に出すと売れやすい"],
["タイトルを整える","出品中の1つのタイトルを、売れている人のタイトルに近づける","検索で見つけてもらいやすくなる"],
["1枚目の写真","出品中の1つの1枚目の写真を、一番見やすい写真に入れ替える","最初の1枚で見るかどうかが決まる"]];
const CHK=[["売れたら報告","売れていたら、DADAの商品ページとメルカリの売れた画面の写真をLINEで送る（売れていなければ、出品中の数を数える）","売れたあとの流れが分かる"],
["値段の見直し","1週間以上売れていない出品を1つ選び、メルカリの売れた値段と比べる","値段が合っているか分かる"]];
const FUN=[["お金の豆知識","まなぶ→知識の動画を1本見る","お金の話が少しずつ分かる"],
["まとめて相談","お小遣い作りの「Zoomでまとめて申し込み」の内容を読む","1回の相談でまとめて進められる"]];
const out=S.slice();let ch=2,li=0,ck=0,fn=0,d=out.length;
while(out.length<72){d++;
 if(d%7===0){out.push(["1週間のふり返り","今週の出品数と、売れた数を数えて書く","ふえている数が自分の進み"]);continue}
 if(d%4===0&&ch<=18){out.push(["動画 第"+ch+"章","まなぶ→かんたん物販の第"+ch+"章を見る","物販のコツが1つふえる"]);ch++;continue}
 if(d%9===0){out.push(FUN[fn++%FUN.length]);continue}
 if(d%5===0){out.push(CHK[ck++%CHK.length]);continue}
 out.push(LIST[li++%LIST.length])}
return out})();

function SK(){return'fb_step_'+(MID||'x')}
function SD(){try{var o=JSON.parse(localStorage.getItem(SK())||'null');if(o&&o.days)return o}catch(e){}return{n:0,days:{},st:0,last:''}}
function SS(o){try{localStorage.setItem(SK(),JSON.stringify(o))}catch(e){}}
var STEP2=[["売れ筋から1つ","商品リストで「売れ筋」の印がある商品から1つ出品する","売れている物から出すと早く売れやすい"],
["まとめて値下げ","2週間売れていない出品を1つ、50円だけ下げる","少しの値下げで動くことがある"],
["説明文を短く","出品中の1つの説明文を、最初の3行で中身が分かる形に直す","スマホでは最初の3行しか読まれにくい"],
["新しいジャンル","まだ出していないジャンルを1つ選んで出品する","売れるジャンルが見つかるかもしれない"],
["いいねの多い順","いいねが一番多い出品を見て、同じ商品をもう1つ出品する","反応がある商品は、もう1つ出しても売れやすい"],
["売れた商品の記録","今月売れた商品と利益を、物販の利益計算で計算する","どれが一番もうかったか分かる"],
["週のふり返り","今週の出品数・売れた数・いいね数を書く","数字で自分の進みが分かる"],
["動画をもう一度","物販の動画で、一番気になった章をもう一度見る","2回目は気づくことが変わる"],
["お小遣い作りの新着","お小遣い作りの画面で、新しく増えた案件を見る","すぐできる案件が増えていることがある"],
["今日の出品","リストから1つ出品する","出品数がふえるほど売れるチャンスがふえる"]];
function stIdx(n){return n<72?n:1000+((n-72)%STEP2.length)}
function stGet(i){return i>=1000?STEP2[i-1000]:STEP72[i]}
function stAct(i){var x=stGet(i),t=x[0]+x[1];if(/ふり返り/.test(x[0]))return null;if(/第\d+章/.test(t))return["bp","learn","動画をひらく"];if(/1分動画/.test(t))return["bp","top","1分動画をひらく"];if(/報告/.test(x[0]))return['bp','rep','「売れたら」をひらく'];if(/値段|利益計算/.test(t))return['bp','calc','利益計算をひらく'];if(/モニター|お小遣い|まとめて/.test(t))return['scr','poi','お小遣い作りをひらく'];if(/豆知識/.test(x[0]))return['scr','learn','まなぶをひらく'];return['bp','top','物販をひらく']}
function stGo(a){var sh=document.getElementById('smSheet');if(sh)sh.classList.remove('on');setTimeout(function(){try{if(a[0]==='bp'&&window.fbBuppan)window.fbBuppan.open(a[1]);else if(window.showScr)window.showScr(a[1])}catch(e){}},120)}
var MILES=[[5,'はじめての出品'],[14,'出品5つ・売れる準備ができる'],[30,'出品10こ・売れ始める目安'],[50,'出品20こ・毎月売れる状態'],[72,'出品25こ・稼げる流れの完成']];
function mileOf(n){for(var i=0;i<MILES.length;i++)if(n<MILES[i][0])return MILES[i];return null}
function drawStep(el){if(!el)return;var cb=document.getElementById('ndCoin');if(false&&NEWDAY&&!cb){cb=document.createElement('div');cb.id='ndCoin';cb.className='nd-coin pop';var nlog=Object.keys(DB().log).length;cb.innerHTML='<em>+1</em><div><b>ログインで1コインもらいました</b><small>明日も開くと、また1コインもらえます</small></div>';el.parentNode.insertBefore(cb,el);try{localStorage.setItem('fb_coin_seen_'+dk(),'1')}catch(e){}}var o=SD(),t=dk(),di=o.days[t],done=di!=null,i=done?di:stIdx(o.n),x=stGet(i),day=(done?o.n:o.n+1),a=stAct(i);
 var ml=mileOf(o.n),mlh=ml?'<div class="sp-m">あと<b>'+(ml[0]-o.n)+'回</b>やると「'+ml[1]+'」</div>':'',nx=stGet(stIdx(o.n)),pct=Math.min(100,Math.round(Math.min(o.n,72)/72*100));
 var head='<div class="sp-h"><b>今日やること（5分）</b><span>'+(day>72?'2周目 '+(day-72)+'日目':'72日コース '+day+'日目')+'</span></div><div class="sp-bar"><i style="width:'+pct+'%"></i></div>'+mlh;
 if(done){el.innerHTML=head+'<div class="sp-ok"><em class="pop">✓</em><div><b>「'+esc(x[0])+'」できた</b><small>'+(o.st>1?o.st+'日つづけています・':'')+'明日は「'+esc(nx[0])+'」</small></div></div>';return}
 el.innerHTML=head+'<div class="sp-t">'+esc(x[0])+'</div><p class="sp-d1">'+esc(x[1])+'</p><div class="sp-row">'+(a?'<button class="sp-go">▶ やってみる</button>':'')+'<button class="sp-dn">'+(a?'できた ✓':'やった ✓')+'</button></div><button class="sp-more">やり方を見る ▾</button><div class="sp-x"><p class="sp-l">'+esc(x[2])+'</p></div>';
 var mo=el.querySelector('.sp-more');mo.onclick=function(){el.classList.toggle('open');mo.textContent=el.classList.contains('open')?'とじる ▴':'やり方を見る ▾'};
 var g=el.querySelector('.sp-go');if(g)g.onclick=function(){stGo(a)};
 el.querySelector('.sp-dn').onclick=function(){var o=SD(),t=dk();if(o.days[t]!=null)return;var y=dk(new Date(fromKey(t).getTime()-864e5));o.st=o.last===y?(o.st||0)+1:1;o.last=t;o.days[t]=stIdx(o.n);o.n++;SS(o);try{fetch('https://minna-no-machi-api.toasovie-unei888.workers.dev/ev?k=m_step',{mode:'no-cors',keepalive:true}).catch(function(){})}catch(e){}try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}drawStep(el)}}
function mount(){var sh=document.getElementById('smSheet');if(!sh)return;var card=sh.querySelector('.sh-card');if(!card)return;var host=document.getElementById('ndy');
 if(!host){host=document.createElement('div');host.id='ndy';var hd=card.querySelector('.sh-head');if(hd&&hd.nextSibling)card.insertBefore(host,hd.nextSibling);else card.insertBefore(host,card.firstChild)}
 markLogin();VIEW=null;SEL=null;render(host);sync()}
function who(){try{var ms=window.$memberstackDom;if(ms&&ms.getCurrentMember)return ms.getCurrentMember().then(function(r){var m=r&&r.data;if(m){MID=m.id||MID;var c=m.createdAt||m.created_at||(m.metaData&&m.metaData.createdAt);if(c){var x=new Date(c);if(!isNaN(x))START=dk(new Date(x.getTime()+9*36e5))}}})}catch(e){}return Promise.resolve()}
css();who().then(function(){markLogin();var sh=document.getElementById('smSheet');
 var hook=function(){var s=document.getElementById('smSheet');if(!s||s.__nd)return;s.__nd=1;new MutationObserver(function(){if(s.classList.contains('on')&&!s.__open){s.__open=1;mount()}if(!s.classList.contains('on'))s.__open=0}).observe(s,{attributes:true,attributeFilter:['class']});if(s.classList.contains('on')){s.__open=1;mount()}};
 hook();var n=0,iv=setInterval(function(){hook();if(++n>40)clearInterval(iv)},500)});
window.fbDiary={open:function(){var s=document.getElementById('smSheet');if(s){s.classList.add('on')}},data:DB};
})();
/* 友だち対戦のリンク（?mj=1234）から来たら、みんなのまちを自動で開く（中のゲームが部屋に入る） */
(function(){try{if(!/[?&]mj=\d{4}/.test(location.search))return;var n=0;(function w(){if(window.fbMachi&&window.fbMachi.open){try{window.fbMachi.open()}catch(e){}return}if(++n<60)setTimeout(w,500)})()}catch(e){}})();
/* まちが途中で落ちてホームに戻ったとき：自動でまちを開き直す */
(function(){try{var hb=+(localStorage.getItem('machi_hb')||0);window.addEventListener('pagehide',function(){try{localStorage.removeItem('machi_hb')}catch(e){}});
 document.addEventListener('click',function(e){try{if(e.target&&e.target.closest&&e.target.closest('#mcX'))localStorage.removeItem('machi_hb')}catch(_){}},true);
 if(!hb||Date.now()-hb>90000||/[?&](mj|ch|dg)=/.test(location.search))return;localStorage.removeItem('machi_hb');var n=0;(function w(){if(window.fbMachi&&window.fbMachi.open){try{window.fbMachi.open()}catch(e){}return}if(++n<60)setTimeout(w,500)})()}catch(e){}})();

/* 毎朝の宝箱（O_takara.js）をここから読み込む（12/28）
   会員ホームが読み込む L_machi.js は古い版で固定されていて、宝箱を読み込む行が入っていなかったため。
   O_takara.js 側で二重に動かないようにしてある（window.__tk） */
(function(){if(window.__tkL)return;window.__tkL=1;
 var U=['https://raw.githubusercontent.com/toasovieunei888-bot/finbook-assets/main/O_takara.js?t='+Date.now(),'https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/O_takara.js'];
 function ld(i){if(i>=U.length||window.__tk)return;fetch(U[i],{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){if(t.indexOf('__tk')<0)throw 0;if(!window.__tk)(0,eval)(t)}).catch(function(){ld(i+1)})}
 setTimeout(function(){ld(0)},200)})();
