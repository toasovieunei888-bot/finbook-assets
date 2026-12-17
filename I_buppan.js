/*! I_buppan.js  おかねの図書館：物販の画面（会員ホームの中に開く）
    置き場所: toasovieunei888-bot/finbook-assets 直下
    ・「物販」を押すと、別ページに飛ばずにこの画面が開く（いちばん上の「‹ ホーム」で戻る）
    ・青たぬき（物販の公式LINE）と連携コードで紐づける
*/
(function(){
"use strict";
var D={"chapters": [{"no": "1-1", "title": "物販とは何か？", "dur": "1:10", "dev": "both", "url": "https://vimeo.com/1182236319", "real": null, "desc": "安く仕入れて高く売るシンプルなビジネスの基本と、初心者でも利益が出せる理由。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "1-2", "title": "利益を確定させるために", "dur": "2:11", "dev": "both", "url": "https://vimeo.com/1182236343", "real": null, "desc": "売れる前にお金を使う必要なし。売れてから原価を払う→発送→利益確定までの流れ。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "2-1", "title": "まずは1,000円からでOK", "dur": "2:01", "dev": "both", "url": "https://vimeo.com/1182236384", "real": null, "desc": "1商品500〜1,000円の小さな利益を積み重ねる考え方と、最初の1個を売る大切さ。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "2-2", "title": "月30,000円はこう作る", "dur": "1:18", "dev": "both", "url": "https://vimeo.com/1182236416", "real": null, "desc": "月3万円は回数で決まる。1個500〜1,000円の利益を月30回。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "3-1", "title": "物販はこの5ステップ", "dur": "1:56", "dev": "both", "url": "https://vimeo.com/1182236439", "real": null, "desc": "商品を選ぶ→出品→売れる→手配→発送。あとは同じ作業のくり返しです。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "4-1", "title": "必須アプリとアカウント", "dur": "4:49", "dev": "both", "url": "https://vimeo.com/1186099840", "real": "https://vimeo.com/1187932689", "desc": "公式LINE・DADAサイト・在庫確認シート・フリマアプリの4つをそろえます。", "links": [{"label": "メルカリ（iPhone）", "url": "https://apps.apple.com/jp/app/id686449807"}, {"label": "メルカリ（Android）", "url": "https://play.google.com/store/apps/details?id=com.kouzoh.mercari"}], "assist": null, "calc": null, "sheet": null}, {"no": "4-2", "title": "売れるアカウントの作り方", "dur": "3:44", "dev": "both", "url": "https://vimeo.com/1187282100", "real": "https://vimeo.com/1187933602", "desc": "トップ画像・ニックネーム・自己紹介文の3つの設定。", "links": [{"label": "ChatGPT（iPhone）", "url": "https://apps.apple.com/jp/app/id6448311069"}, {"label": "ChatGPT（Android）", "url": "https://play.google.com/store/apps/details?id=com.openai.chatgpt"}], "assist": null, "calc": null, "sheet": null}, {"no": "4-3", "title": "作業を10倍速くする神ツール", "dur": "5:10", "dev": "pc", "url": "https://vimeo.com/1186100005", "real": "https://vimeo.com/1188319486", "desc": "パソコン用ツール「フリマアシスト」の導入・設定・使い方。", "links": null, "assist": true, "calc": null, "sheet": null}, {"no": "5-1", "title": "商品ページの見分け方", "dur": "3:47", "dev": "both", "url": "https://vimeo.com/1186100075", "real": null, "desc": "タイトル・管理番号・原価・説明文・画像の5つと、在庫の見方。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "5-2", "title": "利益の計算方法", "dur": "2:35", "dev": "both", "url": "https://vimeo.com/1186100115", "real": null, "desc": "利益＝販売価格−原価−手数料−送料。例を使って説明します。", "links": null, "assist": null, "calc": true, "sheet": null}, {"no": "5-3", "title": "商品リサーチのやり方", "dur": "8:40", "dev": "pc", "url": "https://vimeo.com/1186100155", "real": "https://vimeo.com/1188315083", "desc": "在庫確認シートのフィルタで、出品したい商品だけを抜き出す方法。", "links": null, "assist": null, "calc": null, "sheet": true}, {"no": "6-1", "title": "出品のおおまかな流れ", "dur": "2:03", "dev": "both", "url": "https://vimeo.com/1186100190", "real": null, "desc": "商品選び→出品ページ作成→情報入力→価格設定の4ステップ。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "6-2", "title": "パソコンで出品", "dur": "5:21", "dev": "pc", "url": "https://vimeo.com/1186100238", "real": "https://vimeo.com/1188303222", "desc": "フリマアシストで自動入力→価格設定→出品まで。", "links": null, "assist": true, "calc": null, "sheet": null}, {"no": "6-3", "title": "スマホで出品 完全ガイド", "dur": "5:52", "dev": "sp", "url": "https://vimeo.com/1186100307", "real": "https://vimeo.com/1188306798", "desc": "画像保存→タイトル・説明文コピー→カテゴリー・価格設定→出品まで。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "7-1", "title": "売れた後の流れ", "dur": "5:35", "dev": "both", "url": "https://vimeo.com/1186100468", "real": "https://vimeo.com/1188333243", "desc": "DADAで発注→公式LINEへ報告→発送通知の3ステップ。梱包・発送はDADA側で対応します。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "8-1", "title": "初心者が失敗するポイント", "dur": "3:00", "dev": "both", "url": "https://vimeo.com/1186100357", "real": null, "desc": "プロモーション機能をつける／出品した商品は消さず、公開停止にする。", "links": null, "assist": null, "calc": null, "sheet": null}, {"no": "8-2", "title": "最後に（必ず見てください）", "dur": "1:28", "dev": "both", "url": "https://vimeo.com/1187955407", "real": null, "desc": "アカウント凍結につながる大事な内容です。実践の前に必ず見てください。", "links": null, "assist": null, "calc": null, "sheet": null}], "intro": {"title": "第0章 まずはここから", "dur": "", "url": "https://vimeo.com/1182236247", "desc": "出品して売れたらLINEで連絡するだけ。仕入れや梱包を自分で行う必要はありません。"}, "summary": {"sp": "https://vimeo.com/1204035072", "pc": "https://vimeo.com/1204034868", "sp_thumb": "https://i.vimeocdn.com/video/2172277368-5b1f252aeccb6c1b6dc7f5b0bd9248f136cc18ac7b4b107310a9a7d5a1078c9b-d_640", "pc_thumb": "https://i.vimeocdn.com/video/2172277157-1d8c99d5f4f9d1c49f70578f18f1f0279db48478208bd28c44123c9edcb4f324-d_640", "sp_dur": "16:43", "pc_dur": "19:39"}, "assist": {"url": "https://chromewebstore.google.com/detail/jcbljdgnpcckiamdgmnfhijgkkaogmgg", "secret": "FAcVF29F9W", "mail": "FAmT3U2BPA"}, "fees": {"rate": 10, "gadget": 50, "other": 150}, "ships": [{"name": "ゆうパケットポストmini", "price": 160}, {"name": "ゆうパケットポスト", "price": 215}, {"name": "ゆうパケット", "price": 230}, {"name": "ゆうパケットプラス", "price": 455}, {"name": "ゆうパック 60サイズ", "price": 750}, {"name": "ゆうパック 80サイズ", "price": 870}, {"name": "ゆうパック 100サイズ", "price": 1070}], "tips": [{"text": "値下げは一気に下げるより、数日おきに少しずつ。「いいね」した人に通知が届きます", "video": ""}, {"text": "出品した商品は消さないで。出さないときは「公開停止」にしておきましょう", "video": "https://vimeo.com/1186100357"}, {"text": "送料は小さくて薄いものほど安く、その分だけ利益が増えます", "video": ""}, {"text": "最初は1個500〜1,000円の利益でOK。月30回くり返すと約3万円です", "video": "https://vimeo.com/1182236416"}], "season": {"1": ["1月は「福袋・初売り」で見る人が多い月", "防寒グッズ（手袋・ネックウォーマー）、新生活の準備品が動きます。お年玉で買い物する学生も多いので、1,000〜3,000円の小物が売れやすいです。"], "2": ["2月はバレンタインと春の準備", "バレンタインのプレゼント（アクセサリー・小物）と、卒業・入学前の準備品が動きます。冬物は早めに値下げして売り切りましょう。"], "3": ["3月は1年でトップクラスに売れる月", "卒業・引っ越し・新生活で、バッグ・財布・スマホ周り・収納グッズがよく売れます。出品数をいちばん増やしたい月です。"], "4": ["4月は新生活の買い足し", "通勤・通学グッズ、名刺入れ、スマホケースが動きます。春物の服・帽子もこの時期から伸びます。"], "5": ["5月はGWのお出かけ需要", "サングラス・帽子・アウトドア小物・日焼け対策グッズが動きます。GW中は見る人が多いので、連休前に出品しておきましょう。"], "6": ["6月は梅雨と夏の準備", "折りたたみ傘・防水グッズ・サンダル・夏物アクセサリーが動きます。ボーナス前は少し高めの商品も見られます。"], "7": ["7月は夏休みとボーナス", "ハンディファン・サングラス・水着まわり・旅行グッズが売れます。7月は単価が上がりやすい月です。"], "8": ["8月は夏物の売り切り", "お盆の帰省・旅行グッズが動きます。夏物は8月中に売り切るつもりで、毎日少しずつ値下げしましょう。"], "9": ["9月は秋物への切り替え", "秋物の服・バッグ、季節の変わり目の小物が動きます。夏物は思い切って値下げして、秋物を増やしましょう。"], "10": ["10月はハロウィンと秋冬物", "ハロウィングッズ、秋冬のアクセサリー・バッグが動きます。寒くなる前に冬物の出品を始めておくと強いです。"], "11": ["11月はブラックフライデーと冬支度", "防寒グッズ・冬物小物、クリスマスプレゼント用の商品が動き始めます。年末に向けて出品数を増やしましょう。"], "12": ["12月は1年でいちばん売れる月", "クリスマス・年末年始のプレゼント、防寒グッズ、大掃除・収納グッズが動きます。「12/24までに届く」と書くと選ばれやすくなります。"]}};
var API='https://zaiko-zero.pages.dev/fb';
var LINE_ID='@072kdewl', LINE_ADD='https://lin.ee/Tz5BfZw';
var SHEET_ALL='https://docs.google.com/spreadsheets/d/1L7tDjhDwKfcKLzs7OhHnTPOeuun9gAkyQXEyw2xYenM/edit';
var SHEET_GADGET='https://docs.google.com/spreadsheets/d/1V-4OvNurFtYXpG7V_3IU9Z0j-B7iumgQQW6iZ6BJ_FY/edit';
var DADA_SHOP='https://nsb88.shop-pro.jp/', DADA_SIGNUP='https://nsb88.shop-pro.jp/customer/signup/new';
var UPGRADE='https://finbook888moneyplan.webflow.io/upgradeplan';
var IMG='https://zaiko-zero.pages.dev/bp/';
var TANUKI='https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/6a1da965de04d84a9377b7db_03_%E9%9D%92%E3%82%BF%E3%83%8C%E3%82%AD.jpg';
var WEBHOOK_URL='https://hook.us2.make.com/mslt2unqq9yvwd45oqhcx60val94mp3x'; /* 物販の章ページと同じ（動画ポイント） */
var MAX_RATE=1.5;
var BPV='7';

/* ===== 保存 ===== */
var LS='bp-v1',S={};
try{S=JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(_){S={}}
S.st=S.st||{};S.ng=S.ng||[];S.w=S.w||{};S.dev=S.dev||'sp';
function sv(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(_){}}
var MEM={id:'',name:'',email:''},PLAN='gadget',LINK={code:'',linked:false};

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function yen(n){return '¥'+Math.round(n||0).toLocaleString('ja-JP')}
function vid(u){var m=String(u||'').match(/vimeo\.com\/(?:video\/)?(\d+)/);return m?m[1]:''}
function jstDay(o){var d=new Date(Date.now()+9*3600e3-(o||0)*864e5);return d.toISOString().slice(0,10)}
function sheet(){return PLAN==='full'?SHEET_ALL:SHEET_GADGET}
function oa(t){return 'https://line.me/R/oaMessage/'+encodeURIComponent(LINE_ID)+'/?'+encodeURIComponent(t)}

/* ===== 見た目 ===== */
var CSS=
'#bp{font-family:"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif;color:#4A3A28;max-width:520px;margin:0 auto;padding:0 0 120px}'+
'#bp *{box-sizing:border-box}#bp a{color:inherit;text-decoration:none}#bp button{font-family:inherit;cursor:pointer}'+
'#bp .bp-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:rgba(255,253,244,.96);border-bottom:2px solid #EFE4C9;backdrop-filter:blur(6px)}'+
'#bp .bp-back{background:#fff;border:2px solid #EFE4C9;border-radius:999px;padding:7px 14px 7px 10px;font-size:13px;font-weight:800;color:#5A4632}'+
'#bp .bp-ttl{font-weight:800;font-size:15px;color:#5A4632}'+
'#bp .bp-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:10px 12px 0;background:#EADFC4;border-radius:18px;padding:5px;box-shadow:inset 0 2px 0 rgba(120,100,60,.12)}'+
'#bp .bp-tabs button{border:0;background:none;border-radius:14px;padding:9px 2px 8px;font-size:12.5px;font-weight:800;color:#6B5A44;display:flex;flex-direction:column;align-items:center;gap:3px;position:relative}'+
'#bp .bp-tabs button b{font-size:21px;line-height:1}'+
'#bp .bp-tabs button.on{background:#fff;color:#2F6CA8;box-shadow:0 3px 0 rgba(47,108,168,.25)}'+
'#bp .bp-tabs button.on:after{content:"";position:absolute;left:28%;right:28%;bottom:3px;height:3px;border-radius:3px;background:#2F7DD6}'+
'#bp .bp-cap{margin:8px 14px 0;font-size:12.5px;font-weight:800;color:#8A7558;display:flex;align-items:center;gap:6px}'+
'#bp .bp-cap b{color:#2F6CA8}'+
'#bp .bp-pane{display:none;padding:8px 12px 0;flex-direction:column;gap:14px}#bp .bp-pane.on{display:flex}'+
'#bp .hero{background:linear-gradient(180deg,#7CC2F0 0%,#A9DDF6 62%,#9ED58A 63%,#7CC36A 100%);border:2.5px solid #fff;border-radius:22px;padding:16px 16px 18px;color:#fff;box-shadow:0 5px 0 rgba(60,90,110,.18);position:relative;overflow:hidden}'+
'#bp .hero .hi{font-size:13px;opacity:.95;font-weight:700}#bp .hero .nm{font-size:21px;font-weight:800;text-shadow:0 2px 0 rgba(40,90,140,.25)}'+
'#bp .chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#bp .chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:800;background:rgba(255,255,255,.92);color:#2F6CA8}'+
'#bp .chip.g{color:#3E8E3A}#bp .chip.o{color:#C2571F}'+
'#bp .card{background:#FFFDF4;border:2.5px solid #fff;border-radius:20px;padding:16px;box-shadow:0 5px 0 rgba(120,100,60,.13);display:flex;flex-direction:column;gap:12px}'+
'#bp .card h3{margin:0;font-size:16px;font-weight:800;color:#5A4632}#bp .card p{margin:0;font-size:13.5px;line-height:1.75;color:#6B5A44}'+
'#bp .say{background:#EEF7FD;border-radius:16px 16px 16px 5px;padding:13px 15px;font-size:14.5px;line-height:1.75;font-weight:700;color:#2C4A66}'+
'#bp .face{width:56px;height:56px;border-radius:50%;object-fit:cover;object-position:50% 25%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.12);background:#D9EAFB;flex-shrink:0}'+
'#bp .row{display:flex;align-items:center;gap:10px}'+
'#bp .dots{display:flex;gap:5px}#bp .dots i{flex:1;height:7px;border-radius:9px;background:#EDE3CB}#bp .dots i.ok{background:#6FC868}#bp .dots i.now{background:#7CC2F0}'+
'#bp .btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:52px;border:0;border-radius:16px;font-size:15px;font-weight:800;color:#fff;background:#2F7DD6;box-shadow:0 4px 0 #1F5CA6;padding:8px 14px;text-align:center}'+
'#bp .btn:active{transform:translateY(3px);box-shadow:0 1px 0 #1F5CA6}'+
'#bp .btn.g{background:#5DBB57;box-shadow:0 4px 0 #3E8E3A}#bp .btn.line{background:#06C755;box-shadow:0 4px 0 #04913D}#bp .btn.o{background:#F08A3C;box-shadow:0 4px 0 #C2571F}'+
'#bp .btn.w{background:#fff;color:#2F6CA8;border:2px solid #CFE3F5;box-shadow:none}'+
'#bp .lnk{font-size:13px;font-weight:800;color:#8A7558;text-align:center;background:none;border:0;padding:4px;text-decoration:underline}'+
'#bp .short{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center}'+
'#bp .short a,#bp .short button{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#5A4632;background:none;border:0;padding:2px}'+
'#bp .short i{width:54px;height:54px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:25px;border:2.5px solid #fff;box-shadow:0 3px 0 rgba(120,100,60,.15)}'+
'#bp .wk{display:flex;gap:6px}#bp .wk span{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10.5px;font-weight:800;color:#A08C6C}'+
'#bp .wk b{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#F3EBD6;color:#B9A27A;font-size:14px}'+
'#bp .wk b.ok{background:#6FC868;color:#fff}#bp .wk b.td{outline:2.5px solid #F08A3C;outline-offset:1px}'+
'#bp .scr{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px;scroll-snap-type:x mandatory}#bp .scr::-webkit-scrollbar{display:none}'+
'#bp .itm{flex:0 0 128px;scroll-snap-align:start;background:#fff;border-radius:14px;overflow:hidden;border:2px solid #F0E8D2}'+
'#bp .itm img{width:100%;height:110px;object-fit:cover;display:block;background:#F4EFE2}#bp .itm div{padding:7px 8px;font-size:11.5px;font-weight:700;line-height:1.4}'+
'#bp .itm .c{color:#C2571F;font-weight:800;font-size:12.5px}'+
'#bp .steps{display:flex;flex-direction:column;gap:6px}#bp .steps button{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #F0E8D2;border-radius:14px;padding:10px 12px;font-size:13.5px;font-weight:800;color:#5A4632;text-align:left}'+
'#bp .steps button em{font-style:normal;width:26px;height:26px;border-radius:50%;background:#F3EBD6;color:#A08C6C;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0}'+
'#bp .steps button.ok em{background:#6FC868;color:#fff}#bp .steps button.now{border-color:#7CC2F0}'+
'#bp .sum{position:relative;border-radius:20px;overflow:hidden;border:2.5px solid #fff;box-shadow:0 5px 0 rgba(60,90,110,.18);background:#22313B;aspect-ratio:16/9;display:block;width:100%;padding:0}'+
'#bp .sum img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92}#bp .sum .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}'+
'#bp .sum .pl span{width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.95);display:flex;align-items:center;justify-content:center;color:#2F7DD6;font-size:26px;padding-left:5px}'+
'#bp .sum .tag{position:absolute;left:10px;top:10px;background:#FFE07A;color:#5A3B00;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:800}'+
'#bp .sum .du{position:absolute;right:10px;bottom:10px;background:rgba(0,0,0,.7);color:#fff;border-radius:8px;padding:3px 8px;font-size:12px;font-weight:800}'+
'#bp .dev{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:6px}'+
'#bp .dev button{border:2.5px solid #EFE4C9;background:#fff;border-radius:16px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;font-family:inherit;color:#6B5A44;position:relative}'+
'#bp .dev button i{font-style:normal;font-size:30px;line-height:1}'+
'#bp .dev button b{font-size:14.5px;font-weight:800}'+
'#bp .dev button small{font-size:11px;font-weight:700;color:#9A876A;line-height:1.45}'+
'#bp .dev button.on{border-color:#2F7DD6;background:#EEF6FD;color:#2F6CA8;box-shadow:0 3px 0 rgba(47,108,168,.25)}'+
'#bp .dev button.on:before{content:"✓ 選択中";position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:#2F7DD6;color:#fff;border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:800;white-space:nowrap}'+
'#bp .seg{display:grid;grid-template-columns:1fr 1fr;background:#F3EBD6;border-radius:14px;padding:4px;gap:4px}#bp .seg button{border:0;border-radius:11px;padding:9px;font-size:13px;font-weight:800;background:none;color:#8A7558}#bp .seg button.on{background:#fff;color:#2F6CA8;box-shadow:0 2px 0 rgba(120,100,60,.15)}'+
'#bp .ch{display:flex;gap:11px;align-items:center;background:#fff;border:2px solid #F0E8D2;border-radius:16px;padding:9px;text-align:left;width:100%}'+
'#bp .ch img{width:104px;height:59px;border-radius:10px;object-fit:cover;flex-shrink:0;background:#F4EFE2}'+
'#bp .ch .t{font-size:13.5px;font-weight:800;line-height:1.45;color:#4A3A28}#bp .ch .m{font-size:11.5px;color:#9A876A;font-weight:700;margin-top:3px}'+
'#bp .ch.ok{border-color:#BFE6B8;background:#F6FFF3}#bp .ch .ck{margin-left:auto;font-size:18px;flex-shrink:0}'+
'#bp .sub{display:flex;gap:6px;flex-wrap:wrap;padding:0 2px}#bp .sub a,#bp .sub button{font-size:12px;font-weight:800;border-radius:999px;padding:6px 11px;background:#EEF7FD;color:#2F6CA8;border:0}'+
'#bp details{background:#fff;border:2px solid #F0E8D2;border-radius:16px;padding:12px 14px}#bp summary{font-weight:800;font-size:14px;cursor:pointer;color:#5A4632}'+
'#bp .kv{display:flex;flex-direction:column;gap:10px;margin-top:10px;font-size:13px;line-height:1.7}'+
'#bp .code{display:flex;align-items:center;gap:8px;background:#FFF9E2;border-radius:10px;padding:7px 10px;font-weight:800}#bp .code b{flex:1;font-family:ui-monospace,Menlo,monospace;letter-spacing:.04em}'+
'#bp .code button{border:0;background:#2F7DD6;color:#fff;border-radius:8px;padding:5px 10px;font-size:12px;font-weight:800}'+
'#bp label.f{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:800;color:#6B5A44}'+
'#bp input.i,#bp select.i{height:50px;border-radius:14px;border:2px solid #EFE4C9;background:#fff;padding:0 14px;font-size:17px;font-weight:800;font-family:inherit;color:#4A3A28;width:100%}'+
'#bp .pill{display:flex;gap:6px;flex-wrap:wrap}#bp .pill button{border:2px solid #EFE4C9;background:#fff;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:800;color:#6B5A44}#bp .pill button.on{background:#2F7DD6;border-color:#2F7DD6;color:#fff}'+
'#bp .big{font-size:34px;font-weight:800;color:#3E8E3A;text-align:center}#bp .big.neg{color:#C2413B}'+
'#bp .bar{display:flex;height:16px;border-radius:9px;overflow:hidden;background:#F3EBD6}#bp .bar i{display:block;height:100%}'+
'#bp .lg{display:grid;grid-template-columns:1fr auto;gap:5px 10px;font-size:13px;font-weight:700}#bp .lg span:nth-child(even){text-align:right;font-weight:800}'+
'#bp .num{counter-reset:n;display:flex;flex-direction:column;gap:10px}#bp .num li{list-style:none;display:flex;gap:10px;font-size:13.5px;line-height:1.7;font-weight:700}'+
'#bp .num li:before{counter-increment:n;content:counter(n);width:26px;height:26px;border-radius:50%;background:#2F7DD6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;margin-top:1px}'+
'#bp .shots{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'#bp .shot{position:relative;border:2.5px dashed #E3D5B4;border-radius:14px;background:#fff;min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;padding:8px;cursor:pointer;overflow:hidden}'+
'#bp .shot input{position:absolute;inset:0;opacity:0;cursor:pointer}'+
'#bp .shot i{font-style:normal;font-size:24px}#bp .shot b{font-size:12.5px;font-weight:800}#bp .shot small{font-size:10.5px;color:#9A876A;font-weight:700}'+
'#bp .shot:nth-child(3){grid-column:1/-1;min-height:92px}#bp .shot small{line-height:1.5}'+
'#bp .two{background:#FFF6DC;border-radius:12px;padding:9px 12px;font-size:13px;line-height:1.7;font-weight:700;color:#5A4632}#bp .two b{color:#C2571F}'+
'#bp .snd{border:2px solid #E6EEF6;border-radius:16px;background:#fff;padding:12px;display:flex;flex-direction:column;gap:10px}#bp .sh{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:800;color:#4A3A28}#bp .sh em{font-style:normal;background:#2F7DD6;color:#fff;border-radius:99px;padding:2px 11px;font-size:12.5px}'+
'#bp .sh .dn{display:none;margin-left:auto;font-size:12.5px;color:#2E7D32}#bp .snd.ok .dn{display:block}#bp .snd.ok{border-color:#6FC868}#bp .sh .ct{margin-left:auto;font-size:12.5px;color:#9A876A}'+
'#bp .rw{display:grid;grid-template-columns:1fr auto;gap:8px}#bp .rw .btn.w{width:auto;padding:8px 16px;white-space:nowrap}'+
'#bp .shot.ok{border-style:solid;border-color:#6FC868;background:#F6FFF3}#bp .shot img{width:100%;height:84px;object-fit:cover;border-radius:9px;display:block}'+
'#bp .stepT{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:#5A4632}#bp .stepT em{font-style:normal;width:24px;height:24px;border-radius:50%;background:#2F7DD6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12.5px;flex-shrink:0}'+
'#bp textarea.msg{width:100%;min-height:116px;border-radius:14px;border:2px solid #EFE4C9;background:#fff;padding:12px;font-size:14px;line-height:1.7;font-family:inherit;color:#4A3A28;resize:none}'+
'#bp .note{font-size:12px;color:#9A876A;line-height:1.7;font-weight:700}'+
'#bp .ok-b{background:#E3F5DD;color:#3E8E3A;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:800;line-height:1.6}'+
'#bp-pl{position:fixed;inset:0;z-index:9999;background:rgba(20,30,40,.82);display:none;align-items:center;justify-content:center;padding:14px;flex-direction:column;gap:10px}'+
'#bp-pl.on{display:flex}#bp-pl .fr{width:min(96vw,760px);aspect-ratio:16/9;background:#000;border-radius:14px;overflow:hidden;border:2.5px solid #fff}#bp-pl iframe{width:100%;height:100%;border:0;display:block}'+
'#bp-pl.v .fr{width:auto;height:min(76vh,640px);aspect-ratio:9/16}#bp-pl.v video{width:100%;height:100%;display:block}'+
'#bp .iv{display:grid;grid-template-columns:74px 1fr;gap:12px;align-items:center;width:100%;text-align:left;background:linear-gradient(#FFFDF4,#FFF4D6);border:2.5px solid #F7C948;border-radius:18px;box-shadow:0 4px 0 #DCA31F;padding:9px 12px;font-family:inherit;color:#5A4632}#bp .iv span.p{position:relative;display:block;border-radius:10px;overflow:hidden;height:84px;background:#081b40}#bp .iv img{width:100%;height:100%;object-fit:cover;display:block}#bp .iv i{position:absolute;inset:0;margin:auto;width:34px;height:34px;border-radius:50%;background:#F7C948;border:2.5px solid #fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;padding-left:2px;color:#5A4632}#bp .iv b{display:block;font-size:15.5px;font-weight:800;line-height:1.5}#bp .iv small{display:block;font-size:12.5px;font-weight:700;color:#9A6A1E}#bp .iv em{display:inline-block;font-style:normal;background:#2F7DD6;color:#fff;border-radius:99px;padding:4px 14px;font-size:13px;font-weight:800;margin-top:5px}'+
'#bp-in{position:fixed;inset:0;z-index:9998;background:rgba(59,47,32,.6);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"M PLUS Rounded 1c",sans-serif;color:#5A4632}#bp-in .b{position:relative;background:#FFFEF9;border:2px solid #F7C948;border-radius:24px;box-shadow:0 6px 0 #DCA31F;width:100%;max-width:380px;max-height:100%;overflow:auto;padding:22px 18px 18px;text-align:center;box-sizing:border-box}#bp-in h2{font-size:22px;font-weight:800;line-height:1.45;margin:0}#bp-in p{font-size:14.5px;font-weight:700;color:#7A6A52;margin:6px 0 0;line-height:1.6}#bp-in .t{position:relative;display:block;width:min(48%,23vh);margin:12px auto 0;border:0;padding:0;border-radius:14px;overflow:hidden;background:#081b40}#bp-in .t img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover}#bp-in .t i{position:absolute;left:0;right:0;bottom:11%;margin:auto;width:46px;height:46px;border-radius:50%;background:#F7C948;border:3px solid #fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;color:#5A4632;box-sizing:border-box}#bp-in .y,#bp-in .n{display:block;width:100%;border:0;border-radius:99px;font-family:inherit;font-weight:800;min-height:50px;font-size:16px;margin-top:12px}#bp-in .y{background:#2F7DD6;color:#fff;box-shadow:0 4px 0 #1F5CA6}#bp-in .n{background:#fff;border:2px solid #EFE4C9;color:#5A4632;font-size:15px;min-height:46px}'+
'#bp-pl .x{background:#fff;border:0;border-radius:999px;padding:10px 22px;font-size:14px;font-weight:800;color:#5A4632;font-family:"M PLUS Rounded 1c",sans-serif}'+
'#bp-pl .ms{color:#fff;font-size:13px;font-weight:700;text-align:center;line-height:1.6;min-height:20px;font-family:"M PLUS Rounded 1c",sans-serif}'+
'#bp-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#4A3A28;color:#fff;border-radius:999px;padding:10px 18px;font-size:13px;font-weight:800;z-index:10000;font-family:"M PLUS Rounded 1c",sans-serif}';

/* ===== 手順（はじめかたナビ） ===== */
var CH={};D.chapters.forEach(function(c){CH[c.no]=c});
var STEPS=[
 {id:'s1',t:'物販のしくみを知る',say:'はじめまして、物販担当の青たぬきです！まずは総集編で全体の流れを見てみましょう。見ないで進めても大丈夫です。',btn:'▶ 総集編を見る',act:'sum',ok:'見た／とばす'},
 {id:'s2',t:'青たぬきLINEとつなぐ',say:'次は物販の公式LINE「青たぬき」とつなぎます。下のボタンを押すと、連携コードが入った状態でLINEが開くので、そのまま「送信」を押してください。商品リストがすぐ届きます。',btn:'LINEでつなぐ',act:'link',server:1},
 {id:'s3',t:'DADAに会員登録',say:'LINEありがとうございます！次はDADAサイトに会員登録しましょう。商品を見たり、売れたときに注文するサイトです。',btn:'DADAの登録ページを開く',act:'dada',ok:'登録できた'},
 {id:'s4',t:'メルカリの準備',say:'メルカリの準備をしましょう。第4章の動画を見ながらやれば、5分ほどで終わります。',btn:'▶ 第4章を見ながら準備する',act:'c4',ok:'準備できた'},
 {id:'s5',t:'3つ出品してみる',say:'いよいよ出品です！まずは3つ出してみましょう。やり方は第6章の動画で1つずつ説明しています。',btn:'▶ 出品のやり方を見る',act:'c6',ok:'3つ出品できた'},
 {id:'s6',t:'売れたら青たぬきに報告',say:'出品おつかれさまでした！売れたら「売れたら」タブから、青たぬきLINEに報告を送ってください。分からないことも、LINEでいつでも聞いてくださいね。',btn:'売れたときの送り方を見る',act:'rep',ok:'わかった'}
];
function stepDone(s){return s.server?LINK.linked:!!S.st[s.id]}
function curStep(){for(var i=0;i<STEPS.length;i++)if(!stepDone(STEPS[i]))return i;return STEPS.length}
var VIEW=null; /* 手順を見返しているとき */

function guideHTML(){
  var c=curStep(),i=VIEW==null?c:VIEW,all=c>=STEPS.length&&VIEW==null;
  var dots='<div class="dots">'+STEPS.map(function(s,k){return '<i class="'+(stepDone(s)?'ok':k===i?'now':'')+'"></i>'}).join('')+'</div>';
  var head='<div class="row" style="align-items:flex-end"><img class="face" src="'+TANUKI+'" alt=""><div style="flex:1"><div style="font-size:12px;font-weight:800;color:#2F7DD6">はじめかたナビ</div><div style="font-size:16px;font-weight:800">'+(all?'ぜんぶできました 🎉':'ステップ '+(i+1)+' / '+STEPS.length+'　'+esc(STEPS[i].t))+'</div></div></div>';
  if(all)return head+dots+'<div class="say">すごい！最初の準備はぜんぶ終わりです。毎日1品ずつ出品を増やして、売れたら青たぬきに報告してください。</div><button class="lnk" data-a="steps">ぜんぶの手順を見る</button>';
  var s=STEPS[i],btns='';
  if(s.act==='link'){
    if(LINK.linked)btns='<div class="ok-b">✓ 青たぬきLINEとつながっています</div>';
    else btns='<a class="btn line" data-a="link" href="'+(LINK.code?oa('連携コード：'+LINK.code):LINE_ADD)+'" target="_blank" rel="noopener">💬 青たぬきLINEでつなぐ</a>'+
      '<div class="note">友だち追加がまだの人は、LINEの画面の上に出る「追加」も押してください。'+(LINK.code?'<br>連携コード：<b>'+esc(LINK.code)+'</b>':'')+'</div>'+
      '<button class="btn w" data-a="recheck">送ったので確認する</button>';
  }else{
    btns='<button class="btn" data-a="do" data-s="'+s.act+'">'+esc(s.btn)+'</button>'+(s.ok?'<button class="btn w" data-a="ok" data-id="'+s.id+'">✓ '+esc(s.ok)+'</button>':'');
  }
  return head+dots+'<div class="say">'+esc(s.say)+'</div><div style="display:flex;flex-direction:column;gap:8px">'+btns+'</div>'+
   (VIEW!=null&&VIEW!==c?'<button class="lnk" data-a="cur">いまのステップに戻る</button>':'<button class="lnk" data-a="steps">ぜんぶの手順を見る</button>');
}
function stepsHTML(){var c=curStep();return '<div class="steps">'+STEPS.map(function(s,k){return '<button data-a="view" data-i="'+k+'" class="'+(stepDone(s)?'ok':k===c?'now':'')+'"><em>'+(stepDone(s)?'✓':k+1)+'</em>'+esc(s.t)+'</button>'}).join('')+'</div>'}

/* ===== トップ ===== */
var SHOW_STEPS=false;
function topHTML(){
  var h=new Date(Date.now()+9*3600e3).getUTCHours(),hi=h<5?'こんばんは':h<11?'おはようございます':h<18?'こんにちは':'こんばんは';
  var mon=new Date(Date.now()+9*3600e3).getUTCMonth()+1,se=D.season[mon]||D.season[String(mon)]||['',''];
  var today=jstDay(0),did=S.ng.indexOf(today)>=0,streak=0;for(var k=0;k<400;k++){if(S.ng.indexOf(jstDay(k))>=0)streak++;else if(k>0)break;else continue}
  var wd=['日','月','火','水','木','金','土'],wk='';
  for(var j=6;j>=0;j--){var dd=jstDay(j),dt=new Date(Date.now()+9*3600e3-j*864e5);wk+='<span><b class="'+(S.ng.indexOf(dd)>=0?'ok':'')+(j===0?' td':'')+'">'+(S.ng.indexOf(dd)>=0?'✓':'')+'</b>'+wd[dt.getUTCDay()]+'</span>'}
  var tip=D.tips[(new Date().getDate())%D.tips.length];
  return ''+
  '<div class="hero"><div class="hi">'+hi+'</div><div class="nm">'+esc(MEM.name||'あなた')+'さん</div>'+
   '<div class="chips"><span class="chip">'+(PLAN==='full'?'📦 全商品OK':'📱 ガジェット系の商品')+'</span>'+(LINK.linked?'<span class="chip g">✓ 青たぬきLINE連携ずみ</span>':'<span class="chip o">LINE未連携</span>')+'</div></div>'+
  '<button class="iv" data-a="intro"><span class="p"><img src="'+ZK+'intro.jpg" alt=""><i>▶</i></span><span><small>はじめての人・久しぶりの人へ</small><b>1分で分かる、物販のしくみ</b><em>説明を見る（1分）</em></span></button>'+
  '<div class="card" id="bp-guide">'+(SHOW_STEPS?stepsHTML()+'<button class="lnk" data-a="steps">とじる</button>':guideHTML())+'</div>'+
  '<div class="card"><div class="short">'+
   '<a href="'+sheet()+'" target="_blank" rel="noopener"><i style="background:#E3F1FB">📋</i>商品リスト</a>'+
   '<a href="'+DADA_SHOP+'" target="_blank" rel="noopener"><i style="background:#FFF1CC">🔍</i>DADA</a>'+
   '<button data-a="tab" data-t="calc"><i style="background:#E3F5DD">🧮</i>利益計算</button>'+
   '<a href="'+LINE_ADD+'" target="_blank" rel="noopener"><i style="background:#06C755;color:#fff">💬</i>LINEで質問</a></div>'+
   (PLAN==='full'?'':'<a class="note" href="'+UPGRADE+'" style="text-align:center;text-decoration:underline">全商品を扱うならコンプリート（¥2,999）へ</a>')+'</div>'+
  '<div class="card"><div class="row"><i style="font-style:normal;font-size:26px">🏷️</i><div style="flex:1"><h3>今日は値下げしましたか？</h3><div class="note">毎日少しずつ下げると、「いいね」した人に通知が届いて売れやすくなります</div></div></div>'+
   '<div class="wk">'+wk+'</div>'+
   (did?'<div class="ok-b">✓ 今日の値下げ完了！'+(streak>1?' '+streak+'日つづいています🔥':'')+'</div>':'<button class="btn o" data-a="ng">🏷️ 値下げした！</button>')+'</div>'+
  '<div class="card"><div class="row" style="justify-content:space-between"><h3>🆕 DADAの新着</h3><a class="note" href="'+DADA_SHOP+'?mode=srh&sort=n" target="_blank" rel="noopener" style="text-decoration:underline">もっと見る</a></div><div class="scr" id="bp-new"><div class="note">読み込み中…</div></div><div class="note">新着は出品している人がまだ少ないので、売れやすいです</div></div>'+
  '<div class="card"><h3>🍂 '+esc(se[0])+'</h3><p>'+esc(se[1])+'</p></div>'+
  '<div class="card"><h3>💡 今日のコツ</h3><p>'+esc(tip.text)+'</p>'+(tip.video?'<button class="btn w" data-a="play" data-u="'+esc(tip.video)+'">▶ 動画でくわしく</button>':'')+'</div>';
}

/* ===== 動画 ===== */
function learnHTML(){
  var sp=S.dev!=='pc',list=D.chapters.filter(function(c){return c.dev==='both'||c.dev===(sp?'sp':'pc')});
  var seen=list.filter(function(c){return S.w[vid(c.url)]}).length;
  var cards=[{no:'0-0',title:D.intro.title,dur:'3:50',url:D.intro.url,desc:D.intro.desc}].concat(list).map(function(c){
    var v=vid(c.url),ok=!!S.w[v],img=IMG+'b'+c.no+'.jpg';
    var sub=[];
    if(c.real)sub.push('<button data-a="play" data-u="'+esc(c.real)+'">🎬 実際の画面</button>');
    (c.links||[]).forEach(function(l){sub.push('<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'</a>')});
    if(c.calc)sub.push('<button data-a="tab" data-t="calc">🧮 利益計算</button>');
    if(c.sheet)sub.push('<a href="'+sheet()+'" target="_blank" rel="noopener">📋 商品リスト</a>');
    if(c.assist)sub.push('<button data-a="assist">🔑 フリマアシストのコード</button>');
    return '<div id="bp-c'+c.no+'" style="display:flex;flex-direction:column;gap:6px"><button class="ch'+(ok?' ok':'')+'" data-a="play" data-u="'+esc(c.url)+'"><img src="'+img+'" alt="" loading="lazy"><div><div class="t">'+(c.no==='0-0'?'第0章　':'第'+c.no.replace('-','章')+'　')+esc(c.no==='0-0'?'まずはここから':c.title)+'</div><div class="m">'+(c.dur?'⏱ '+esc(c.dur)+'　':'')+esc(c.desc||'')+'</div></div><span class="ck">'+(ok?'✅':'▶')+'</span></button>'+(sub.length?'<div class="sub">'+sub.join('')+'</div>':'')+'</div>';
  }).join('');
  return ''+
  '<div class="card"><div class="row"><img class="face" src="'+TANUKI+'" alt=""><div class="say" style="flex:1">迷ったら、まずは総集編から。気になる章だけ見るのも大丈夫です。</div></div>'+
   '<div style="font-size:13.5px;font-weight:800;color:#5A4632;margin-top:2px">どっちで出品しますか？（あとから変えられます）</div>'+
   '<div class="dev"><button data-a="dev" data-d="sp" class="'+(sp?'on':'')+'"><i>📱</i><b>スマホだけ</b><small>メルカリのアプリで<br>1つずつ出品する</small></button><button data-a="dev" data-d="pc" class="'+(sp?'':'on')+'"><i>💻</i><b>パソコンも使う</b><small>フリマアシストで<br>まとめて速く出品する</small></button></div></div>'+
  '<button class="sum" data-a="play" data-u="'+esc(sp?D.summary.sp:D.summary.pc)+'"><img src="'+esc(sp?D.summary.sp_thumb:D.summary.pc_thumb)+'" alt=""><span class="tag">迷ったらまずここから（'+(sp?'📱スマホ版':'💻パソコン版')+'）</span><span class="pl"><span>▶</span></span><span class="du">'+esc(sp?D.summary.sp_dur:D.summary.pc_dur)+'</span></button>'+
  '<details id="bp-gaiyo"><summary>概要（公式LINE・DADA・フリマアシスト・手数料）</summary><div class="kv">'+
   '<div><b>▼発送連絡・ご質問は青たぬきLINEで</b><br><a href="'+LINE_ADD+'" target="_blank" rel="noopener" style="color:#2F6CA8;font-weight:800;text-decoration:underline">青たぬきLINEを開く</a></div>'+
   '<div><b>▼DADAサイト（商品サイト）</b><br><a href="'+DADA_SIGNUP+'" target="_blank" rel="noopener" style="color:#2F6CA8;font-weight:800;word-break:break-all;text-decoration:underline">'+DADA_SIGNUP+'</a></div>'+
   '<div><b>▼フリマアシスト（パソコン用のChrome拡張）</b><br><a href="'+esc(D.assist.url)+'" target="_blank" rel="noopener" style="color:#2F6CA8;font-weight:800;text-decoration:underline">Chromeウェブストアで開く</a>'+
    '<div class="code" style="margin-top:6px">シークレットコード<b>'+esc(D.assist.secret)+'</b><button data-a="copy" data-v="'+esc(D.assist.secret)+'">コピー</button></div>'+
    '<div class="code" style="margin-top:6px">メルマガコード<b>'+esc(D.assist.mail)+'</b><button data-a="copy" data-v="'+esc(D.assist.mail)+'">コピー</button></div></div>'+
   '<div><b>▼手数料</b><br>メルカリの販売手数料 '+D.fees.rate+'%＋送料＋配送手続き手数料（ガジェット系 '+D.fees.gadget+'円／その他 '+D.fees.other+'円）</div></div></details>'+
  '<div class="row" style="justify-content:space-between;padding:0 2px"><h3 style="margin:0;font-size:16px;font-weight:800">'+(sp?'📱 スマホの人向け':'💻 パソコンの人向け')+'　章ごとの動画</h3><span class="note">見た '+seen+' / '+list.length+'本</span></div>'+
  cards;
}

/* ===== 利益計算 ===== */
var CL={price:1500,cost:300,kind:'gadget',ship:0};
function calcHTML(){
  return '<div class="card"><h3>🧮 利益計算</h3><p>売れた金額から、メルカリの手数料・送料・原価・配送手続き手数料を引いたのが利益です。</p>'+
   '<label class="f">売る金額（円）<input class="i" inputmode="numeric" data-c="price" value="'+CL.price+'"></label>'+
   '<div class="pill">'+[1000,1500,2000,3000,5000].map(function(v){return '<button data-a="cp" data-v="'+v+'">'+v.toLocaleString()+'円</button>'}).join('')+'</div>'+
   '<label class="f">原価（DADAの値段）<input class="i" inputmode="numeric" data-c="cost" value="'+CL.cost+'"></label>'+
   '<div class="f" style="font-size:13px;font-weight:800;color:#6B5A44">商品の種類</div><div class="pill"><button data-a="ck" data-v="gadget" class="'+(CL.kind==='gadget'?'on':'')+'">ガジェット系（+'+D.fees.gadget+'円）</button><button data-a="ck" data-v="other" class="'+(CL.kind!=='gadget'?'on':'')+'">その他（+'+D.fees.other+'円）</button></div>'+
   '<label class="f">発送方法<select class="i" data-c="ship">'+D.ships.map(function(s,k){return '<option value="'+k+'" '+(k===CL.ship?'selected':'')+'>'+esc(s.name)+'（'+s.price+'円）</option>'}).join('')+'</select></label>'+
   '</div><div class="card" id="bp-res"></div>';
}
function calcRes(){
  var el=document.getElementById('bp-res');if(!el)return;
  var p=+CL.price||0,c=+CL.cost||0,fee=Math.floor(p*D.fees.rate/100),sh=D.ships[CL.ship].price,ex=CL.kind==='gadget'?D.fees.gadget:D.fees.other,pr=p-fee-sh-c-ex;
  var seg=function(v,col){return p>0?'<i style="width:'+Math.max(0,v/p*100)+'%;background:'+col+'"></i>':''};
  el.innerHTML='<div style="text-align:center;font-size:13px;font-weight:800;color:#8A7558">1個売れたときの利益</div><div class="big'+(pr<0?' neg':'')+'">'+yen(pr)+'</div>'+
   '<div class="bar">'+seg(Math.max(pr,0),'#6FC868')+seg(c,'#7CC2F0')+seg(sh,'#FFC94D')+seg(fee,'#F5A97F')+seg(ex,'#C9B79A')+'</div>'+
   '<div class="lg"><span>🟢 利益</span><span>'+yen(pr)+'</span><span>🔵 原価</span><span>'+yen(c)+'</span><span>🟡 送料</span><span>'+yen(sh)+'</span><span>🟠 メルカリ手数料（'+D.fees.rate+'%）</span><span>'+yen(fee)+'</span><span>🟤 配送手続き手数料</span><span>'+yen(ex)+'</span></div>'+
   (pr>0?'<div class="ok-b">月に30個売れると、約'+yen(pr*30)+'になります</div>':'<div class="note">利益がマイナスです。売る金額を上げるか、送料の安い発送方法にしましょう。</div>');
}

/* ===== 売れたら ===== */
var RP={order:'',code:'',ship:'ゆうパケットポスト'};
function repText(){return '売れました！\n受注番号：'+(RP.order||'')+'\n管理番号：'+(RP.code||'')+'\n発送方法：'+RP.ship}
var SHOTS={},SENT=0;
function shotN(){return ['mercari','cost','order'].filter(function(k){return SHOTS[k]}).length}
function repHTML(){
  var ships=['ゆうパケットポストmini','ゆうパケットポスト','ゆうパケットプラス','ゆうパック'];
  var slot=function(k,ic,t,sub){return '<label class="shot'+(SHOTS[k]?' ok':'')+'" data-k="'+k+'"><input type="file" accept="image/*" data-shot="'+k+'">'+(SHOTS[k]?'<img src="'+SHOTS[k].url+'" alt=""><b>✓ '+t+'</b><small>タップで変更</small>':'<i>'+ic+'</i><b>'+t+'</b><small>'+sub+'</small>')+'</label>'};
  return '<div class="card"><h3>📦 売れたら、青たぬきLINEに報告</h3>'+
   '<ol class="num" style="margin:0;padding:0"><li>DADAサイトで、売れた商品を注文する（受注番号が出ます）</li><li>下で番号を入れて、写真を3枚選ぶ</li><li>青たぬきLINEに、文と写真を2回に分けて送る</li><li>原価＋手数料の請求（PayPay）が届くので、支払ったら「支払い完了」と送る</li></ol></div>'+
   '<div class="card"><div class="stepT"><em>1</em>番号と発送方法</div>'+
   '<label class="f">受注番号（DADAで注文したときの番号）<input class="i" inputmode="numeric" data-r="order" value="'+esc(RP.order)+'" placeholder="例）12345678"></label>'+
   '<label class="f">管理番号（商品名の最後にある番号）<input class="i" data-r="code" value="'+esc(RP.code)+'" placeholder="例）NB966"></label>'+
   '<div class="f" style="font-size:13px;font-weight:800;color:#6B5A44">発送方法</div><div class="pill">'+ships.map(function(x){return '<button data-a="rs" data-v="'+x+'" class="'+(RP.ship===x?'on':'')+'">'+x+'</button>'}).join('')+'</div></div>'+
   '<div class="card"><div class="stepT"><em>2</em>写真を選ぶ</div><div class="note">スクショを撮っておいて、ここで選んでください</div>'+
   '<div class="shots">'+slot('mercari','📱','メルカリの売れた画面','「売れました」が出ている画面')+slot('cost','💰','DADAの原価の写真','商品名と原価（値段）が映っている画面')+slot('order','🧾','DADAの注文完了画面','受注番号が出ている画面')+'</div></div>'+
   '<div class="card"><div class="stepT"><em>3</em>青たぬきLINEに送る</div>'+
   '<div class="two">文と写真は、LINEでは一緒に送れません。<b>2回に分けて</b>送ってください。</div>'+
   '<div class="snd'+(SENT?' ok':'')+'" id="bp-snd1"><div class="sh"><em>1回目</em>文を送る<span class="dn">✓ 開きました</span></div>'+
   '<textarea class="msg" id="bp-msg" readonly>'+esc(repText())+'</textarea>'+
   '<div class="rw"><a class="btn line" id="bp-send" data-a="sendtxt" href="'+oa(repText())+'" target="_blank" rel="noopener">文をLINEで送る</a><button class="btn w" data-a="copy" data-msg="1">📋 コピー</button></div>'+
   '<div class="note">LINEが開いたら、送信を押すだけです。文が入っていないときは、「コピー」を押してLINEに貼り付けてください。</div></div>'+
   '<div class="snd"><div class="sh"><em>2回目</em>写真を送る<span class="ct">'+shotN()+'／3枚</span></div>'+
   '<button class="btn g" data-a="shareimg">📷 写真をLINEで送る</button>'+
   '<div class="note">「LINE」→「青たぬき（物販）」の順に選んで送ってください。出ないときは、LINEのトークの＋ボタンから写真を送ってください。</div></div>'+
   '<div class="note">ゆうパックのときは、QRコードはこちらで用意して青たぬきLINEに送ります。ポスト・miniなどは、届いたQRを各フリマアプリで読み取って発送通知までお願いします。</div></div>';
}
function setShot(k,file){
  if(!file)return;var rd=new FileReader();
  rd.onload=function(){var im=new Image();im.onload=function(){var mx=1600,w=im.width,h=im.height,sc=Math.min(1,mx/Math.max(w,h));var cv=document.createElement('canvas');cv.width=Math.round(w*sc);cv.height=Math.round(h*sc);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    cv.toBlob(function(bl){SHOTS[k]={url:URL.createObjectURL(bl),file:new File([bl],({mercari:'mercari',cost:'dada-genka',order:'dada-chumon'})[k]+'.jpg',{type:'image/jpeg'})};var p=document.getElementById('bp-rep');var y=window.scrollY;p.innerHTML=repHTML();window.scrollTo(0,y)},'image/jpeg',0.85)};im.src=rd.result};
  rd.readAsDataURL(file);
}
function shareImgs(){
  var fs=['mercari','cost','order'].filter(function(k){return SHOTS[k]}).map(function(k){return SHOTS[k].file});
  if(!SHOTS.cost){toast(fs.length?'DADAの原価の写真も選んでください':'先に写真を選んでください');var sh=document.querySelector('#bp .shots');if(sh)sh.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(navigator.canShare&&navigator.canShare({files:fs})){navigator.share({files:fs}).catch(function(){})}
  else{toast('この端末では写真をまとめて送れません。LINEのトークで＋から送ってください');window.open(LINE_ADD,'_blank','noopener')}
}

/* ===== 画面 ===== */
var TAB='top';
function render(){
  var r=document.getElementById('bp');if(!r)return;
  ['top','learn','calc','rep'].forEach(function(t){var p=document.getElementById('bp-'+t);if(p)p.classList.toggle('on',t===TAB)});
  r.querySelectorAll('.bp-tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t===TAB)});
  var CAP={top:['物販トップ','やることの順番と、今日のチェック'],learn:['動画','総集編と、章ごとのやり方の動画'],calc:['利益計算','1個売れたらいくら残るか'],rep:['売れたら','青たぬきLINEへの報告（文と写真）']};
  var cp=document.getElementById('bp-cap');if(cp)cp.innerHTML='👇 いま見ているのは <b>'+CAP[TAB][0]+'</b>：'+CAP[TAB][1];
  var p=document.getElementById('bp-'+TAB);
  if(TAB==='top'){p.innerHTML=topHTML();loadNew()}
  else if(TAB==='learn')p.innerHTML=learnHTML();
  else if(TAB==='calc'){if(!p.innerHTML)p.innerHTML=calcHTML();calcRes()}
  else if(TAB==='rep'){if(!p.innerHTML)p.innerHTML=repHTML()}
}
function rerenderGuide(){var g=document.getElementById('bp-guide');if(g&&TAB==='top')render()}
var NEW=null;
function loadNew(){
  var el=document.getElementById('bp-new');if(!el)return;
  if(NEW){drawNew(el);return}
  fetch(API+'/dada-new').then(function(r){return r.json()}).then(function(j){NEW=(j&&j.items)||[];var e2=document.getElementById('bp-new');if(e2)drawNew(e2)}).catch(function(){el.innerHTML='<div class="note">いまは読み込めませんでした</div>'});
}
function drawNew(el){
  if(!NEW.length){el.innerHTML='<div class="note">いまは新着がありません</div>';return}
  el.innerHTML=NEW.map(function(x){return '<a class="itm" href="'+DADA_SHOP+'?pid='+esc(x.pid)+'" target="_blank" rel="noopener"><img src="'+esc(x.img)+'" alt="" loading="lazy"><div>'+esc(x.name)+'<br><span class="c">原価 '+yen(x.cost)+'</span>'+(x.code?' <span style="color:#9A876A">'+esc(x.code)+'</span>':'')+'</div></a>'}).join('');
}

/* ===== 動画プレイヤー（物販の章ページと同じポイント判定） ===== */
var player=null,seq=0;
function loadVimeo(cb){if(window.Vimeo&&window.Vimeo.Player)return cb();var s=document.querySelector('script[src*="player.vimeo.com/api/player.js"]');if(!s){s=document.createElement('script');s.src='https://player.vimeo.com/api/player.js';document.head.appendChild(s)}var t=0;(function w(){if(window.Vimeo&&window.Vimeo.Player)return cb();if(++t<80)setTimeout(w,100)})()}
function play(u){
  var v=vid(u);if(!v)return;
  var pl=document.getElementById('bp-pl');
  pl.querySelector('.fr').innerHTML='<iframe src="https://player.vimeo.com/video/'+v+'?autoplay=1&playsinline=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
  pl.querySelector('.ms').textContent='';pl.classList.add('on');
  var my=++seq;S.w[v]=S.w[v]||1;sv();
  var cp={a:0,b:0,c:0},bad=false,done=false;
  loadVimeo(function(){
    if(my!==seq)return;
    try{player=new window.Vimeo.Player(pl.querySelector('iframe'))}catch(_){return}
    player.on('playbackratechange',function(d){if(d.playbackRate>MAX_RATE)bad=true});
    player.on('seeked',function(d){var p=d.percent*100;if((p>=25&&!cp.a)||(p>=50&&!cp.b)||(p>=75&&!cp.c))bad=true});
    player.on('timeupdate',function(d){if(done||bad)return;var p=d.percent*100;if(!cp.a&&p>=25&&p<30)cp.a=1;if(!cp.b&&p>=50&&p<55&&cp.a)cp.b=1;if(!cp.c&&p>=75&&p<80&&cp.b)cp.c=1});
    player.on('ended',function(){
      if(my!==seq||done)return;done=true;S.w[v]=2;sv();
      var ms=pl.querySelector('.ms');
      if(bad||!cp.a||!cp.b||!cp.c){ms.textContent='見終わりました。途中を飛ばしたので、ポイントは付きません';return}
      if(!MEM.id){ms.textContent='見終わりました！';return}
      fetch(WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({member_id:MEM.id,vimeo_id:v})}).then(function(r){return r.json()}).then(function(res){
        ms.textContent=res&&res.points_added===1?'🦉 視聴完了！ +1ポイント':'見終わりました！（ポイントは付与ずみです）';
      }).catch(function(){ms.textContent='見終わりました！'});
    });
  });
}
/* ===== 1分の説明動画 ===== */
var ZK='https://zaiko-zero.pages.dev/';
function playIntro(){
  var pl=document.getElementById('bp-pl');S.iv=1;sv();seq++;
  pl.classList.add('on','v');pl.querySelector('.ms').textContent='';
  pl.querySelector('.fr').innerHTML='<video src="'+ZK+'intro.mp4" poster="'+ZK+'intro.jpg" controls autoplay playsinline></video>';
  pl.querySelector('video').addEventListener('ended',function(){closePlay();goTab('top','bp-guide')});
}
function askIntro(back){
  var o=document.getElementById('bp-in');if(o)o.remove();
  o=document.createElement('div');o.id='bp-in';S.iv=1;sv();
  o.innerHTML='<div class="b" role="dialog" aria-modal="true"><h2>'+(back?'おかえりなさい！<br>1分でおさらいしませんか？':'まず1分だけ<br>見てみませんか？')+'</h2><p>メルカリで売って稼ぐ「物販」のしくみ</p><button class="t" data-i="1" aria-label="1分の説明を見る"><img src="'+ZK+'intro.jpg" alt=""><i>▶</i></button><button class="y" data-i="1">説明を見る（1分）</button><button class="n" data-i="0">あとで見る</button></div>';
  document.body.appendChild(o);
  o.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.i==='1')playIntro()});
}
/* 初めての人と、2週間以上ひらいていない人にだけ、先に説明を出す */
function introCheck(){
  var n=Date.now(),l=S.lo||0,st=S.st||{},go=!!(st.s1||st.s3||st.s4||st.s5||LINK.linked),back=l&&n-l>14*864e5;
  S.lo=n;sv();if(back||(!S.iv&&!go))askIntro(back);
}
function closePlay(){seq++;try{if(player)player.unload&&player.unload()}catch(_){}player=null;var pl=document.getElementById('bp-pl');pl.classList.remove('on','v');pl.querySelector('.fr').innerHTML='';if(TAB==='learn')render()}

var tt=null;function toast(t){var e=document.getElementById('bp-toast');if(!e){e=document.createElement('div');e.id='bp-toast';document.body.appendChild(e)}e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(function(){e.hidden=true},2200)}
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('コピーしました')}).catch(function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('コピーしました')}catch(_){}a.remove()})}
function goTab(t,anchor){TAB=t;render();window.scrollTo({top:0});if(anchor){var e=document.getElementById(anchor);if(e)setTimeout(function(){e.scrollIntoView({behavior:'smooth',block:'center'})},60)}}

/* ===== 連携状態 ===== */
function fetchLink(){
  if(!MEM.id)return Promise.resolve();
  return fetch(API+'/link',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({msid:MEM.id,name:MEM.name,email:MEM.email,plan:PLAN})})
   .then(function(r){return r.json()}).then(function(j){if(j&&j.code){var was=LINK.linked;LINK={code:j.code,linked:!!j.linked};if(TAB==='top')render();if(!was&&LINK.linked)toast('青たぬきLINEとつながりました！')}}).catch(function(){});
}
function loadMember(cb){
  var t=0;(function go(){
    var ms=window.$memberstackDom;
    if(!ms||!ms.getCurrentMember){if(++t<40)return setTimeout(go,250);return cb()}
    ms.getCurrentMember().then(function(r){
      var m=r&&r.data;if(m){
        var cf=m.customFields||{};
        MEM={id:m.id,name:cf['first-name']||cf['mile-name']||'',email:(m.auth&&m.auth.email)||''};
        var act=(m.planConnections||[]).filter(function(p){return !p.status||/ACTIVE|TRIAL/i.test(p.status)||p.active===true});
        var s=JSON.stringify(act),amt=act.some(function(p){var a=p.payment&&Number(p.payment.amount);return a>=2999});
        PLAN=(/92a40drq|dz6o0vm7|pln_--8o3v0sfm|pln_--y200g9e|pln_--hw6y0c9e/.test(s)||amt)?'full':'gadget';
      }
      cb();
    }).catch(function(){cb()});
  })();
}

/* ===== 操作 ===== */
function bind(root){
  root.addEventListener('click',function(e){
    var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
    if(a==='home'){if(typeof window.showScr==='function')window.showScr('home');return}
    if(a==='tab'){goTab(b.dataset.t);return}
    if(a==='play'){play(b.dataset.u);return}
    if(a==='intro'){playIntro();return}
    if(a==='sum'){play(S.dev==='pc'?D.summary.pc:D.summary.sp);return}
    if(a==='ok'){S.st[b.dataset.id]=1;sv();VIEW=null;render();toast('つぎのステップへ進みました');return}
    if(a==='do'){
      var s=b.dataset.s;
      if(s==='sum')play(S.dev==='pc'?D.summary.pc:D.summary.sp);
      else if(s==='dada')window.open(DADA_SIGNUP,'_blank','noopener');
      else if(s==='c4')goTab('learn','bp-c4-1');
      else if(s==='c6')goTab('learn','bp-c6-1');
      else if(s==='rep')goTab('rep');
      return}
    if(a==='link'){setTimeout(fetchLink,4000);return}
    if(a==='recheck'){fetchLink().then(function(){if(!LINK.linked)toast('まだつながっていません。LINEで連携コードを送信してください')});return}
    if(a==='steps'){SHOW_STEPS=!SHOW_STEPS;render();return}
    if(a==='view'){VIEW=+b.dataset.i;SHOW_STEPS=false;render();return}
    if(a==='cur'){VIEW=null;render();return}
    if(a==='ng'){var d=jstDay(0);if(S.ng.indexOf(d)<0)S.ng.push(d);S.ng=S.ng.slice(-120);sv();render();toast('ナイス！値下げおつかれさまです');return}
    if(a==='dev'){S.dev=b.dataset.d;sv();render();return}
    if(a==='assist'){var g=document.getElementById('bp-gaiyo');if(g){g.open=true;g.scrollIntoView({behavior:'smooth',block:'center'})}return}
    if(a==='copy'){copy(b.dataset.msg?repText():b.dataset.v);return}
    if(a==='cp'){CL.price=+b.dataset.v;var ip=root.querySelector('[data-c="price"]');if(ip)ip.value=CL.price;calcRes();return}
    if(a==='ck'){CL.kind=b.dataset.v;root.querySelectorAll('[data-a="ck"]').forEach(function(x){x.classList.toggle('on',x===b)});calcRes();return}
    if(a==='shareimg'){shareImgs();return}
    if(a==='sendtxt'){SENT=1;var sn=document.getElementById('bp-snd1');if(sn)setTimeout(function(){sn.classList.add('ok')},600);return}
    if(a==='rs'){RP.ship=b.dataset.v;root.querySelectorAll('[data-a="rs"]').forEach(function(x){x.classList.toggle('on',x===b)});repUnsent();repSync();return}
  });
  root.addEventListener('input',function(e){
    var c=e.target.dataset.c,r=e.target.dataset.r;
    if(c){CL[c]=c==='ship'?+e.target.value:+(String(e.target.value).replace(/[^\d]/g,''))||0;calcRes()}
    if(r){RP[r]=String(e.target.value).trim();repUnsent();repSync()}
  });
  root.addEventListener('change',function(e){if(e.target.dataset.c==='ship'){CL.ship=+e.target.value;calcRes()}if(e.target.dataset.shot){setShot(e.target.dataset.shot,e.target.files&&e.target.files[0])}});
}
function repUnsent(){SENT=0;var sn=document.getElementById('bp-snd1');if(sn)sn.classList.remove('ok')}
function repSync(){var m=document.getElementById('bp-msg'),s=document.getElementById('bp-send');if(m)m.value=repText();if(s)s.href=oa(repText())}

/* ===== 「物販」を押したらこの画面を開く ===== */
function open(){
  var km=document.querySelector('.km-ov');if(km)km.classList.remove('on','bt');
  if(typeof window.showScr==='function')window.showScr('buppan');
  TAB='top';VIEW=null;SHOW_STEPS=false;render();window.scrollTo({top:0});fetchLink();
}
window.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('a[href*="/soushuhen"],[data-a="go"][data-id="buppan"],[data-a="open"][data-id="buppan"],[data-bp-open]');
  if(!t||!document.getElementById('scr-buppan'))return;
  if(!t.closest('#fbapp')&&!t.closest('.km-ov'))return;
  e.preventDefault();e.stopImmediatePropagation();open();introCheck();
},true);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&!LINK.linked&&document.getElementById('scr-buppan')&&document.getElementById('scr-buppan').classList.contains('on'))fetchLink()});

/* 館長カード（J_kancho.js）から使う入口 */
window.fbBuppan={
  open:function(t,a){open();S.lo=Date.now();sv();if(t&&t!=='top')goTab(t,a)},
  state:function(){return{st:S.st||{},linked:!!LINK.linked,code:LINK.code||''}},
  mark:function(n){S.st=S.st||{};if(n>=1)S.st.s1=S.st.s1||1;if(n>=2)S.st.s3=1;if(n>=3)S.st.s4=1;if(n>=4)S.st.s5=1;sv()}
};
var tries=0;
function boot(){
  var app=document.getElementById('fbapp');
  if(!app){if(++tries<60)return setTimeout(boot,250);return}
  var old=document.getElementById('scr-buppan');
  if(old){if(old.getAttribute('data-bpv')===BPV)return;old.remove();var op=document.getElementById('bp-pl');if(op)op.remove();var oc=document.getElementById('bp-css');if(oc)oc.remove()}
  if(!document.getElementById('pk2-font')){var l=document.createElement('link');l.id='pk2-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&display=swap';document.head.appendChild(l)}
  var st=document.createElement('style');st.id='bp-css';st.textContent=CSS;document.head.appendChild(st);
  var sec=document.createElement('section');sec.className='screen';sec.id='scr-buppan';sec.setAttribute('data-bpv',BPV);
  var ref=document.getElementById('scr-poi')||document.getElementById('scr-learn');
  if(ref&&ref.parentNode===app)app.insertBefore(sec,ref.nextSibling);else app.appendChild(sec);
  sec.innerHTML='<div id="bp"><div class="bp-top"><button type="button" class="bp-back" data-a="home">‹ 🏠 ホーム</button><span class="bp-ttl">📦 物販</span><span style="width:76px"></span></div>'+
   '<div class="bp-tabs"><button data-a="tab" data-t="top" class="on"><b>🏠</b>物販トップ</button><button data-a="tab" data-t="learn"><b>🎬</b>動画</button><button data-a="tab" data-t="calc"><b>🧮</b>利益計算</button><button data-a="tab" data-t="rep"><b>📦</b>売れたら</button></div>'+
   '<div class="bp-cap" id="bp-cap"></div>'+
   '<div class="bp-pane on" id="bp-top"></div><div class="bp-pane" id="bp-learn"></div><div class="bp-pane" id="bp-calc"></div><div class="bp-pane" id="bp-rep"></div></div>';
  var pl=document.createElement('div');pl.id='bp-pl';pl.innerHTML='<div class="fr"></div><div class="ms"></div><button class="x" type="button">✕ とじる</button>';document.body.appendChild(pl);
  pl.querySelector('.x').addEventListener('click',closePlay);pl.addEventListener('click',function(e){if(e.target===pl)closePlay()});
  bind(document.getElementById('bp'));
  render();
  loadMember(function(){render();fetchLink()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
