/*! J_kancho.js  おかねの図書館：会員ホームの「フクロウ館長」カードと相談画面
    記録は localStorage の kc_v1（会員データへの保存は A_finbook-home.js の __fbsync が行う） */
(function(){
if(window.__kc)return;window.__kc=1; /* H_kasegi-map はこれがあると診断を自動で出さない */
var B='https://cdn.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@d1ea110/push-test/';
var OWL=B+'owl.webp',IM=B+'img/',ZK='https://zaiko-zero.pages.dev/';
var MON='https://s.lmes.jp/landing-qr/2012767897-HFFa0zFg?uLand=iJAZFB',RET='https://tsunagu.mkgrp.biz/apply/5hfxcjhz4k';
var LN='https://line.me/R/oaMessage/%40473rjhho/?',BLN='https://lin.ee/Tz5BfZw',DADA='https://nsb88.shop-pro.jp/customer/signup/new';
function J(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function rd(){var o=J('kc_v1');return o&&typeof o==='object'?o:{}}
function wr(o){var s=rd();Object.keys(o).forEach(function(k){s[k]=o[k]});try{localStorage.setItem('kc_v1',JSON.stringify(s))}catch(e){}}
function cnt(v){return v&&typeof v==='object'?Object.keys(v).length:0}

/* ===== いまの状態（ほかの画面の記録も読む） ===== */
function bpState(){if(window.fbBuppan)return window.fbBuppan.state();var s=J('bp-v1')||{};return{st:s.st||{},linked:false,code:''}}
function bStep(){var b=bpState(),s=b.st||{},k=rd().b||0;return Math.max(k,s.s5||s.s6?4:s.s4?3:s.s3?2:b.linked?1:0)}
function qStep(){var k=rd(),p=J('pk3-done')||{};return k.d1?(k.d2||p.p1?2:1):(k.d2||p.p1?-1:0)} /* 0=1つ目 1=2つ目 -1=2つ目だけ済み 2=両方 */
function track(){var k=rd();if(k.ch)return k.ch;
  if(bStep()>0||(bpState().st||{}).s1)return'bup';
  if(cnt(J('pk3-done'))||cnt(J('jk_done')))return'pick';
  if(cnt(J('rmb_history')))return'rep';
  return''}

var BS=[['商品リストをもらおう','LINEをつなぐと、売る商品のリストがすぐ届きます','LINEをひらく'],['商品のサイトに登録しよう','売れた商品を注文するサイト「DADA」です','登録ページをひらく'],['メルカリの準備をしよう','動画を見ながら、5分ほどで終わります','▶ 動画を見る'],['1つ出品してみよう','リストから1つ選んで、写真と文をコピペするだけ','▶ やり方を見る']];
var RS=[['相場を見てみよう','マスターブックで、家にあるバッグや財布の値段を調べます'],['仕入れる品番を1つ選ぼう','「GO」マークの品番だけにすると、失敗しにくいです'],['直して、売ってみよう','直し方は「リペアの仕方」で、素材と症状から探せます']];
var QA={pick:[['お金はかかる？','相談は無料です。やるものは自分で選べます。合わないものは断ってOKです'],['いつもらえる？','案件ごとに違います。「届いた商品を送り返す」ほうは、最初は来月15日です'],['何をするのか不安','担当の人とZoomで一緒に進めます。分からないことは、その場で聞けます']],
bup:[['先にお金はいる？','いりません。売れてから仕入れるので、在庫も持ちません'],['1個でいくら残る？','例：3,000円で売れて原価1,500円なら、手元に835円。物販の「利益計算」で自分の商品も計算できます'],['売れたらどうする？','物販の「売れたら」から、青たぬきLINEに報告します。発送は運営がします']],
rep:[['何から始める？','マスターブックで、家にあるバッグや財布の相場を見てみましょう'],['元手はいる？','仕入れをするときは必要です。相場を見るだけなら、かかりません'],['どのプランで使える？','コンプリート（月2,999円）から使えます']],
trd:[['相談は無料？','無料です。1回30分、Zoomで話します'],['経験がなくてもいい？','大丈夫です。今の経験とやりたいことを聞いて、一緒に考えます']]};
var NM={pick:['11','申し込みの続き'],bup:['5','メルカリの続き'],rep:['15','リペアの続き'],trd:['4','トレード相談の続き']};
function nextText(t){
  if(t==='bup'){var i=bStep();return BS[i]?'次は、'+BS[i][0]:'今日は何をする？'}
  if(t==='pick')return qStep()===2?'ほかの案件も見てみる？':'申し込みの続き、やる？';
  if(t==='rep'){var r=rd().r||0;return RS[r]?'次は、'+RS[r][0]:'今日は何をする？'}
  if(t==='trd')return rd().t?'Zoomで話す準備をしよう':'Zoomの日時、決まった？';
  return'何から始める？'}

/* ===== 見た目 ===== */
var F='font-family:"M PLUS Rounded 1c",sans-serif;';
var CSS=
'.kc-card{'+F+'background:linear-gradient(#FFFDF4,#FFF4D6);border:3px solid #F7C948;border-radius:20px;box-shadow:0 4px 0 #DCA31F;padding:9px 12px;display:grid;grid-template-columns:70px 1fr auto;gap:10px;align-items:center;margin:0 0 14px;color:#5A4632;animation:kcg 2.4s ease-in-out 3}'+
'@keyframes kcg{50%{box-shadow:0 4px 0 #DCA31F,0 0 0 7px #FFD95A80}}'+
'.kc-card img{width:70px;height:74px;object-fit:contain;display:block}.kc-card small{display:block;font-weight:800;font-size:13px;color:#B5480E}.kc-card b{display:block;font-weight:800;font-size:16px;line-height:1.4;word-break:auto-phrase}'+
'.kc-card .g2{grid-column:1/-1;display:grid;grid-template-columns:1fr auto;gap:8px}'+
'.kc-card button,#kc button,#kc a.y{'+F+'cursor:pointer;font-weight:800;-webkit-tap-highlight-color:transparent}'+
'.kc-card .cb{border:0;border-radius:99px;background:linear-gradient(#FFA27A,#FF8A5C);box-shadow:0 4px 0 #D9622F;color:#4A2210;font-size:15px;min-height:46px;padding:6px 15px}'+
'#kc .y,.kc-card .y{display:flex;align-items:center;justify-content:center;width:100%;border:0;border-radius:99px;background:linear-gradient(#58A950,#3D8C39);box-shadow:0 4px 0 #2C6A29;color:#fff;min-height:50px;font-size:16px;padding:9px 16px;margin-top:12px;text-decoration:none;box-sizing:border-box}'+
'#kc .l,.kc-card .l{display:block;width:100%;border:2px solid #EFE4C9;border-radius:99px;background:#fff;box-shadow:0 3px 0 #EADFC2;color:#5A4632;min-height:48px;font-size:15px;padding:8px 16px;margin-top:10px;box-sizing:border-box}'+
'.kc-card .g2 .y,.kc-card .g2 .l{margin:0;min-height:48px;font-size:15px;padding:8px 18px}.kc-card .g2 .l{width:auto}'+
'#kc .n{border:0;background:none;box-shadow:none;min-height:42px;margin-top:4px;color:#7A6A52;width:100%;font-size:14px}'+
'#kc{'+F+'position:fixed;inset:0;z-index:99990;background:#3b2f2099;display:none;align-items:center;justify-content:center;padding:14px;color:#5A4632;box-sizing:border-box}#kc.on{display:flex}'+
'#kc .bx{position:relative;width:100%;max-width:400px;max-height:100%;overflow:auto;background:#FFFEF9;border:2px solid #F7C948;border-radius:24px;box-shadow:0 6px 0 #DCA31F;padding:18px 18px 20px;text-align:center;box-sizing:border-box;-webkit-overflow-scrolling:touch}'+
'#kc .bx>img{height:84px;margin:0 auto 4px;display:block}#kc h2{font-size:23px;font-weight:800;line-height:1.45;margin:0;color:#5A4632;word-break:auto-phrase}#kc p{font-size:15px;font-weight:700;line-height:1.7;margin:6px 0 0;color:#7A6A52;word-break:auto-phrase}#kc .k{font-size:14px;font-weight:800;color:#B5480E;margin:0}#kc p.f{font-size:13px}'+
'#kc .x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:#F2EAD6;color:#5A4632;font-size:16px}'+
'#kc .ch{display:grid;gap:8px;margin-top:12px}#kc .ch button{display:grid;grid-template-columns:48px 1fr 14px;gap:10px;align-items:center;text-align:left;background:#FFFDF4;border:2px solid #EFE4C9;border-radius:18px;box-shadow:0 3px 0 #EADFC2;padding:8px 12px;min-height:62px;color:#5A4632;width:100%}'+
'#kc .ch img{width:48px;height:48px;object-fit:contain}#kc .ch i{width:42px;height:42px;border-radius:50%;background:#FFE9A8;display:grid;place-items:center;font-style:normal;font-size:20px;margin:auto}#kc .ch b{display:block;font-size:16px;font-weight:800;line-height:1.4;word-break:auto-phrase}#kc .ch strong{display:block;font-size:15px;font-weight:800;color:#B5480E;line-height:1.4}#kc .ch small{display:block;font-size:13px;font-weight:600;color:#7A6A52;line-height:1.5;word-break:auto-phrase}#kc .ch u{text-decoration:none;color:#3D8C39;font-size:18px}'+
'#kc .vt{position:relative;display:block;width:min(46%,21vh);margin:12px auto 0;padding:0;border:0;border-radius:14px;overflow:hidden;background:#081b40}#kc .vt img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover}#kc .vt i{position:absolute;left:0;right:0;bottom:11%;margin:auto;width:46px;height:46px;border-radius:50%;background:#F7C948;border:3px solid #fff;display:grid;place-items:center;font-style:normal;font-size:17px;color:#5A4632;padding-left:3px;box-sizing:border-box}#kc .vt u{position:absolute;right:6px;bottom:6px;background:#3b2f20d9;color:#fff;text-decoration:none;font-size:12px;border-radius:7px;padding:1px 7px}#kc .vt.on{width:min(78%,32vh)}#kc .vt video{display:block;width:100%;aspect-ratio:9/16}'+
'#kc button:focus-visible,#kc a:focus-visible,.kc-card button:focus-visible{outline:3px solid #2F7DD6;outline-offset:2px}'+
'@media (max-height:640px){#kc .bx{padding:12px 14px 15px}#kc .bx>img{height:54px}#kc h2{font-size:20px}#kc .ch button{min-height:54px;padding:5px 10px}#kc .ch{gap:6px;margin-top:8px}}'+
'@media (prefers-reduced-motion:reduce){.kc-card{animation:none}}';

/* ===== 画面 ===== */
function cb(go,pic,t,sub,yen){return '<button data-k="'+go+'">'+(/^\d+$/.test(pic)?'<img src="'+IM+pic+'.jpg" alt="">':'<i>'+pic+'</i>')+'<span><b>'+t+'</b>'+(yen?'<strong>'+yen+'</strong>':'')+'<small>'+sub+'</small></span><u>›</u></button>'}
function A(u,t,k){return '<a class="y" href="'+u+'" target="_blank" rel="noopener"'+(k?' data-k="'+k+'"':'')+'>'+t+'</a>'}
function Bt(k,t,c){return '<button class="'+(c||'l')+'" data-k="'+k+'">'+t+'</button>'}
function line(t){return LN+encodeURIComponent(t)}
/* ===== 会員の名前・登録メール・プラン（Zoom相談の文と、物販の目安の金額に使う） ===== */
var ME={n:'',m:'',full:false};
function loadMe(){var t=0;(function go(){var ms=window.$memberstackDom;
  if(!ms||!ms.getCurrentMember){if(++t<40)setTimeout(go,250);return}
  ms.getCurrentMember().then(function(r){var m=r&&r.data;if(!m)return;var cf=m.customFields||{};
    ME.n=String(cf['first-name']||cf['mile-name']||'').trim();ME.m=(m.auth&&m.auth.email)||'';
    var act=(m.planConnections||[]).filter(function(p){return !p.status||/ACTIVE|TRIAL/i.test(p.status)||p.active===true});
    ME.full=/92a40drq|dz6o0vm7|pln_--8o3v0sfm|pln_--y200g9e|pln_--hw6y0c9e/.test(JSON.stringify(act))||act.some(function(p){return Number(p.payment&&p.payment.amount)>=2999}); /* I_buppan と同じ見分け方 */
  }).catch(function(){})})()}
function zoomLine(t){return line(t+'\n\nお名前：'+ME.n+'\n登録メール：'+ME.m)}
function step(n,max,x,main,done,extra){return sheet('<p class="k">やることは1つだけ（'+n+'／'+max+'）</p><h2>'+x[0]+'</h2><p>'+x[1]+'</p>'+main+Bt(done,'できた！')+(extra||'')+Bt('close','あとでやる','n'))}
var V={
 talk:function(){sheet('<h2>何をしてみたい？</h2><div class="ch">'+cb('s_pick','11','早くお金にしたい','申し込むだけ・元手0円','毎月1.5〜2万円')+cb('s_bup','5','メルカリで売って稼ぎたい','物販・主婦や学生にも',ME.full?'月1〜5万円':'月5,000〜1万円')+cb('s_rep','15','しっかり稼ぎたい','ブランド品を直して売る','月数万〜数十万円をめざす')+cb('s_trd','4','投資・トレードを教わりたい','まずは無料のZoomで相談')+cb('close','👀','まだ見てるだけ','あとで決める')+'</div><p class="f">金額は目安です。行動量で変わります</p>')},
 again:function(){var t=track();if(!t)return V.talk();sheet('<h2>おかえり！<br>今日はどうする？</h2><div class="ch">'+cb('cont',NM[t][0],NM[t][1],nextText(t))+cb('help','💬','分からないことを聞く','よくある質問・LINEで質問')+cb('talk','🔍','ほかの稼ぎ方を見る','選び直してもOK')+'</div>')},
 cont:function(){var t=track();if(t==='bup'&&V.away){V.away=0;return V.bupv()}(V[t]||V.talk)()},
 help:function(){var t=track()||'bup';sheet('<h2>何が分からない？</h2>'+QA[t].map(function(q,i){return Bt('q'+i,q[0])}).join('')+A(line('質問があります：'),'ほかのことをLINEで聞く')+Bt('again','もどる','n'))},
 /* 早くお金に */
 pick:function(){var q=qStep();
  if(q===2)return sheet('<h2>2つとも終わったね！</h2><p>ほかの案件も、上から順に進められます</p>'+Bt('poi','ポイ活をひらく','y')+Bt('talk','ほかの稼ぎ方を見る')+Bt('close','とじる','n'));
  if(q===1)return step(2,2,['届いた商品を送り返すだけ','目安 毎月1万〜1.5万円。届いた商品は使わずに送り返します（送料0円）。最後に、定期便を止める手続きをします'],A(RET,'申し込む（5分）'),'d2');
  step(1,2,['LINEで日時を決めよう','目安 合計2.5万〜15万円。担当の人とZoomで、できるものをまとめて申し込みます。相談は無料で、やるものは自分で選べます'],A(MON,'LINEを追加する'),'d1',q===0?Bt('skip1','こっちはやらない'):'')},
 /* メルカリ */
 bupv:function(){sheet('<h2>まず1分だけ<br>見てみる？</h2><p>メルカリで売って稼ぐ「物販」のしくみ</p><button class="vt" data-k="mov" aria-label="物販の1分説明動画を見る"><img src="'+ZK+'intro.jpg" alt="在庫ゼロ物販 1分でわかるしくみ"><i>▶</i><u>1:16</u></button>'+(bStep()>0?Bt('bup','続きから進める','y'):Bt('bup','やってみる','y')+Bt('pos','もうやってる人は、続きから')))},
 pos:function(){sheet('<h2>どこまでできた？</h2><div class="ch">'+cb('p1','💬','LINEはつないだ','商品リストが届いている')+cb('p2','🛒','DADAに登録した','次はメルカリの準備')+cb('p4','📦','出品したことがある','もう売っている人')+'</div>'+Bt('bupv','もどる','n'))},
 bup:function(){var i=bStep(),x=BS[i],b=bpState();
  if(!x){var w=V.jd;V.jd=0;return sheet('<h2>'+(w?'出品できたね！':'おかえり！')+'<br>今日は何をする？</h2><div class="ch">'+cb('bt_top','➕','もう1つ出品する','商品リストから選ぶ')+cb('bt_rep','🎉','売れたので報告する','文と写真をLINEで送る')+cb('bt_top','🔖','値下げをチェックする','売れ残りを見直す')+'</div>'+Bt('bupv','▶ 1分の説明を見る','n'))}
  step(i+1,4,x,i===0?A(b.code?'https://line.me/R/oaMessage/%40072kdewl/?'+encodeURIComponent('連携コード：'+b.code):BLN,x[2]):i===1?A(DADA,x[2]):Bt(i===2?'bt_c4':'bt_c6',x[2],'y'),'bn',Bt('bupv','▶ 1分の説明を見る'))},
 /* リペア */
 rep:function(){var r=rd().r||0,x=RS[r];
  if(!x)return sheet('<h2>おかえり！<br>今日は何をする？</h2><div class="ch">'+cb('repair','📕','相場をしらべる','マスターブックをひらく')+cb('repair','🧵','直し方をさがす','素材と症状から探せる')+cb('help','💬','分からないことを聞く','よくある質問・LINEで質問')+'</div>');
  step(r+1,3,x,Bt('repair','リペアをひらく','y'),'rn',r===0?'<p class="f">ブランド品を直して売る「リペア」は、コンプリート（月2,999円）から使えます</p>':'')},
 /* トレード */
 trd:function(){
  if(rd().t)return sheet('<h2>あとは、<br>Zoomで話すだけ</h2><p>聞きたいことを1つ決めておくと、話が早いです</p>'+Bt('close','分かった','y')+A(zoomLine('トレードの相談の日時を変えたいです'),'日時を変える').replace('class="y"','class="l" style="text-decoration:none;display:flex;align-items:center;justify-content:center"')+Bt('talk','ほかの稼ぎ方を見る','n'));
  sheet('<h2>無料のZoomで<br>相談しませんか？</h2><p>1回30分。今の経験とやりたいことを聞いて、合う進め方を一緒に考えます</p>'+'<p class="f">'+(ME.n&&ME.m?'LINEに、名前と登録メールが入った文が出ます。そのまま送ってください':'LINEに出る文に、名前と登録メールを書いて送ってください')+'</p>'+A(zoomLine('トレードの無料Zoom相談をお願いします'),'LINEで相談する')+Bt('tn','日時が決まった！')+Bt('talk','ほかのも見る','n'))}
};
[0,1,2].forEach(function(i){V['q'+i]=function(){var q=(QA[track()||'bup'])[i];if(!q)return V.help();sheet('<h2>'+q[0]+'</h2><p>'+q[1]+'</p>'+Bt('cont','分かった、進める','y')+Bt('help','ほかの質問'))}});

var ov,card,sig='';
function sheet(h){ov.innerHTML='<div class="bx" role="dialog" aria-modal="true"><button class="x" data-k="close" aria-label="閉じる">✕</button><img src="'+OWL+'" alt="">'+h+'</div>';ov.classList.add('on');document.documentElement.style.overflow='hidden'}
function close(){ov.classList.remove('on');ov.innerHTML='';document.documentElement.style.overflow='';draw()}
function scr(k){close();if(window.showScr)window.showScr(k)}
function bp(t,a){close();if(window.fbBuppan)window.fbBuppan.open(t,a);else location.href='/soushuhen'}
function bmark(n){wr({ch:'bup',b:Math.max(rd().b||0,n)});if(window.fbBuppan)window.fbBuppan.mark(n)}
function act(k){
 if(k==='close')return close();
 if(/^s_/.test(k)){var t=k.slice(2);wr({ch:t});if(t==='bup')return bStep()>0?V.bup():V.bupv();return V[t]()}
 if(/^p[124]$/.test(k)){bmark(+k[1]);return V.bup()}
 if(k==='bn'){var n=bStep()+1;if(n===4)V.jd=1;bmark(n);return V.bup()}
 if(k==='rn'){wr({r:(rd().r||0)+1});return V.rep()}
 if(k==='tn'){wr({t:1});return V.trd()}
 if(k==='d1'||k==='skip1'){wr({d1:1});return V.pick()}
 if(k==='d2'){wr({d2:1});return V.pick()}
 if(k==='poi')return scr('poi');
 if(k==='repair')return scr('repair');
 if(k==='bt_top')return bp('top');if(k==='bt_rep')return bp('rep');
 if(k==='bt_c4')return bp('learn','bp-c4-1');if(k==='bt_c6')return bp('learn','bp-c6-1');
 if(k==='mov'){var m=ov.querySelector('.vt');if(!m)return;var d=document.createElement('div');d.className='vt on';d.innerHTML='<video src="'+ZK+'intro.mp4" poster="'+ZK+'intro.jpg" controls autoplay playsinline></video>';m.replaceWith(d);d.firstChild.addEventListener('ended',function(){if(d.isConnected)V.bup()});return}
 if(V[k])V[k]();
}
function draw(){
 if(!card)return;var t=track(),h,tx=nextText(t);
 h='<img src="'+OWL+'" alt=""><div'+(t?' style="grid-column:2/-1"':'')+'><small>'+(t?'おかえり！':'フクロウ館長')+'</small><b>'+tx+'</b></div>'+(t?'<div class="g2">'+Bt('cont','続きから進める','y')+Bt('again','相談する')+'</div>':Bt('talk','相談する','cb'));
 if(h!==sig){sig=h;card.innerHTML=h}
}
window.fbKancho=function(k){if(ov&&V[k]){if(k==='trd')wr({ch:'trd'});V[k]()}};
var tries=0;
function boot(){
 var mini=document.getElementById('introMini'),home=document.getElementById('scr-home');
 if(!home||!mini){if(++tries<80)setTimeout(boot,250);return}
 if(document.querySelector('.kc-card'))return;loadMe();
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 card=document.createElement('section');card.className='kc-card';card.setAttribute('aria-label','フクロウ館長に相談');mini.parentNode.insertBefore(card,mini);
 ov=document.createElement('div');ov.id='kc';document.body.appendChild(ov);
 function on(e){if(e.target===ov)return close();var b=e.target.closest('[data-k]');if(!b)return;if(b.tagName!=='A')e.preventDefault();act(b.getAttribute('data-k'))}
 card.addEventListener('click',on);ov.addEventListener('click',on);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('on'))close()});
 var ls=rd().ls||0,nw=Date.now();V.away=ls&&nw-ls>7*864e5;wr({ls:nw}); /* 1週間ぶりの人には、続きの前に1分の説明を出す */
 /* ログイン特典の画面が閉じたら、館長のカードを見える位置に出して光らせる（1回だけ） */
 var sm=document.getElementById('smSheet'),was=false;
 if(sm&&window.MutationObserver){var mo=new MutationObserver(function(){var o=sm.classList.contains('on');if(o){was=true;return}if(!was)return;mo.disconnect();
  setTimeout(function(){if(!home.classList.contains('on'))return;var q=card.getBoundingClientRect();if(q.top<60||q.bottom>innerHeight-90)card.scrollIntoView({block:'center',behavior:'smooth'});card.style.animation='none';void card.offsetWidth;card.style.animation=''},250)});mo.observe(sm,{attributes:true,attributeFilter:['class']});was=sm.classList.contains('on')}
 draw();setInterval(function(){if(!document.hidden&&home.classList.contains('on'))draw()},2500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
