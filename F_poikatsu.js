/*! F_poikatsu.js  ポイ活 案件一覧（v2：カテゴリ別の一覧＋新着シェア＋プラン別の表示）
    置き場所: toasovieunei888-bot/finbook-assets 直下（同じ名前で上書き）
    purge: https://purge.jsdelivr.net/gh/toasovieunei888-bot/finbook-assets@main/F_poikatsu.js
*/
(function(){
"use strict";
/* ===== 案件データ（build.js で作成） ===== */
var ITEMS=[{"id":"p1","cat":"monthly","n":"届いた商品を、送り返すだけ","o":"商品受け取りモニター","a":"毎月10,000〜15,000円","v":10000,"m":"0円","w":"来月15日","e":2,"d":"家に化粧品などが届く（使わない） → 箱にまとめて送り返す → 1個につき1,000円もらえる","c":"届くのは毎月10〜15個。送るお金も商品のお金もいりません。最後に、商品の定期便を止める手続きをします","u":"https://tsunagu.mkgrp.biz/apply/5hfxcjhz4k","r":"ts","links":null,"who":["1か月に10〜15個届く"],"g":["「申し込む」を押すと、専用のフォームが開きます","名前・フリガナ・メールアドレスを入れて「案内を受け取る」を押します","案内が届くので、そのとおりに進めます","家に化粧品などの商品が届きます（使わずにそのまま）","届いた商品を1つの箱にまとめて、指定の住所に送ります（送料はかかりません）","最後に、商品の定期便を止める手続きをします（やり方も案内があります）","1個につき1,000円が振り込まれます"],"fx":0,"key":"uketori","mo":1,"free":1,"ss":["申し込む（5分）","家に化粧品などが届く（使わない）","箱にまとめて送り返す（送料0円）","最後に、定期便を止める"],"nt":"毎月10〜15個届く。1個で1,000円"},{"id":"p2","cat":"monthly","n":"Zoomで説明を聞いて、そのとおりに進める","o":"FXのアプリ（XM・HFM）","a":"毎月5,000円","v":5000,"m":"入金して取引","w":"毎月","e":3,"d":"フルネームを入れて、メッセージをコピー → LINEを追加して、メッセージを送る → Zoomで説明を聞いて、そのとおりに進める","c":"最初にお金を入れて、売り買いする必要があります。くわしいことはZoomの説明で教えます","u":"#","r":"kc","links":null,"who":null,"g":["下の欄にフルネーム（名字と名前）を入れる","「メッセージをコピーする」を押す","「LINEを追加する」を押して、友だちに追加する","トーク画面にメッセージを貼り付けて送る","Zoomで説明を聞く日を決めて、説明どおりに進める（スマホでもOK）","取引を始めると、毎月5,000円が入ります"],"fx":1,"key":"xm","mo":1,"free":1,"ss":["名前を入れて、メッセージをコピー","LINEを追加して送る","Zoomで説明を聞く","そのとおりに始める"],"nt":"最初にお金を入れて、売り買いします"},{"id":"p3","cat":"quick","n":"10,000円入れて、すぐ引き出す","o":"入金→取引→出金の特典","a":"約5,000〜10,000円","v":5000,"m":"10,000円（戻る）","w":"すぐ","e":2,"d":"アプリに登録する → 10,000円入れて、1回売り買いする → 10,000円を引き出す","c":"入れた10,000円は戻ってきます。もらえる特典は取引用","u":"https://trading.astro.space","r":"of","links":null,"who":null,"g":["「申し込む」を押して、申し込み先のアプリに登録します","身分証で本人確認をします","10,000円を入れます","1回だけ売り買いをします","入れた10,000円を引き出します。もらえる分はそのあと残ります"],"fx":0,"key":"astro","free":1,"cb":1,"title":"キャッシュバックボーナス","ss":["アプリに登録する","10,000円入れる","1回だけ売り買いする","10,000円を引き出す"],"nt":"入れた10,000円は戻ってきます"},{"id":"p4","cat":"quick","n":"仮想通貨を20,000円分買って、すぐ売る","o":"CoinTrade","a":"4,000円","v":4000,"m":"20,000円","w":"来月20日ごろ","e":3,"d":"紹介URLで口座開設→7日以内に20,000円以上買う→売って出金","c":"手数料で数百〜1,000円減るが、それでもプラス","u":"https://coin-trade.cc/","r":"of","links":null,"who":null,"ss":["アプリに登録する","7日以内に20,000円分買う","売って、お金を引き出す"],"nt":"手数料で少し減るけど、それでもプラス"},{"id":"p5","cat":"quick","n":"仮想通貨のアプリに10,000円入れる","o":"bitbank","a":"1,000円","v":1000,"m":"10,000円","w":"あとで","e":3,"d":"口座開設→10,000円入金","c":"入金した10,000円は自分のお金として残る","u":"https://bitbank.cc/","r":"of","links":null,"who":null,"ss":["アプリに登録する","10,000円入れる"],"nt":"入れた10,000円は自分のお金のまま"},{"id":"p6","cat":"quick","n":"投資のアプリで1回売り買いする","o":"TOSSY","a":"5,000円","v":5000,"m":"少額","w":"1か月くらい","e":3,"d":"入金して1回取引","c":"DMM FXと同時は対象外","u":"https://pc.moppy.jp/ad/detail.php?site_id=160638","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","少しお金を入れる","1回だけ売り買いする"],"nt":"DMM FXと一緒にやるとダメ"},{"id":"p7","cat":"quick","n":"仮想通貨のアプリで10,000円分売り買いする","o":"OKJ","a":"4,000円","v":4000,"m":"10,000円","w":"1か月くらい","e":3,"d":"口座開設→合計10,000円取引","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=157314","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","合計10,000円分売り買いする"],"nt":""},{"id":"p8","cat":"reg","n":"FXのアプリに8つ登録するだけ","o":"FX口座 8社開設","a":"40,000円","v":40000,"m":"0円","w":"来月10日","e":2,"d":"フォームに名前などを書く → 案内どおりに8つ登録する → 登録できたら報告する","c":"お金を入れる必要はありません。1つ登録するごとに5,000円。20〜65歳の人","u":"https://tsunagu.mkgrp.biz/apply/WPESw5j3z9","r":"ts","links":null,"who":["20〜65歳"],"g":["「申し込む」を押すと、専用のフォームが開きます","名前などを入れて送ると、LINEで案内が届きます","案内どおりに、FXの口座を1つずつ作ります（お金は入れません）","8つ作れたら、LINEで報告します","1つにつき5,000円、合計40,000円が入ります"],"fx":0,"key":"fx8","ss":["フォームに名前を書く","案内どおり8つ登録する","LINEで報告する"],"nt":"お金は入れなくてOK。1つ5,000円。20〜65歳"},{"id":"p9","cat":"reg","n":"投資のアプリに登録するだけ","o":"ZOLOME","a":"5,000円分","v":5000,"m":"0円","w":"登録のあと","e":1,"d":"招待コードで本登録（投資はしない）","c":"もらえるのは投資に使えるポイント","u":"https://zolome.co.jp/","r":"of","links":null,"who":null,"ss":["招待コードを入れて登録する"],"nt":"もらえるのは投資に使えるポイント"},{"id":"pa","cat":"reg","n":"TikTokの軽いアプリを入れて登録する","o":"TikTok Lite","a":"2,750円","v":2750,"m":"0円","w":"すぐ","e":1,"d":"招待リンクから登録→24時間以内に「報酬を受け取る」を押す","c":"","u":"https://lite.tiktok.com/t/ZS9Dbr5s2RtRY-8EOOt/","r":"of","links":null,"who":null,"ss":["招待リンクから登録する","24時間以内に「報酬を受け取る」を押す"],"nt":""},{"id":"pb","cat":"reg","n":"仮想通貨のアプリに、招待コードで登録","o":"bitFlyer","a":"1,500円","v":1500,"m":"0円","w":"24時間以内","e":1,"d":"アプリで口座開設。招待コードを入れる","c":"招待コードはあとから入れられない","u":"https://bitflyer.com/invitation?id=jdnsm1at&lang=ja-JP","r":"of","links":null,"who":null,"ss":["アプリに登録する","招待コードを入れる"],"nt":"招待コードはあとから入れられない"},{"id":"pc","cat":"reg","n":"ネット銀行の口座をアプリで作る","o":"第一生命NEOBANK","a":"1,500円","v":1500,"m":"0円","w":"次の日","e":1,"d":"アプリで口座開設。紹介コードを入れる","c":"","u":"https://www.netbk.co.jp/contents/cmp/20240628_002620/index.html","r":"of","links":null,"who":null,"ss":["アプリで口座を作る","紹介コードを入れる"],"nt":""},{"id":"pd","cat":"reg","n":"仮想通貨のアプリに、招待リンクで登録","o":"Coincheck","a":"1,500円","v":1500,"m":"0円","w":"数日","e":1,"d":"招待リンクで口座開設","c":"","u":"https://coincheck.com/ja/","r":"of","links":null,"who":null,"ss":["招待リンクから登録する"],"nt":""},{"id":"pe","cat":"reg","n":"仮想通貨のアプリに、招待コードで登録","o":"BitTrade","a":"1,000円","v":1000,"m":"0円","w":"次の日","e":1,"d":"招待コードで口座開設","c":"","u":"https://www.bittrade.co.jp/","r":"of","links":null,"who":null,"ss":["招待コードを入れて登録する"],"nt":""},{"id":"pf","cat":"reg","n":"仮想通貨のアプリに、紹介コードで登録","o":"SBI VCトレード","a":"1,000円","v":1000,"m":"0円","w":"来月の終わり","e":1,"d":"紹介コードで口座開設","c":"","u":"https://www.sbivc.co.jp/","r":"of","links":null,"who":null,"ss":["紹介コードを入れて登録する"],"nt":""},{"id":"pg","cat":"reg","n":"お金のアプリに登録して、1,000円入れる","o":"Habitto","a":"1,500円","v":1500,"m":"1,000円（引き出せる）","w":"2週間くらい","e":2,"d":"口座開設→1,000円入金","c":"","u":"https://www.habitto.com/","r":"of","links":null,"who":null,"ss":["アプリで口座を作る","1,000円入れる"],"nt":"入れた1,000円は引き出せる"},{"id":"ph","cat":"reg","n":"楽天ポイントで仮想通貨を1回買う","o":"楽天ウォレット","a":"500円","v":500,"m":"楽天ポイント","w":"2か月後","e":2,"d":"口座開設→楽天ポイントで暗号資産を1回買う","c":"現金はいらない","u":"https://www.rakuten-wallet.co.jp/","r":"of","links":null,"who":null,"ss":["アプリに登録する","楽天ポイントで1回買う"],"nt":"現金はいらない"},{"id":"pi","cat":"bank","n":"三菱UFJ銀行の口座をスマホで作る","o":"三菱UFJ銀行 口座開設","a":"20,000円","v":20000,"m":"0円","w":"2か月くらい","e":2,"d":"アプリで口座開設のみ","c":"期間限定の額。今の金額をモッピーで確認","u":"https://pc.moppy.jp/ad/detail.php?site_id=158897","r":"","links":null,"who":null,"mp":1,"hot":"期間限定","ss":["アプリで口座を作る"],"nt":"今だけ高い。今の額はモッピーで見る"},{"id":"pj","cat":"bank","n":"楽天銀行の口座をスマホで作る","o":"楽天銀行 口座開設","a":"13,000円","v":13000,"m":"0円","w":"1か月くらい","e":2,"d":"口座開設→初回ログイン","c":"土日限定の額","u":"https://pc.moppy.jp/ad/detail.php?site_id=102667","r":"","links":null,"who":null,"mp":1,"hot":"土日限定","ss":["口座を作る","1回ログインする"],"nt":"土日だけこの額"},{"id":"pk","cat":"bank","n":"みずほ銀行の口座をスマホで作る","o":"みずほ銀行 口座開設","a":"10,000円","v":10000,"m":"0円","w":"1か月半くらい","e":2,"d":"WEBで口座開設のみ","c":"期間限定の額。今の金額をモッピーで確認","u":"https://pc.moppy.jp/ad/detail.php?site_id=160628","r":"","links":null,"who":null,"mp":1,"hot":"期間限定","ss":["ネットで口座を作る"],"nt":"今だけ高い。今の額はモッピーで見る"},{"id":"pl","cat":"bank","n":"SBI新生銀行の口座をスマホで作る","o":"SBI新生銀行","a":"1,500円","v":1500,"m":"0円","w":"1か月くらい","e":2,"d":"口座開設のみ","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=142543","r":"","links":null,"who":null,"mp":1,"ss":["口座を作る"],"nt":""},{"id":"pm","cat":"bank","n":"株のアプリに登録して、100円だけ買う","o":"三菱UFJ eスマート証券","a":"16,000円","v":16000,"m":"100円","w":"3か月くらい","e":2,"d":"口座開設→投資信託を100円買う","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=147395","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","100円だけ買う"],"nt":""},{"id":"pn","cat":"bank","n":"積み立てのアプリで5,000円積み立てる","o":"セゾン投信","a":"11,000円","v":11000,"m":"5,000円","w":"2か月くらい","e":2,"d":"口座開設→積立で合計5,000円","c":"5,000円は自分のお金として残る","u":"https://pc.moppy.jp/ad/detail.php?site_id=154509","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","合計5,000円つみたてる"],"nt":"5,000円は自分のお金のまま"},{"id":"po","cat":"bank","n":"株のアプリに登録して、100円だけ買う","o":"マネックス証券","a":"8,000円","v":8000,"m":"100円","w":"1か月くらい","e":2,"d":"口座開設→投資信託を100円買う","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=144526","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","100円だけ買う"],"nt":""},{"id":"pp","cat":"bank","n":"株のアプリに登録して、NISAを始める","o":"SBI証券＋NISA","a":"7,000円","v":7000,"m":"0円","w":"3か月くらい","e":2,"d":"口座開設","c":"NISAを他の会社で使っていない人だけ","u":"https://pc.moppy.jp/ad/detail.php?site_id=160483","r":"","links":null,"who":["NISAを他社で使っていない人"],"mp":1,"ss":["アプリに登録する"],"nt":"NISAをほかで使っていない人だけ"},{"id":"pq","cat":"bank","n":"株のアプリに登録するだけ","o":"松井証券","a":"1,500円","v":1500,"m":"0円","w":"1か月くらい","e":2,"d":"口座開設のみ","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=129569","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する"],"nt":""},{"id":"pr","cat":"bank","n":"株のアプリに登録するだけ","o":"SBIネオトレード証券","a":"1,000円","v":1000,"m":"0円","w":"1〜4週間","e":2,"d":"口座開設のみ","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=106110","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する"],"nt":""},{"id":"ps","cat":"bank","n":"投資のアプリに10,000円入れる","o":"ALTERNAバンク","a":"3,000円","v":3000,"m":"10,000円","w":"1か月半くらい","e":3,"d":"口座開設→10,000円投資","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=161120","r":"","links":null,"who":null,"mp":1,"ss":["アプリに登録する","10,000円入れて買う"],"nt":""},{"id":"pt","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"三菱UFJカード","a":"15,000円","v":15000,"m":"0円","w":"1か月くらい","e":2,"d":"申込→カードを受け取る","c":"期間限定の額。今の金額をモッピーで確認","u":"https://pc.moppy.jp/ad/detail.php?site_id=157374","r":"","links":null,"who":null,"mp":1,"hot":"期間限定","ss":["申し込む","カードを受け取る"],"nt":"今だけ高い。今の額はモッピーで見る"},{"id":"pu","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"エポスカード","a":"12,000円","v":12000,"m":"0円","w":"2か月くらい","e":2,"d":"発行するだけ。紹介番号は入れない","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=102162","r":"","links":null,"who":null,"mp":1,"ss":["申し込む（紹介番号は入れない）"],"nt":""},{"id":"pv","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"楽天カード","a":"10,000円","v":10000,"m":"0円","w":"1か月くらい","e":2,"d":"発行してカードを受け取る","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=100822","r":"","links":null,"who":null,"mp":1,"ss":["申し込む","カードを受け取る"],"nt":""},{"id":"pw","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"DMM JCBカード","a":"8,000円","v":8000,"m":"0円","w":"1か月くらい","e":2,"d":"発行してカードを受け取る","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=161599","r":"","links":null,"who":null,"mp":1,"ss":["申し込む","カードを受け取る"],"nt":""},{"id":"px","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"リクルートカード","a":"5,000円","v":5000,"m":"0円","w":"1か月くらい","e":2,"d":"JCBブランドで発行","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=123793","r":"","links":null,"who":null,"mp":1,"ss":["JCBを選んで申し込む"],"nt":""},{"id":"py","cat":"card","n":"カードを作って、5,000円使う","o":"SAISON CARD Digital","a":"5,000円","v":5000,"m":"5,000円使う","w":"1か月くらい","e":2,"d":"発行→翌月末までに5,000円使う","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=149494","r":"","links":null,"who":null,"mp":1,"ss":["申し込む","来月の終わりまでに5,000円使う"],"nt":""},{"id":"pz","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"イオンカード","a":"4,000円","v":4000,"m":"0円","w":"1か月半くらい","e":2,"d":"発行するだけ","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=147240","r":"","links":null,"who":null,"mp":1,"ss":["申し込む"],"nt":""},{"id":"p10","cat":"card","n":"クレジットカードを作る（年会費0円）","o":"dカード","a":"2,400円","v":2400,"m":"0円","w":"1か月くらい","e":2,"d":"発行するだけ","c":"カードの最後に申し込む","u":"https://pc.moppy.jp/ad/detail.php?site_id=154753","r":"","links":null,"who":null,"mp":1,"ss":["申し込む"],"nt":"カードの中で最後に申し込む"},{"id":"p11","cat":"trial","n":"5つのサイトに無料で登録する","o":"少額の無料登録5件","a":"合計約2,100円","v":2110,"m":"0円","w":"1か月くらい","e":1,"d":"それぞれ無料登録・口コミ・アンケートに答える","c":"","r":"","links":[["京急プレミアポイント 500円","https://pc.moppy.jp/ad/detail.php?site_id=161941"],["リスログ 500円","https://pc.moppy.jp/ad/detail.php?site_id=161719"],["Ipsos iSay 420円","https://pc.moppy.jp/ad/detail.php?site_id=161511"],["Club toto 390円","https://pc.moppy.jp/ad/detail.php?site_id=147960"],["ポイントインカム 300円","https://pc.moppy.jp/ad/detail.php?site_id=160492"]],"who":null,"mp":1,"ss":["下の5つに、それぞれ無料で登録する"],"nt":""},{"id":"p12","cat":"trial","n":"動画アプリを無料で試して、31日以内にやめる","o":"U-NEXT 無料お試し","a":"2,000円","v":2000,"m":"0円","w":"1か月くらい","e":1,"d":"登録→31日以内に解約","c":"31日以内に解約しないと料金がかかる","u":"https://pc.moppy.jp/ad/detail.php?site_id=119456","r":"","links":null,"who":null,"mp":1,"ss":["無料で登録する","31日以内にやめる"],"nt":"やめ忘れるとお金がかかる"},{"id":"p13","cat":"trial","n":"カーシェアに無料で登録するだけ","o":"オリックスカーシェア","a":"1,500円","v":1500,"m":"0円","w":"1か月半くらい","e":1,"d":"無料会員登録のみ","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=162033","r":"","links":null,"who":null,"mp":1,"ss":["無料で登録する"],"nt":""},{"id":"p14","cat":"trial","n":"動画アプリを無料で試して、期間内にやめる","o":"DMM TV 無料お試し","a":"550円","v":550,"m":"0円","w":"すぐ","e":1,"d":"無料お試しに登録","c":"無料期間内に解約","u":"https://pc.moppy.jp/ad/detail.php?site_id=154516","r":"","links":null,"who":null,"mp":1,"ss":["無料で登録する","無料のうちにやめる"],"nt":""},{"id":"p15","cat":"trial","n":"レンタルを無料で試して、30日以内にやめる","o":"定額レンタル8 無料お試し","a":"400円","v":400,"m":"0円","w":"すぐ","e":1,"d":"30日無料お試しに登録","c":"30日以内に解約","u":"https://pc.moppy.jp/ad/detail.php?site_id=158314","r":"","links":null,"who":null,"mp":1,"ss":["無料で登録する","30日以内にやめる"],"nt":""},{"id":"p16","cat":"trial","n":"仕事探しのサイトに登録して、経歴を書く","o":"Humalance","a":"2,000円","v":2000,"m":"0円","w":"10日くらい","e":2,"d":"無料登録→経歴書を出す（15分）","c":"","u":"https://pc.moppy.jp/ad/detail.php?site_id=160952","r":"","links":null,"who":null,"mp":1,"ss":["無料で登録する","経歴を書く（15分）"],"nt":""},{"id":"p17","cat":"trial","n":"動画を10分見て、期間内にやめる","o":"Amazon Prime Video","a":"500円","v":500,"m":"0円","w":"3か月くらい","e":2,"d":"登録→7日以内に動画を10分見る","c":"無料期間内に解約","u":"https://pc.moppy.jp/ad/detail.php?site_id=159287","r":"","links":null,"who":null,"mp":1,"ss":["登録する","7日以内に動画を10分見る","無料のうちにやめる"],"nt":""},{"id":"p18","cat":"trial","n":"男性向けのアンケートに登録して、電話で説明を聞く","o":"ポケットリサーチ","a":"11,000円","v":11000,"m":"0円","w":"2か月くらい","e":3,"d":"男性向けモニターに登録→電話の説明を聞く→モニター1件","c":"男性だけ","u":"https://pc.moppy.jp/ad/detail.php?site_id=156850","r":"","links":null,"who":["男性だけ"],"mp":1,"ss":["登録する","電話で説明を聞く","モニターを1つやる"],"nt":"男性だけ"},{"id":"p1e","cat":"talk","n":"保険の人の話を聞くだけ","o":"保険面談モニター","a":"最大35,000円","v":35000,"m":"0円","w":"再来月15日","e":3,"d":"フォームから申し込む → 保険の人と1時間話す → アンケートに答える","c":"保険に入らなくてOK。会って話すと1社7,000円、ネットなら5,000円。5社まで。21〜59歳の人（学生・通院中の人は不可）","u":"https://tsunagu.mkgrp.biz/apply/gOxNNkcbIY","r":"ts","links":null,"who":["21〜59歳","学生・通院中は不可"],"g":["「申し込む」を押すと、専用のフォームが開きます","名前などを入れて送ると、LINEで案内が届きます","保険の人と会う日（またはネットで話す日）を決めます","1時間くらい、保険やお金の話を聞きます（入らなくてOK）","終わったらアンケートに答えて、もらった資料の写真を送ります","1社ごとにお金が入ります。最大5社まで"],"fx":0,"key":"hoken","ss":["フォームから申し込む","保険の人と1時間話す","アンケートに答える"],"nt":"保険に入らなくてOK。会うと1社7,000円、ネットなら5,000円"},{"id":"p1g","cat":"talk","n":"お客さんとしてお店に行き、感想を報告する","o":"覆面調査","a":"1件2,000〜3,000円","v":3000,"m":"0円","w":"早いと当日","e":3,"d":"お店やオンラインで調査して報告（1時間前後）","c":"45歳未満。福岡はお店の案件が多い","u":"https://tsunagu.mkgrp.biz/apply/pt3o5OpPJP","r":"ts","links":null,"who":["45歳未満","福岡はお店の案件が多い"],"ss":["お店（またはネット）で調べる","報告する（1時間くらい）"],"nt":"45歳未満。福岡はお店が多い"},{"id":"p1l","cat":"talk","n":"時計の抽選に申し込んで、当たったらお店へ","o":"高級時計 抽選・購入調査","a":"来店30,000円〜","v":0,"m":"購入資金は運営が用意","w":"1週間くらい","e":4,"d":"抽選に参加→当選したら来店調査か購入モニター","c":"当選した人だけ","u":"https://tsunagu.mkgrp.biz/apply/CXlcfxROvP","r":"ts","links":null,"who":null,"ss":["抽選に申し込む","当たったらお店に行く"],"nt":"当たった人だけ。買うお金は運営が出す"},{"id":"p1m","cat":"go","n":"住宅展示場を1〜2時間見学する","o":"タマホーム フェア","a":"PayPay 20,000円","v":20000,"m":"0円","w":"見学の次の日から","e":4,"d":"公式サイトから来場予約→見学（1〜2時間）","c":"フェアの開催期間は申し込み先で確認。予約なしだと5,000円に下がる","u":"https://customer.tamahome.jp/reservation_hp/","r":"of","links":null,"who":null,"free":1,"ss":["サイトから予約する","展示場を見学する（1〜2時間）"],"nt":"予約しないと5,000円に下がる。期間はサイトで見る"},{"id":"p1n","cat":"go","n":"住宅展示場を30分見学する","o":"持ち家計画","a":"1社5,000円","v":5000,"m":"0円","w":"3か月くらい","e":4,"d":"持ち家計画から展示場を予約→30分以上見学","c":"タマホームと別の会社を選ぶ","u":"https://mochiie.com/input","r":"of","links":null,"who":null,"ss":["サイトから予約する","展示場を30分見学する"],"nt":"タマホームとは別の会社を選ぶ"}];

/* 「まとめて申し込む」に移した案件。一覧には出さない。前に「申し込んだ」を押した人の進み具合にだけ使う */
var OLD=[{"id":"p19","cat":"home","n":"パンフレットを家に取り寄せる（5分）","o":"資料請求（案件8）","a":"3,500円","v":3500,"w":"LINEで聞く"},{"id":"p1a","cat":"home","n":"サービスに登録して、画面の写真を送る","o":"サービス登録（案件20）","a":"1,700円","v":1700,"w":"LINEで聞く"},{"id":"p1b","cat":"home","n":"三井住友銀行の口座をスマホで作る","o":"Olive（三井住友銀行）","a":"2,400円","v":2400,"w":"LINEで聞く"},{"id":"p1c","cat":"home","n":"資料を家に取り寄せて、写真を送る","o":"グリーンワークホース 資料請求","a":"1,400円","v":1400,"w":"再来月10日"},{"id":"p1d","cat":"home","n":"資料を家に取り寄せて、写真を送る","o":"野村不動産 資料請求","a":"1,400円","v":1400,"w":"再来月10日"},{"id":"p1f","cat":"talk","n":"担当の人と話しながら、カードを作る","o":"JCBカード S","a":"3,500円","v":3500,"w":"LINEで聞く"},{"id":"p1h","cat":"talk","n":"電話で話しながら、転職サイトに登録する","o":"転職サイトの電話登録","a":"2,800円","v":2800,"w":"LINEで聞く"},{"id":"p1i","cat":"talk","n":"お金を借りて、1か月後に全部返す","o":"カードローン モニター（5社）","a":"1社10,500円","v":10500,"w":"LINEで聞く"},{"id":"p1j","cat":"talk","n":"クリニックで無料の相談を受ける（男性）","o":"男性クリニックの無料カウンセリング","a":"3,500円","v":3500,"w":"LINEで聞く"},{"id":"p1k","cat":"talk","n":"お店でdocomoに乗りかえる","o":"docomo 乗り換え","a":"LINEで確認","v":0,"w":"LINEで聞く"},{"id":"p1o","cat":"go","n":"家の値段を電話で調べてもらう（売らなくてOK）","o":"不動産査定（7社）","a":"約23,800円","v":23800,"w":"LINEで聞く"},{"id":"p1p","cat":"go","n":"土地の使い道をZoomで相談する","o":"土地活用の相談","a":"10,500円","v":10500,"w":"LINEで聞く"}];

/* ===== まとめて申し込む（モニター会社の公式LINE → Zoom） =====
   MON_LINE に使える登録リンクを入れると、ポイ活の一番上に枠が出る。空のあいだは出ない */
var MON_LINE="https://s.lmes.jp/landing-qr/2012767897-HFFa0zFg?uLand=iJAZFB";
var MON_FREE=true; /* true＝全プランで使える／false＝¥2,999以上だけ */
/* [名前, もらえる額, やること, 条件] */
var MON_EX=[
 ["資料請求・無料登録","1,400〜3,500円","スマホで申し込んで、届いた資料や画面の写真を送る","案件によって年収の条件あり"],
 ["銀行口座（Olive）","2,400円","身分証を使って、スマホで口座を作る（10分）","三井住友銀行の口座がない人だけ"],
 ["転職サイトの電話登録","2,800円","電話で話しながら登録する（40分）","静かな場所で電話できる人"],
 ["クレジットカード（JCBカード S）","3,500円","話しながらカードを作って、少しだけ買い物する","年会費は0円"],
 ["家の値段を聞く","1社 1,400〜4,200円","電話で10分話す。売らなくてOK","自分か家族の家・土地がある人だけ"],
 ["無料カウンセリング（来院）","3,500円","予約して行って、無料の相談を受ける","男性だけの案件もある"],
 ["docomoに乗りかえ","1回線 29,400円","福岡・熊本のお店で乗りかえる","約6か月はやめられない。その間の料金がかかる"],
 ["カードローン","1社 7,000〜10,500円","お金を借りて、1か月後に全部返す","借りた記録が残る。毎月の収入がいる"]
];
var MON_SUM="25,000〜150,000円";

/* ===== 新着：LINEで入ってきた案件をここに足す =====
   {id:"案件のid", d:"12/8", note:"ひとこと"} を上に足すと「新着」に出ます。
   新しい案件そのものは ITEMS に足してから、ここに id を書きます */
var NEWS=[];

var ASOF="11月1日";
var LN_OFFICIAL="https://lin.ee/N3bt3gB";
var LINE_PAGE="https://finbook888moneyplan.webflow.io/line";
var UPGRADE="https://finbook888moneyplan.webflow.io/upgradeplan";
var MOPPY_JOIN="https://pc.moppy.jp/entry/invite.php?invite=8tcKA175&openExternalBrowser=1";
var FX_LINE="https://line.me/ti/p/sgcR9KJ9Cy";
var FX_HOOK="https://script.google.com/macros/s/AKfycbx4lRGA2OQQ5VsF5zsUQmt5u-RspAQ0W09xqDHKIeIQY9V2Ovec8GUirnxfnfhl3-LG/exec";
var CB="https://cdn.prod.website-files.com/69bcd664c814f802dfc1f9bc/";
var CH_KUMA=CB+"6a70266aa1ff6f59ec812945_3.png", CH_TORA=CB+"6a70266ae5f12c26d2a3d285_1.png";
var EZ={1:"5分くらい",2:"10〜30分",3:"1時間くらい",4:"半日・外出あり"};
var CATS=[
 {k:"monthly",t:"毎月もらえる",s:"1回始めると、毎月もらえる",ic:"🗓",c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"quick",t:"入れて、すぐ戻す",s:"お金を入れて、すぐ戻すだけ",ic:"🔁",c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"reg",t:"登録・口座開設だけ",ts:"登録するだけ",s:"アプリに登録するだけ",ic:"📱",c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"bank",t:"銀行・証券",s:"口座を作るだけ",ic:"🏦",mp:1,c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"card",t:"クレジットカード",s:"年会費0円。1か月に2枚まで。ローンを組む予定の人はやめておく",ic:"💳",mp:1,c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"trial",t:"無料お試し・登録",s:"無料で試して、やめるだけ",ic:"🎬",mp:1,c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"home",t:"家でできるモニター",ts:"家でできるモニター",s:"家で受け取るだけ",ic:"🏠",c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"talk",t:"人と話すモニター",ts:"人と話すモニター",s:"話を聞くだけ。1回の額が大きい",ic:"💬",c:"#2F7BD6",cs:"#EAF3FD"},
 {k:"go",t:"見に行く・持ち家がある人",ts:"見に行く・持ち家",s:"展示場に行く・家の値段を聞く",ic:"🚶",c:"#2F7BD6",cs:"#EAF3FD"}
];

CATS=CATS.filter(function(k){return ITEMS.some(function(x){return x.cat===k.k})});

/* ===== 状態 ===== */
var DK="pk3-done",D={};try{D=JSON.parse(localStorage.getItem(DK)||"{}")||{}}catch(e){D={}}
var FIL="all",Q="",PLAN=null; /* PLAN: true=全部見られる / false=¥888 / null=確認中 */
var FXN="";try{FXN=localStorage.getItem("pk-fxname")||""}catch(e){}
var MEM={};
function stOf(id){var v=D[id];if(!v)return 0;if(v===1)return 1;return v.s||0}
function atOf(id){var v=D[id];return v&&v.at?v.at:0}
function setSt(id,n){if(!n){delete D[id];return}var v=D[id];D[id]={s:n,at:(v&&v.at)||Date.now()}}
/* 期限がある案件（申し込んだ日から） */
var DL={"U-NEXT 無料お試し":{d:31,t:"やめる"},"定額レンタル8 無料お試し":{d:30,t:"やめる"},"TikTok Lite":{d:1,t:"「報酬を受け取る」を押す"},
 "CoinTrade":{d:7,t:"20,000円分買う"},"Amazon Prime Video":{d:7,t:"動画を10分見る"},"SAISON CARD Digital":{m:1,t:"5,000円使う"}};
function dueOf(it){var x=DL[it.o],at=atOf(it.id);if(!x||!at)return null;var d=new Date(at);
  if(x.m){d=new Date(d.getFullYear(),d.getMonth()+2,0)}else d=new Date(at+x.d*864e5);
  var left=Math.ceil((d-new Date())/864e5);return {date:(d.getMonth()+1)+"月"+d.getDate()+"日",left:left,t:x.t}}
var SN=["","申し込んだ","待っている","もらえた！"];
/* 質問の答えと、今の1件 */
var QA={};try{QA=JSON.parse(localStorage.getItem("pk3-qa")||"{}")||{}}catch(e){QA={}}
var QSKIP=[],QSTEP=0,QDO=false;try{QSKIP=JSON.parse(localStorage.getItem("pk3-qskip")||"[]")||[]}catch(e){}
function saveQ(){try{localStorage.setItem("pk3-qa",JSON.stringify(QA));localStorage.setItem("pk3-qskip",JSON.stringify(QSKIP))}catch(e){}}
function save(){try{localStorage.setItem(DK,JSON.stringify(D))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function yen(n){return Number(n).toLocaleString("ja-JP")}
function br(t){return esc(t).replace(/\n/g,"<br>")}
function byId(id){for(var i=0;i<ITEMS.length;i++)if(ITEMS[i].id===id)return ITEMS[i];for(i=0;i<OLD.length;i++)if(OLD[i].id===id)return OLD[i];return null}
function catOf(it){for(var i=0;i<CATS.length;i++)if(CATS[i].k===it.cat)return CATS[i];return CATS[0]}
var OPEN={};
function isLocked(it){return PLAN!==true&&!it.free}
var BRAND={bank:1,card:1,reg:1,quick:1,trial:1};
function hd(it){return it.cb?it.title:(BRAND[it.cat]&&!it.g&&!it.links?it.o:it.n)}
function sub(it){return it.cb?it.n:(BRAND[it.cat]&&!it.g&&!it.links?it.n:it.o)}

/* ===== CSS ===== */
var CSS=[
"#pk3{--bg:#F2F8FE;--card:#fff;--ink:#1B2733;--ink2:#56677A;--line:#D6E6F5;--bur:#2F7BD6;--burd:#1D5BAF;--gold:#FFC94D;--goldd:#D98A00;--cream:#FFE58A;--creams:#E8F2FD;--ok:#2E7D4F;--oks:#E3F2E8;--line-g:#06C755;--fd:'M PLUS Rounded 1c','Noto Sans JP',sans-serif;",
"background:var(--bg);color:var(--ink);font-family:'Noto Sans JP',sans-serif;font-size:14px;line-height:1.6;margin:0;padding:0 0 40px;-webkit-font-smoothing:antialiased}",
"#pk3 *{box-sizing:border-box}#pk3 a{color:inherit}",
"#pk3 .k3hero{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 100% 0%,#7CC0FA 0%,var(--bur) 50%,var(--burd) 100%);color:#fff;padding:26px 18px 22px}",
"#pk3 .k3hero:after{content:'';position:absolute;right:-40px;top:-40px;width:180px;height:180px;border-radius:50%;border:1px solid rgba(255,255,255,.3)}",
"#pk3 .k3ey{font:700 10.5px var(--fd);letter-spacing:.22em;color:var(--gold)}",
"#pk3 .k3hero h1{font:800 25px/1.3 var(--fd);margin:6px 0 6px;letter-spacing:.02em}#pk3 .k3hero h1 span{color:var(--cream)}",
"#pk3 .k3hero p{margin:0;font-size:12.5px;color:rgba(255,255,255,.82);max-width:30em}",
"#pk3 .k3hero .asof{display:inline-block;margin-top:10px;font-size:11px;font-weight:700;border:1px solid rgba(255,229,138,.8);color:var(--cream);border-radius:99px;padding:2px 10px}",
"#pk3 .k3hero img{position:absolute;right:8px;bottom:-6px;width:84px;height:auto;opacity:.95}",
"#pk3 .k3bar{max-width:640px;margin:0 auto;position:sticky;top:0;z-index:5;background:rgba(242,248,254,.96);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:10px 14px 8px;border-bottom:1px solid var(--line)}",
"#pk3 .k3srch{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:8px 12px}",
"#pk3 .k3srch svg{width:17px;height:17px;flex:0 0 auto;color:var(--ink2)}#pk3 .k3srch input{border:0;outline:0;flex:1;min-width:0;font:500 16px 'Noto Sans JP',sans-serif;background:transparent;color:var(--ink);padding:0}",
"#pk3 .k3chips{display:flex;gap:6px;overflow-x:auto;margin:8px -14px 0;padding:0 14px 2px;scrollbar-width:none}#pk3 .k3chips::-webkit-scrollbar{display:none}",
"#pk3 .k3chip{flex:0 0 auto;border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:99px;padding:6px 12px;font:700 12.5px var(--fd);cursor:pointer;white-space:nowrap}",
"#pk3 .k3chip i{font-style:normal;color:var(--ink2);font-weight:700;margin-left:3px}",
"#pk3 .k3chip[aria-pressed=true]{background:var(--bur);border-color:var(--bur);color:#fff}#pk3 .k3chip[aria-pressed=true] i{color:var(--cream)}",
"#pk3 .k3chip.k3new{border-color:#CFE2F8;color:var(--bur)}#pk3 .k3chip.k3new[aria-pressed=true]{background:var(--goldd);border-color:var(--goldd);color:#fff}",
"#pk3 .k3wrap{max-width:640px;margin:0 auto;padding:14px 14px 0;display:flex;flex-direction:column;gap:14px}",
"#pk3 .k3about{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px}",
"#pk3 .k3about h2,#pk3 .sec-h h2{font:800 16px var(--fd);margin:0;color:var(--ink)}",
"#pk3 .k3about p{margin:6px 0 10px;font-size:13px;color:var(--ink2)}",
"#pk3 .k3how{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0;padding:0;list-style:none}",
"#pk3 .k3how li{background:var(--creams);border-radius:10px;padding:8px 6px;text-align:center;font-size:11.5px;font-weight:700;line-height:1.4}",
"#pk3 .k3how b{display:block;font:800 15px var(--fd);color:var(--bur)}",
"#pk3 .k3stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
"#pk3 .k3st{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 6px 10px;text-align:center}",
"#pk3 .k3st b{display:block;font:800 19px/1.2 var(--fd);color:var(--bur);font-variant-numeric:tabular-nums}#pk3 .k3st b small{font-size:11px;margin-left:1px}",
"#pk3 .k3st span{display:block;font-size:10.5px;font-weight:700;color:var(--ink2);margin-top:3px;line-height:1.35}",
"#pk3 .k3notice{border:1px solid var(--line);background:#fff;border-radius:16px;padding:12px 14px}",
"#pk3 .k3notice h3{margin:0 0 6px;font:800 13.5px var(--fd);color:var(--goldd)}#pk3 .k3notice ul{margin:0;padding-left:1.1em;font-size:12.5px;color:var(--ink)}#pk3 .k3notice li{margin:2px 0}",
"#pk3 .k3mine{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px}",
"#pk3 .k3mine .rg{flex:0 0 auto;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:800 13px var(--fd);color:var(--bur)}",
"#pk3 .k3mine b{display:block;font:800 14px var(--fd)}#pk3 .k3mine span{font-size:12px;color:var(--ink2)}",
"#pk3 .k3sec{display:flex;flex-direction:column;gap:10px;scroll-margin-top:118px}#pk3-new:empty{display:none}",
"#pk3 .sec-h{display:flex;align-items:flex-start;gap:10px;padding:4px 2px 0}",
"#pk3 .sec-h:before{content:'';flex:0 0 auto;width:5px;align-self:stretch;border-radius:3px;background:var(--gold)}",
"#pk3 .sec-h div{flex:1;min-width:0}#pk3 .sec-h p{margin:2px 0 0;font-size:12px;color:var(--ink2);line-height:1.5}",
"#pk3 .sec-h .k3cnt{flex:0 0 auto;font:800 11.5px var(--fd);color:var(--bur);background:var(--creams);border-radius:99px;padding:3px 10px;margin-top:1px}",
"#pk3 .mpjoin{display:flex;align-items:center;gap:10px;text-decoration:none;background:#FFF1E6;border:1.5px dashed #E0824A;border-radius:14px;padding:10px 12px}",
"#pk3 .mpjoin b{display:block;font:800 13.5px var(--fd);color:#B4470F}#pk3 .mpjoin span{font-size:11.5px;color:var(--ink2)}#pk3 .mpjoin em{margin-left:auto;font-style:normal;font-weight:800;color:#B4470F}",
"#pk3 .pc{position:relative;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 14px 12px;box-shadow:0 1px 0 rgba(30,90,170,.06)}",
"#pk3 .pc.done{border-color:#B9DCC6;background:linear-gradient(180deg,#F6FBF8,#fff 60%)}",
"#pk3 .k3tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}",
"#pk3 .k3tg{font-size:10.5px;font-weight:700;border-radius:6px;padding:2px 7px;background:#EEF4FA;color:var(--ink2);line-height:1.5}",
"#pk3 .k3tg.k3mo{background:var(--bur);color:#fff}#pk3 .k3tg.k3one{background:var(--creams);color:var(--goldd)}",
"#pk3 .k3tg.k3free{background:var(--oks);color:var(--ok)}#pk3 .k3tg.k3pay{background:#FDECEA;color:#A23A2E}",
"#pk3 .k3tg.k3mp{background:#FFEADB;color:#B4470F}#pk3 .k3tg.k3hot{background:#FF8A00;color:#fff}#pk3 .k3tg.k3nw{background:var(--goldd);color:#fff}",
"#pk3 .k3ph{display:flex;align-items:flex-start;gap:10px}#pk3 .k3ph div{flex:1;min-width:0}",
"#pk3 .pc h4{margin:0;font:800 15.5px/1.4 var(--fd)}#pk3 .pc .k3of{font-size:11.5px;color:var(--ink2);margin-top:1px}",
"#pk3 .k3amt{flex:0 0 auto;text-align:right;max-width:46%}#pk3 .k3amt small{display:block;font-size:10px;font-weight:700;color:var(--ink2)}",
"#pk3 .k3amt b{display:block;font:800 17px/1.25 var(--fd);color:var(--bur)}",
"#pk3 .k3rows{margin:10px 0 0;border-top:1px solid var(--line)}",
"#pk3 .k3rows>div{display:grid;grid-template-columns:6.6em 1fr;gap:8px;padding:7px 0;border-bottom:1px dashed var(--line);font-size:12.5px}",
"#pk3 .k3rows dt{font-weight:700;color:var(--ink2);font-size:11.5px}#pk3 .k3rows dd{margin:0}",
"#pk3 .k3rows .wn dd{color:#C0561B}#pk3 .k3rows .wh dd{display:flex;flex-wrap:wrap;gap:4px}",
"#pk3 .k3rows .wh dd span{font-size:11px;font-weight:700;background:#EEF4FA;border-radius:99px;padding:1px 8px}",
"#pk3 details.k3gd{margin-top:8px;background:var(--creams);border-radius:12px;padding:8px 12px}",
"#pk3 details.k3gd summary{cursor:pointer;font:800 12.5px var(--fd);color:var(--bur)}#pk3 details.k3gd ol{margin:8px 0 2px;padding-left:1.3em;font-size:12.5px}#pk3 details.k3gd li{margin:3px 0}",
"#pk3 .k3links{display:flex;flex-direction:column;gap:6px;margin-top:10px}#pk3 .k3links a{display:block;text-decoration:none;font-size:12.5px;font-weight:700;border:1.5px solid #E0824A;color:#B4470F;border-radius:10px;padding:8px 10px}",
"#pk3 .btns{display:grid;grid-template-columns:1fr auto auto;gap:6px;margin-top:10px}",
"#pk3 .k3btn{display:flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;border:0;border-radius:12px;padding:11px 12px;font:800 13.5px var(--fd);cursor:pointer;text-align:center;line-height:1.3}",
"#pk3 .b-go{background:var(--bur);color:#fff}#pk3 .b-mp{background:#D9541A;color:#fff}#pk3 .b-line{background:var(--line-g);color:#fff}",
"#pk3 .b-ok{background:#fff;border:1.5px solid var(--line);color:var(--ink);font-size:12px;padding:10px}",
"#pk3 .b-ok[aria-pressed=true]{background:var(--ok);border-color:var(--ok);color:#fff}",
"#pk3 .b-sh{background:#fff;border:1.5px solid var(--line);color:var(--ink);font-size:12px;padding:10px}",
"#pk3 .pc.k3lk .lkbox{margin-top:10px;border-radius:12px;background:repeating-linear-gradient(135deg,#F0F6FD,#F0F6FD 8px,#E5EFFA 8px,#E5EFFA 16px);padding:12px;display:flex;align-items:center;gap:10px;cursor:pointer;border:1.5px dashed var(--gold)}",
"#pk3 .lkbox .lki{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:var(--bur);color:var(--cream);display:grid;place-items:center;font-size:16px}",
"#pk3 .lkbox b{display:block;font:800 13px var(--fd);color:var(--bur)}#pk3 .lkbox span{font-size:11.5px;color:var(--ink2)}",
"#pk3 .newr{display:flex;gap:10px;overflow-x:auto;margin:0 -14px;padding:2px 14px 4px;scroll-snap-type:x mandatory;scrollbar-width:none}#pk3 .newr::-webkit-scrollbar{display:none}",
"#pk3 .nc{flex:0 0 78%;max-width:300px;scroll-snap-align:start;background:linear-gradient(160deg,var(--bur),var(--burd));color:#fff;border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;cursor:pointer;border:0;text-align:left;font-family:inherit}",
"#pk3 .nc .k3nt{display:flex;gap:5px;align-items:center;font-size:10.5px;font-weight:800;color:var(--cream)}",
"#pk3 .nc .k3nt i{font-style:normal;background:var(--gold);color:var(--burd);border-radius:5px;padding:1px 6px}",
"#pk3 .nc b{font:800 14px/1.4 var(--fd)}#pk3 .nc .k3na{font:800 18px var(--fd);color:var(--cream)}#pk3 .nc small{font-size:11px;color:rgba(255,255,255,.75)}",
"#pk3 .shareall{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
"#pk3 .card2{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:8px}",
"#pk3 .card2 h3{margin:0;font:800 15px var(--fd)}#pk3 .card2 p{margin:0;font-size:12.5px;color:var(--ink2)}",
"#pk3 .k3msg{white-space:pre-wrap;background:var(--creams);border-radius:10px;padding:10px 12px;font-size:12.5px;user-select:all;-webkit-user-select:all}",
"#pk3 .okm{font-size:12px;font-weight:700;color:var(--ok);min-height:1em}",
"#pk3 .k3empty{text-align:center;color:var(--ink2);font-size:13px;padding:28px 0}",
"#pk3 .fxf{display:flex;flex-direction:column;gap:6px;margin-top:10px;background:#F3FBF6;border:1px solid #CDE9D7;border-radius:12px;padding:10px 12px}",
"#pk3 .fxf .k3fl{font:800 12.5px var(--fd)}#pk3 .fxf .k3fl b{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--ok);color:#fff;font-size:11px;margin-right:5px}",
"#pk3 .fxf input{font:500 16px 'Noto Sans JP',sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;width:100%;background:#fff}",
"#pk3 .k3toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:var(--ink);color:#fff;font-size:13px;font-weight:700;border-radius:99px;padding:10px 16px;box-shadow:0 6px 20px rgba(0,0,0,.2);max-width:90vw;text-align:center}",
"#pk3m{position:fixed;inset:0;z-index:10000;background:rgba(20,40,70,.5);display:flex;align-items:flex-end;justify-content:center;font-family:'Noto Sans JP',sans-serif;animation:pk3f .2s ease}",
"#pk3m .k3sh{position:relative;width:100%;max-width:440px;background:#F2F8FE;border-radius:24px 24px 0 0;padding:0 0 18px;overflow:hidden;animation:pk3u .28s cubic-bezier(.2,.8,.2,1);max-height:92vh;overflow-y:auto}",
"#pk3m .k3top{background:radial-gradient(120% 100% at 50% 0%,#6BB4F5,#1D5BAF);color:#fff;text-align:center;padding:22px 18px 16px;position:relative}",
"#pk3m .k3top img{width:84px;height:auto;display:block;margin:0 auto 4px;animation:pk3b 2.4s ease-in-out infinite}",
"#pk3m .k3ey{font:700 10.5px 'M PLUS Rounded 1c',sans-serif;letter-spacing:.2em;color:#FFC94D}",
"#pk3m h3{margin:4px 0 4px;font:800 19px/1.4 'M PLUS Rounded 1c',sans-serif}#pk3m .k3top p{margin:0;font-size:12.5px;color:rgba(255,255,255,.85)}",
"#pk3m .k3big{margin:12px auto 0;display:inline-block;background:rgba(255,255,255,.08);border:1px solid rgba(255,229,138,.8);border-radius:14px;padding:8px 16px}",
"#pk3m .k3big small{display:block;font-size:11px;color:#FFE58A}#pk3m .k3big b{font:800 26px 'M PLUS Rounded 1c',sans-serif;color:#fff}#pk3m .k3big b span{font-size:13px}",
"#pk3m .k3bd{padding:14px 18px 0;display:flex;flex-direction:column;gap:10px;color:#1B2733}",
"#pk3m ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}",
"#pk3m li{display:flex;gap:8px;align-items:flex-start;background:#fff;border:1px solid #D6E6F5;border-radius:12px;padding:9px 12px;font-size:13px;font-weight:700}",
"#pk3m li i{font-style:normal;flex:0 0 auto}",
"#pk3m .cmp{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px}#pk3m .cmp div{border-radius:12px;padding:8px 10px;text-align:center;background:#fff;border:1px solid #D6E6F5}",
"#pk3m .cmp div.k3c{border:2px solid #FFC94D;background:#FFFCEB}#pk3m .cmp b{display:block;font:800 15px 'M PLUS Rounded 1c',sans-serif;color:#2F7BD6}",
"#pk3m .k3nt{font-size:11px;color:#56677A;margin:0;text-align:center}",
"#pk3m .k3go{display:block;text-align:center;text-decoration:none;background:linear-gradient(180deg,#4A93E6,#2F7BD6);color:#fff;border-radius:14px;padding:14px;font:800 15px 'M PLUS Rounded 1c',sans-serif;box-shadow:0 4px 0 #1D5BAF}",
"#pk3m .k3no{display:block;width:100%;background:transparent;border:0;color:#56677A;font-size:12.5px;font-weight:700;padding:6px;cursor:pointer;font-family:inherit}",
"#pk3m .k3x{position:absolute;right:12px;top:10px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:16px;cursor:pointer}",
"@keyframes pk3f{from{opacity:0}}@keyframes pk3u{from{transform:translateY(40px);opacity:.4}}@keyframes pk3b{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}",
"#pk3 .k3hero{padding:22px 18px 46px}#pk3 .k3hero h1{font-size:26px}",
"#pk3 .k3stats{max-width:612px;margin:-34px 14px 0;position:relative;z-index:1;background:#fff;border-radius:18px;box-shadow:0 6px 18px rgba(30,90,170,.12);padding:4px;gap:0}",
"#pk3 .k3stats .k3st{border:0;border-radius:0;padding:10px 4px}#pk3 .k3stats .k3st+.k3st{border-left:1px solid var(--line)}#pk3 .k3stats .k3st span{font-size:10.5px}",
"#pk3 .k3how{display:flex;align-items:center;justify-content:space-between;gap:4px;background:#fff;border-radius:14px;padding:8px 10px;border:1px solid var(--line)}",
"#pk3 .k3how div{flex:1;text-align:center;font-size:11.5px;font-weight:700;line-height:1.35}#pk3 .k3how b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--bur);color:#fff;font:800 11px var(--fd);margin-right:3px}#pk3 .k3how i{font-style:normal;color:var(--ink2)}",
"#pk3 .k3th{font:800 16px var(--fd);margin:2px 2px 8px}",
"#pk3 .tg2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
"#pk3 .k3tile{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:16px;background:var(--cs);padding:12px 4px 10px;cursor:pointer;font-family:inherit;color:var(--ink);box-shadow:inset 0 -3px 0 rgba(0,0,0,.05)}",
"#pk3 .k3tile .k3ti{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:21px;box-shadow:0 2px 0 rgba(0,0,0,.06);margin-bottom:3px}",
"#pk3 .k3tile b{font:800 11.5px/1.3 var(--fd);word-break:keep-all;color:var(--c);text-align:center;min-height:2.6em;display:flex;align-items:center}",
"#pk3 .k3tile small{font-size:10.5px;font-weight:700;color:var(--ink2)}#pk3 .k3tile em{font-style:normal;font:800 11px var(--fd);color:#fff;background:var(--c);border-radius:99px;padding:1px 8px;margin-top:3px}",
"#pk3 details.k3notice{padding:10px 14px}#pk3 details.k3notice summary{cursor:pointer;font:800 13px var(--fd);color:var(--ink)}#pk3 details.k3notice ul{margin-top:8px}",
"#pk3 .k3band{display:flex;align-items:center;gap:10px;background:#fff;color:var(--ink);border:1.5px solid #CFE2F8;border-radius:18px;padding:12px 14px;box-shadow:none}",
"#pk3 .k3band .k3bi{color:var(--c);flex:0 0 auto;width:42px;height:42px;border-radius:50%;background:var(--cs);display:grid;place-items:center;font-size:22px}",
"#pk3 .k3band div{flex:1;min-width:0}#pk3 .k3band h2{margin:0;font:800 17px/1.3 var(--fd);color:var(--c)}#pk3 .k3band p{margin:2px 0 0;font-size:11.5px;line-height:1.45;color:var(--ink2)}",
"#pk3 .k3band .k3bc{flex:0 0 auto;text-align:center;color:var(--c);background:var(--cs);border-radius:12px;padding:4px 8px;font-size:11px;font-weight:700;line-height:1.25}#pk3 .k3band .k3bc b{font:800 18px var(--fd)}#pk3 .k3band .k3bc small{display:block;font-size:10px}",
"#pk3 .pc{border:0;border-left:5px solid var(--c);border-radius:16px;padding:12px 12px 12px 12px;box-shadow:0 2px 10px rgba(30,90,170,.08)}",
"#pk3 .pc .k3ph{align-items:center}#pk3 .pc .k3ic{flex:0 0 auto;width:40px;height:40px;border-radius:12px;background:var(--cs);display:grid;place-items:center;font-size:20px}",
"#pk3 .pc .k3nm{flex:1;min-width:0}#pk3 .pc h4{font-size:15px}#pk3 .pc .k3of{font-size:11px}",
"#pk3 .k3tl{display:flex;flex-wrap:wrap;gap:4px}#pk3 .k3tl:empty{display:none}#pk3 .k3tl em{font-style:normal;font-size:10px;font-weight:800;border-radius:5px;padding:0 6px;line-height:1.7;margin-bottom:2px}",
"#pk3 .k3tl .k3mo{background:var(--bur);color:#fff}#pk3 .k3tl .k3hot{background:#FF8A00;color:#fff}#pk3 .k3tl .k3nw{background:var(--goldd);color:#fff}#pk3 .k3tl .k3mp{background:#FFEADB;color:#B4470F}",
"#pk3 .k3money{margin-top:10px;display:flex;align-items:baseline;justify-content:space-between;gap:8px;background:var(--cs);border-radius:12px;padding:8px 12px}",
"#pk3 .k3money small{font-size:11px;font-weight:700;color:var(--ink2);flex:0 0 auto}#pk3 .k3money b{font:800 20px/1.25 var(--fd);color:var(--c);text-align:right}",
"#pk3 .k3kc{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}#pk3 .k3kc span{font-size:11px;font-weight:700;background:#F2F5F9;border-radius:99px;padding:3px 9px;color:var(--ink)}",
"#pk3 .k3kc .k3fr{background:var(--oks);color:var(--ok)}#pk3 .k3kc .k3py{background:#FDECEA;color:#A23A2E}",
"#pk3 .btns{grid-template-columns:1fr 1fr;margin-top:10px}#pk3 .btns.k3one{grid-template-columns:1fr}",
"#pk3 .b-more{background:#fff;border:1.5px solid var(--c);color:var(--c);font-size:13px}#pk3 .pc .b-go{background:var(--c)}",
"#pk3 .k3more{margin-top:4px}#pk3 .sub2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}",
"#pk3 .pc .k3dk{position:absolute;right:10px;top:-8px;background:var(--ok);color:#fff;font-size:10.5px;font-weight:800;border-radius:99px;padding:1px 9px}",
"#pk3 .pc.k3lk .lkbox{margin-top:10px;padding:9px 12px}#pk3 .lkbox i{margin-left:auto;font-style:normal;font-weight:800;color:var(--bur)}",
"#pk3 .lkbox .lki{width:30px;height:30px;font-size:14px}",
"#pk3 .k3sec{gap:12px}",
"#pk3 .k3lnc{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;background:#fff;border:1.5px solid #BFE9CF;border-radius:16px;padding:10px 12px}",
"#pk3 .k3lnc .k3lb{width:34px;height:34px;border-radius:50%;background:#E6F8EE;display:grid;place-items:center;font-size:17px}",
"#pk3 .k3lnc b{display:block;font:800 13.5px/1.35 var(--fd)}#pk3 .k3lnc small{display:block;font-size:11.5px;color:var(--ink2);line-height:1.4}",
"#pk3 .k3lnc .k3btn{grid-column:1/-1;padding:10px;font-size:14px}",
"#pk3 .k3lnc.k3big{background:linear-gradient(180deg,#F1FBF5,#fff);border-width:2px}#pk3 .k3lnc.k3big b{font-size:15px}",
"#pk3 #pk3-pick{scroll-margin-top:130px}",
"#pk3 .pk-q,#pk3 .pk-one{background:#fff;border-radius:22px;padding:16px;box-shadow:0 6px 20px rgba(30,90,170,.12);border:2px solid #CFE2F8}",
"#pk3 .pq-top,#pk3 .po-top{display:flex;align-items:center;justify-content:space-between}",
"#pk3 .pq-ey{font:800 11.5px var(--fd);color:#fff;background:#FF8A00;border-radius:99px;padding:3px 10px}",
"#pk3 .pq-dots{display:flex;gap:5px}#pk3 .pq-dots i{width:8px;height:8px;border-radius:50%;background:var(--line)}#pk3 .pq-dots i.on{background:var(--bur)}",
"#pk3 .pk-q h2{font:800 20px/1.4 var(--fd);margin:12px 0 4px}#pk3 .pk-q p{margin:0 0 4px;font-size:13px;color:var(--ink2)}",
"#pk3 .pq-o{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#pk3 .pq-o.g4{grid-template-columns:1fr 1fr}",
"#pk3 .pq-o button{border:2px solid var(--line);background:var(--creams);border-radius:16px;padding:16px 8px;font:800 16px var(--fd);color:var(--ink);cursor:pointer}",
"#pk3 .pq-o button:active{background:var(--bur);color:#fff}",
"#pk3 .pq-skip{display:block;margin:10px auto 0;background:none;border:0;color:var(--ink2);font:700 12px 'Noto Sans JP',sans-serif;cursor:pointer;text-decoration:underline}",
"#pk3 .po-re{background:none;border:0;color:var(--ink2);font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer}",
"#pk3 .po-h{display:flex;align-items:center;gap:12px;margin-top:12px}#pk3 .po-h .k3ic{flex:0 0 auto;width:54px;height:54px;border-radius:16px;background:var(--cs);display:grid;place-items:center;font-size:28px}",
"#pk3 .po-h h2{margin:0;font:800 19px/1.35 var(--fd)}#pk3 .po-h small{font-size:12px;color:var(--ink2)}",
"#pk3 .po-amt{margin-top:12px;background:var(--cs);border-radius:16px;padding:12px;text-align:center}#pk3 .po-amt small{display:block;font-size:12px;font-weight:700;color:var(--ink2)}#pk3 .po-amt b{font:800 28px/1.2 var(--fd);color:var(--c)}",
"#pk3 .pk-one .k3kc{justify-content:center}",
"#pk3 .po-b{display:grid;grid-template-columns:1fr;gap:8px;margin-top:12px}",
"#pk3 .b-big{background:linear-gradient(180deg,#FFB347,#FF8A00);color:#fff;font-size:17px;padding:15px;box-shadow:0 4px 0 #D96F00}",
"#pk3 .po-b .b-go,#pk3 .po-b .b-mp,#pk3 .po-b .b-line{font-size:16px;padding:14px}",
"#pk3 .po-left{text-align:center;font-size:12px;color:var(--ink2);margin:8px 0 0}",
"#pk3 .mine2{background:#fff;border-radius:18px;padding:14px;box-shadow:0 2px 10px rgba(30,90,170,.08)}",
"#pk3 .k3mh{display:flex;flex-direction:column;gap:2px}#pk3 .k3mh b{font:800 15px var(--fd)}#pk3 .k3mh span{font-size:12px;color:var(--ink2)}#pk3 .k3mh em{font-style:normal;font-weight:800;color:var(--ok)}",
"#pk3 .k3due{margin-top:8px;background:#FFE9EF;color:#B0244E;border-radius:12px;padding:8px 12px;font-size:12.5px;font-weight:700}#pk3 .k3due em{font-style:normal;margin-left:4px;background:#E0456B;color:#fff;border-radius:99px;padding:0 8px}",
"#pk3 .k3trk{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}",
"#pk3 .k3trk li{border:1px solid var(--line);border-radius:14px;padding:10px 12px}#pk3 .k3tn b{display:block;font:800 14px var(--fd)}#pk3 .k3tn small{font-size:11.5px;color:var(--ink2)}",
"#pk3 .k3stp{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px}",
"#pk3 .k3stp button{border:0;background:#EEF2F7;color:var(--ink2);border-radius:99px;padding:6px 0;font:800 12px var(--fd);cursor:pointer}",
"#pk3 .k3stp button.on{background:var(--bur);color:#fff}#pk3 .k3stp button.on:last-child{background:var(--ok)}",
"#pk3 .k3mon{background:#fff;border:2px solid #06C755;border-radius:22px;padding:16px;box-shadow:0 6px 20px rgba(30,90,170,.12);--c:#2F7BD6;--cs:#EAF3FD}#pk3 .k3mon h2{font:800 20px/1.4 var(--fd);margin:12px 0 4px}#pk3 .k3mon>p{margin:0 0 10px;font-size:13px;color:var(--ink2)}",
"#pk3 .k3mb{margin-top:12px;font-size:17px;padding:15px;box-shadow:0 4px 0 #04A044}#pk3 .k3mon .lkbox{margin-top:12px;border-radius:12px;background:#E8F2FD;padding:12px;display:flex;align-items:center;gap:10px;cursor:pointer;border:1.5px dashed var(--gold)}#pk3 .k3mon details.k3gd{margin-top:12px}",
"#pk3 .k3ms{background:var(--cs);border-radius:16px;padding:12px;text-align:center;margin:0 0 10px}#pk3 .k3ms small,#pk3 .k3ms span{display:block;font-size:12px;font-weight:700;color:var(--ink2)}#pk3 .k3ms b{display:block;font:800 25px/1.35 var(--fd);color:var(--c)}",
"#pk3cov{--sky:#2F7BD6;--skyd:#1D5BAF;--ink:#1B2733;--ink2:#56677A;--fd:'M PLUS Rounded 1c','Noto Sans JP',sans-serif;position:fixed;inset:0;z-index:9999;overflow:auto;-webkit-overflow-scrolling:touch;cursor:pointer;display:flex;flex-direction:column;background:linear-gradient(180deg,#BFE3FB 0%,#F2F8FE 55%,#CFEBC4 100%);padding:calc(66px + env(safe-area-inset-top,0px)) 16px calc(24px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font-family:'Noto Sans JP',sans-serif;color:var(--ink)}#pk3cov *{box-sizing:border-box}",
"#pk3cov #pk3cov-in{width:100%;max-width:440px;margin:auto;background:#fff;border:1.5px solid #D6E6F5;border-radius:26px;padding:24px 18px 14px;display:flex;flex-direction:column;gap:15px;text-align:center;box-shadow:0 10px 30px rgba(30,90,170,.16)}#pk3cov .pop{animation:pk3pop .35s ease-out}@keyframes pk3pop{0%{transform:scale(.94);opacity:0}60%{transform:scale(1.02);opacity:1}100%{transform:scale(1)}}@keyframes pk3pulse{50%{transform:scale(1.03)}}",
"#pk3cov .tch{display:flex;justify-content:center;align-items:flex-end;gap:4px;margin:-6px 0 -4px}#pk3cov .tch img{display:block;height:112px;width:auto;max-width:46%;object-fit:contain}#pk3cov .tch.big img{height:150px;max-width:90%}#pk3cov .tk{font:800 14px/1.5 var(--fd);color:var(--sky);letter-spacing:.04em}#pk3cov .th{font:800 24px/1.5 var(--fd)}",
"#pk3cov .tn i{display:block;font:800 18px var(--fd);color:var(--ink2)}#pk3cov .tn b{font:800 34px/1.2 var(--fd);color:var(--sky);font-variant-numeric:tabular-nums;white-space:nowrap}#pk3cov .tn small{font-size:20px;margin-left:3px}#pk3cov .ts{font:800 18px var(--fd);margin-top:-8px}#pk3cov .tc{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}#pk3cov .tc span{background:#E8F2FD;font:700 13px var(--fd);border-radius:999px;padding:6px 12px}",
"#pk3cov .tr,#pk3cov .tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;text-align:left}#pk3cov .tr li{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0;background:#F2F8FE;border-radius:12px;padding:11px 12px;font-size:13px;font-weight:700;line-height:1.4}#pk3cov .tr b{flex:0 0 auto;color:var(--sky);font:800 13px var(--fd)}#pk3cov .tl li{display:flex;gap:10px;align-items:center;margin:0;background:#F2F8FE;border-radius:14px;padding:12px;font-size:15px;font-weight:700;line-height:1.5}#pk3cov .tl b{flex:none;width:28px;height:28px;border-radius:50%;background:var(--sky);color:#fff;font:800 14px/28px var(--fd);text-align:center}",
"#pk3cov p{margin:0;font-size:14px;line-height:1.8;color:var(--ink2)}#pk3cov .td{display:flex;justify-content:center;gap:6px}#pk3cov .td i{width:8px;height:8px;border-radius:99px;background:#D6E6F5}#pk3cov .td i.on{background:var(--sky);width:20px}#pk3cov .tg{width:100%;min-height:58px;border:0;border-radius:16px;background:var(--sky);color:#fff;font:800 18px var(--fd);box-shadow:0 4px 0 var(--skyd);cursor:pointer;animation:pk3pulse 1.8s ease-in-out infinite}#pk3cov .tsk{border:0;background:none;color:var(--ink2);font-size:13.5px;font-weight:700;text-decoration:underline;min-height:44px;margin-top:-6px;cursor:pointer}",
"#pk3cov .tsk2{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:16px;min-height:42px;padding:0 16px;border:2px solid var(--sky);border-radius:999px;background:#fff;color:var(--sky);font:800 14px var(--fd);cursor:pointer}@media (prefers-reduced-motion:reduce){#pk3cov *{animation:none!important}}",
"@media (max-width:380px),(max-height:660px){#pk3cov{padding-top:calc(60px + env(safe-area-inset-top,0px))}#pk3cov #pk3cov-in{padding:16px 14px 8px;gap:10px}#pk3cov .tch img{height:72px}#pk3cov .tch.big img{height:96px}#pk3cov .th{font-size:21px}#pk3cov .tn b{font-size:29px}#pk3cov .tr li{padding:8px 10px;font-size:12.5px}#pk3cov .tr b{font-size:12.5px}#pk3cov .tl li{padding:8px 10px;font-size:14px}#pk3cov p{line-height:1.6}}",
"#pk3 .k3mon .k3ms b{white-space:nowrap}@media (max-width:380px){#pk3 .k3mon .k3ms b{font-size:22px}}",
"#pk3cov .tgl{display:flex;align-items:center;justify-content:center;background:#06C755;box-shadow:0 4px 0 #04A044;text-decoration:none}",
"#pk3 .k3owl{background:#fff;border:2px solid var(--bur);border-radius:22px;padding:16px;box-shadow:0 6px 20px rgba(30,90,170,.12)}#pk3 .k3owl .ow{display:flex;align-items:center;gap:12px}#pk3 .k3owl .ow img{width:84px;height:auto;flex:none}#pk3 .k3owl h2{font:800 20px/1.4 var(--fd);margin:10px 0 0}#pk3 .k3owl p{margin:10px 0 0;font-size:13.5px;line-height:1.7;color:var(--ink2)}#pk3 .k3owl.ok{display:flex;justify-content:space-between;align-items:center;border-width:1.5px;border-color:var(--line);box-shadow:none;padding:10px 16px;font-size:13.5px}#pk3 .k3owl.ok b{color:var(--ok)}#pk3 .k3owl.ok a{color:var(--bur);font-weight:700;min-height:40px;display:flex;align-items:center}",
"#pk3 .k3mx{list-style:none;margin:8px 0 0;padding:0}#pk3 .k3mx li{margin:0;padding:11px 0;border-bottom:1px dashed var(--line)}#pk3 .k3mx li div{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:800 14px/1.45 var(--fd)}#pk3 .k3mx b{flex:0 0 auto;color:var(--bur);font-size:13px}#pk3 .k3mx p{margin:3px 0 0;font-size:13px;line-height:1.6}#pk3 .k3mx small{display:block;margin-top:2px;font-size:12px;color:var(--ink2)}",
"#pk3 .k3mon .k3mn{margin:10px 0 0;font-size:12px;line-height:1.7;color:var(--ink2)}#pk3 .k3tour{display:block;width:100%;margin-top:12px;min-height:48px;border-radius:14px;border:2px solid var(--bur);background:#fff;color:var(--bur);font:800 15px var(--fd);cursor:pointer}",
"#pk3 .mhint{margin:8px 0 0;font-size:11px;color:var(--ink2);text-align:center}",
"#pk3 details.k3why{background:#fff;border-radius:16px;padding:10px 14px;border:1px solid var(--line)}#pk3 details.k3why summary{cursor:pointer;font:800 13.5px var(--fd);color:var(--bur)}",
"#pk3 .k3wf{display:flex;align-items:center;justify-content:space-between;gap:2px;margin:12px 0 8px}#pk3 .k3wf div{flex:1;text-align:center;background:var(--creams);border-radius:12px;padding:8px 2px}",
"#pk3 .k3wf span{display:block;font-size:22px}#pk3 .k3wf b{display:block;font:800 11.5px var(--fd)}#pk3 .k3wf small{font-size:10px;color:var(--ink2)}#pk3 .k3wf i{font-style:normal;font-size:9.5px;font-weight:700;color:var(--bur);writing-mode:horizontal-tb;max-width:3.6em;text-align:center;line-height:1.3}",
"#pk3 details.k3why p{margin:0;font-size:12.5px;color:var(--ink2)}",
"#pk3 .k3yl{margin:12px 0 6px;font:800 13px var(--fd);color:var(--c)}",
"#pk3 ol.k3sp{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}",
"#pk3 ol.k3sp li{display:flex;align-items:center;gap:10px;background:var(--cs);border-radius:12px;padding:9px 12px;font-size:14px;font-weight:700;line-height:1.45}",
"#pk3 ol.k3sp b{flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:800 12px var(--fd)}",
"#pk3 .nt2{margin-top:8px;background:#FFF7D6;border-radius:12px;padding:9px 12px;font-size:13px;font-weight:700;color:#8A5A00;line-height:1.5}",
"#pk3 details.k3gd{background:transparent;padding:4px 2px}#pk3 details.k3gd summary{font-size:12px;color:var(--ink2)}",
"@media (prefers-reduced-motion:reduce){#pk3m,#pk3m .k3sh,#pk3m .k3top img{animation:none}}"
].join("\n");

/* ===== 表示用の部品 ===== */
var MONTHLY_TXT="15,000〜20,000";
function tags(it){
  var t=[];
  if(it.mo)t.push('<span class="k3tg k3mo">毎月</span>');else t.push('<span class="k3tg k3one">1回</span>');
  if(it.hot)t.push('<span class="k3tg k3hot">'+esc(it.hot)+'</span>');
  if(newOf(it))t.push('<span class="k3tg k3nw">NEW '+esc(newOf(it).d)+'</span>');
  if(it.mp)t.push('<span class="k3tg k3mp">モッピー経由</span>');else if(it.r==="of")t.push('<span class="k3tg">招待コード・公式</span>');else if(it.r==="ts")t.push('<span class="k3tg">専用フォーム</span>');else if(it.r==="line"||it.r==="kc")t.push('<span class="k3tg">公式LINEから</span>');
  t.push(it.m==="0円"?'<span class="k3tg k3free">お金いらない</span>':'<span class="k3tg k3pay">最初に '+esc(it.m)+'</span>');
  if(it.e===4)t.push('<span class="k3tg">外出あり</span>');
  return '<div class="k3tags">'+t.join("")+'</div>';
}
function newOf(it){for(var i=0;i<NEWS.length;i++)if(NEWS[i].id===it.id)return NEWS[i];return null}
function goBtn(it){
  if(it.links)return '<div class="k3links">'+it.links.map(function(l){return '<a href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+' ›</a>'}).join("")+'</div>';
  if(it.fx)return "";
  var cls=it.mp?"b-mp":(it.r==="line"||it.r==="kc")?"b-line":"b-go";
  var lb=it.mp?"モッピーで申込":it.r==="kc"?"LINEで相談":it.r==="line"?"LINEで申込":"申し込む";
  return '<a class="k3btn '+cls+'" href="'+esc(it.u)+'" target="_blank" rel="noopener">'+lb+'</a>';
}
function card(it){
  var dn=stOf(it.id)>0,C=catOf(it),op=!!OPEN[it.id],lk=isLocked(it);
  var st=' style="--c:'+C.c+';--cs:'+C.cs+'"';
  var chips='<div class="k3kc"><span>⏱ '+esc(EZ[it.e]||"")+'</span>'+(it.m==="0円"?'<span class="k3fr">💰 お金いらない</span>':'<span class="k3py">💴 '+esc(it.m)+'</span>')+'<span>📅 '+esc(it.w)+'</span></div>';
  var head='<div class="k3ph"><span class="k3ic">'+C.ic+'</span><div class="k3nm"><div class="k3tl">'+(it.mo?'<em class="k3mo">毎月</em>':'')+(it.hot?'<em class="k3hot">'+esc(it.hot)+'</em>':'')+(newOf(it)?'<em class="k3nw">NEW</em>':'')+(it.mp?'<em class="k3mp">モッピー</em>':'')+'</div><h4>'+esc(hd(it))+'</h4><div class="k3of">'+esc(sub(it))+'</div></div></div>'+
    '<div class="k3money"><small>もらえる額</small><b>'+esc(it.a)+'</b></div>';
  if(lk){
    return '<article class="pc k3lk" id="pk3-'+it.id+'"'+st+'>'+head+
      '<div class="lkbox" data-up="1" role="button" tabindex="0"><span class="lki">🔒</span><div><b>コンプリートで見られます</b><span>やること・条件・申込先が開きます</span></div><i>›</i></div></article>';
  }
  var steps='<ol class="k3sp">'+(it.ss||[]).map(function(x,j){return '<li><b>'+(j+1)+'</b><span>'+esc(x)+'</span></li>'}).join("")+'</ol>';
  var note=it.nt?'<div class="nt2">⚠️ '+esc(it.nt)+'</div>':"";
  var gd=it.g?'<details class="k3gd"><summary>もっとくわしく</summary><ol>'+it.g.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+'</ol></details>':"";
  var go=goBtn(it);
  var body=op?'<div class="k3more"><p class="k3yl">やること</p>'+steps+note+gd+(it.fx?fxFlow():"")+(it.links?go:"")+
    '<div class="sub2"><button type="button" class="k3btn b-ok" data-done="'+it.id+'" aria-pressed="'+dn+'">'+(dn?"✓ "+SN[stOf(it.id)]:"申し込んだら押す")+'</button><button type="button" class="k3btn b-sh" data-share="'+it.id+'">友だちにシェア</button></div></div>':"";
  var main=(it.links||it.fx)?"":go;
  return '<article class="pc'+(dn?" done":"")+(op?" op":"")+'" id="pk3-'+it.id+'"'+st+'>'+(dn?'<span class="k3dk">✓ '+SN[stOf(it.id)]+'</span>':'')+head+chips+
    '<div class="btns'+(main?"":" k3one")+'"><button type="button" class="k3btn b-more" data-open="'+it.id+'" aria-expanded="'+op+'">'+(op?"とじる ▲":"くわしく見る ▼")+'</button>'+main+'</div>'+body+'</article>';
}
function fxFlow(){
  return '<div class="fxf"><span class="k3fl"><b>1</b>フルネームを入れる</span><input class="fxname" type="text" autocomplete="name" placeholder="例：山田 花子（名字と名前）" value="'+esc(FXN)+'" aria-label="フルネーム">'+
  '<span class="k3fl"><b>2</b>このメッセージをコピー</span><div class="k3msg fxmsg">'+br(fxTpl())+'</div>'+
  '<button type="button" class="k3btn b-go" data-fxcopy="1">メッセージをコピーする</button><span class="okm fxok" aria-live="polite"></span>'+
  '<span class="k3fl"><b>3</b>LINEを追加して、貼り付けて送る</span><a class="k3btn b-line" href="'+FX_LINE+'" target="_blank" rel="noopener" data-fxgo="1">LINEを追加する</a></div>';
}
function fxTpl(){return "初めまして！\n"+(FXN||"◯◯")+"です！\nおかねの図書館のサイトからFXの件でご連絡しました！\n\n宜しくお願い致します🙇"}

/* ===== シェア文 ===== */
function shareText(it){
  return "【ポイ活】"+hd(it)+"\n"+
    "もらえる額："+it.a+"（目安）\n"+
    "やること："+(it.ss||[]).join("→")+"\n"+
    "最初のお金："+it.m+"\n"+
    "受け取り："+it.w+"\n"+
    (it.nt?"注意："+it.nt+"\n":"")+
    "\nやり方と申込先は、おかねの図書館のポイ活ページにまとめています\n▼公式LINE\n"+LINE_PAGE;
}
function newsList(){
  var a=[];NEWS.forEach(function(n){var it=byId(n.id);if(it)a.push(it)});
  ITEMS.forEach(function(it){if(it.hot&&a.indexOf(it)<0)a.push(it)});
  return a;
}
function shareAllText(){
  var a=newsList().slice(0,8);
  return "【今入っているポイ活】\n\n"+a.map(function(it){return "・"+hd(it)+"\n　→ "+it.a+(it.hot?"（"+it.hot+"）":"")}).join("\n")+
    "\n\n金額は目安です。やり方と申込先は、おかねの図書館のポイ活ページにまとめています\n▼公式LINE\n"+LINE_PAGE;
}
function lineShare(t){return "https://line.me/R/share?text="+encodeURIComponent(t)}
function copy(t,ok,msg){
  var done=function(){if(ok)ok.textContent=msg||"コピーしました"};
  var fb=function(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){if(ok)ok.textContent="コピーできませんでした。長押しでコピーしてください"}ta.remove()};
  try{navigator.clipboard.writeText(t).then(done,fb)}catch(e){fb()}
}

/* ===== 画面 ===== */
function totals(){
  var one=0,n=0;ITEMS.forEach(function(it){n++;if(!it.mo)one+=it.v});
  return {n:n,one:one};
}
function counts(){var c={};CATS.forEach(function(k){c[k.k]=0});ITEMS.forEach(function(it){c[it.cat]++});return c}
function match(it){
  if(FIL==="new"&&newsList().indexOf(it)<0)return false;
  if(FIL==="ok"&&isLocked(it))return false;
  if(FIL!=="all"&&FIL!=="new"&&FIL!=="ok"&&it.cat!==FIL)return false;
  if(!Q)return true;
  var s=[it.n,it.o,it.title,(it.ss||[]).join(" "),it.nt,it.a,(it.who||[]).join(" "),it.mp?"モッピー":""].join(" ").toLowerCase();
  return Q.toLowerCase().split(/\s+/).every(function(w){return s.indexOf(w)>=0});
}
function renderChips(){
  var c=counts(),nl=newsList().length,h='';
  h+='<button type="button" class="k3chip" data-f="all" aria-pressed="'+(FIL==="all")+'">すべて<i>'+ITEMS.length+'</i></button>';
  if(nl)h+='<button type="button" class="k3chip k3new" data-f="new" aria-pressed="'+(FIL==="new")+'">★ 新着・注目<i>'+nl+'</i></button>';
  if(PLAN===false){var ok=ITEMS.filter(function(x){return x.free}).length;h+='<button type="button" class="k3chip" data-f="ok" aria-pressed="'+(FIL==="ok")+'">今のプランで使える<i>'+ok+'</i></button>';}
  CATS.forEach(function(k){h+='<button type="button" class="k3chip" data-f="'+k.k+'" aria-pressed="'+(FIL===k.k)+'">'+k.ic+' '+esc(k.t)+'<i>'+c[k.k]+'</i></button>'});
  document.getElementById("pk3-chips").innerHTML=h;
}
function renderMine(){
  var el=document.getElementById("pk3-mine"),ids=Object.keys(D).filter(function(id){return byId(id)});
  if(!ids.length){el.innerHTML="";el.style.display="none";return}
  el.style.display="";
  var got=0,wait=0;ids.forEach(function(id){var it=byId(id);if(stOf(id)===3)got+=it.v;else wait+=it.v});
  ids.sort(function(a,b){return stOf(a)-stOf(b)});
  var warn=ids.map(function(id){var it=byId(id),d=stOf(id)<3?dueOf(it):null;return d&&d.left<=5?'<div class="k3due">⏰ <b>'+esc(d.date)+'</b>までに「'+esc(d.t)+'」（'+esc(hd(it))+'）'+(d.left<=0?'<em>今日まで！</em>':'<em>あと'+d.left+'日</em>')+'</div>':""}).join("");
  el.innerHTML='<div class="k3mh"><b>あなたの進み具合</b><span>もらえた <em>'+yen(got)+'円</em> ・ 待っている '+yen(wait)+'円</span></div>'+warn+
   '<ul class="k3trk">'+ids.map(function(id){var it=byId(id),n=stOf(id),d=n<3?dueOf(it):null;
     return '<li><div class="k3tn"><b>'+esc(hd(it))+'</b><small>'+esc(it.a)+(d?' ・ '+esc(d.date)+'までに'+esc(d.t):'')+'</small></div><div class="k3stp">'+
       [1,2,3].map(function(k){return '<button type="button" data-st="'+id+'" data-n="'+k+'" class="'+(n>=k?"on":"")+'">'+["","申込","待ち","もらえた"][k]+'</button>'}).join("")+'</div></li>'}).join("")+'</ul>'+
   '<p class="mhint">「待ち」「もらえた」は、押すと進みます</p>';
}
function lineCard(big){
  var on=false;try{on=localStorage.getItem("pk3-lineadd")==="1"}catch(e){}
  return '<div class="k3lnc'+(big?" k3big":"")+'"><span class="k3lb">🔔</span><div><b>'+(on?"新しい案件は、LINEに届きます":"新しい案件が入ったら、LINEで受け取る")+'</b><small>'+(on?"まだ追加していなければ、下のボタンから":"公式LINEを追加すると、入ってきた案件をすぐお知らせします")+'</small></div>'+
   '<a class="k3btn b-line" href="'+LN_OFFICIAL+'" target="_blank" rel="noopener" data-lineadd="1">'+(on?"LINEを開く":"LINEを追加して受け取る")+'</a></div>';
}
function renderNew(){
  var a=newsList(),el=document.getElementById("pk3-new");
  if(!a.length){el.innerHTML="";return}
  el.innerHTML='<div class="sec-h"><div><h2>★ 新着・注目の案件</h2><p>新しく入った案件と、今だけ金額が高い案件。オープンチャットやLINEで友だちにも送れます</p></div><span class="k3cnt">'+a.length+'件</span></div>'+
    lineCard(true)+'<div class="newr">'+a.map(function(it){var nw=newOf(it);return '<button type="button" class="nc" data-jump="'+it.id+'"><span class="k3nt">'+(nw?'<i>NEW</i>'+esc(nw.d)+(nw.note?" "+esc(nw.note):""):'<i>'+esc(it.hot)+'</i>今が高い')+(isLocked(it)?" ・🔒":"")+'</span><b>'+esc(hd(it))+'</b><span class="k3na">'+esc(it.a)+'</span><small>'+esc(EZ[it.e])+" ・ 最初に "+esc(it.m)+'</small></button>'}).join("")+'</div>'+
    '<div class="shareall"><a class="k3btn b-line" href="'+lineShare(shareAllText())+'" target="_blank" rel="noopener">LINEで送る</a><button type="button" class="k3btn b-sh" data-shareall="1">まとめてコピー</button></div><span class="okm" id="pk3-allok" aria-live="polite"></span>';
}
function renderList(){
  var h="",hit=0;
  CATS.forEach(function(k){
    var list=ITEMS.filter(function(it){return it.cat===k.k&&match(it)});
    if(!list.length)return;hit+=list.length;
    var tot=list.reduce(function(a,x){return a+(x.mo?0:x.v)},0);
    h+='<section class="k3sec" id="pk3s-'+k.k+'" style="--c:'+k.c+';--cs:'+k.cs+'"><div class="k3band"><span class="k3bi">'+k.ic+'</span><div><h2>'+esc(k.t)+'</h2><p>'+esc(k.s)+'</p></div><span class="k3bc"><b>'+list.length+'</b>件'+(tot?'<small>約'+yen(Math.round(tot/1000)*1000)+'円</small>':'')+'</span></div>';
    if(k.mp&&PLAN!==false)h+='<a class="mpjoin" href="'+MOPPY_JOIN+'" target="_blank" rel="noopener"><div><b>最初にモッピーに無料登録（3分）</b><span>ここの案件は、モッピーから申し込みます</span></div><em>›</em></a>';
    h+=list.map(card).join("")+'</section>';
  });
  if(!hit)h='<div class="k3empty">「'+esc(Q)+'」に合う案件はありません。<br>ことばを変えて探してみてください</div>';
  document.getElementById("pk3-list").innerHTML=h;
}
var QS=[{k:"money",q:"最初に、お金を少し入れられる？",s:"入れたお金は、ほとんど戻ってきます",o:[["yes","入れられる"],["no","入れたくない"]]},
 {k:"out",q:"外に出かけられる？",s:"展示場の見学やお店に行く案件があります",o:[["yes","出かけられる"],["no","家でやりたい"]]},
 {k:"time",q:"今日、使える時間は？",s:"",o:[["1","5分"],["2","30分"],["3","1時間"],["4","半日"]]}];
function fits(it){
  if(QA.money==="no"&&it.m!=="0円")return false;
  if(QA.out==="no"&&it.e===4)return false;
  if(QA.time&&it.e>Number(QA.time))return false;
  return true}
function pickList(){
  var a=ITEMS.filter(function(it){return !stOf(it.id)&&fits(it)&&!isLocked(it)});
  a.sort(function(x,y){return (y.mo||0)-(x.mo||0)||(x.hot?-1:0)-(y.hot?-1:0)||y.v-x.v});
  return a}
function renderPick(){
  var el=document.getElementById("pk3-pick");if(!el)return;
  var done=QA.money&&QA.out&&QA.time;
  if(!done){var i=QA.money?(QA.out?2:1):0,q=QS[i];
    el.innerHTML='<div class="pk-q"><div class="pq-top"><span class="pq-ey">あなたにぴったりの1件を出します</span><span class="pq-dots">'+QS.map(function(_,j){return '<i class="'+(j<=i?"on":"")+'"></i>'}).join("")+'</span></div>'+
      '<h2>'+esc(q.q)+'</h2>'+(q.s?'<p>'+esc(q.s)+'</p>':'')+'<div class="pq-o'+(q.o.length>2?" g4":"")+'">'+q.o.map(function(o){return '<button type="button" data-qa="'+q.k+'" data-v="'+o[0]+'">'+esc(o[1])+'</button>'}).join("")+'</div>'+
      '<button type="button" class="pq-skip" data-f="all">質問をとばして、一覧を見る</button></div>';return}
  var L=pickList().filter(function(x){return QSKIP.indexOf(x.id)<0});
  if(!L.length&&QSKIP.length){QSKIP=[];saveQ();L=pickList()}
  var anyDone=ITEMS.some(function(it){return stOf(it.id)&&fits(it)&&!isLocked(it)});var lockedFit=ITEMS.filter(function(it){return !stOf(it.id)&&fits(it)&&isLocked(it)}).length;
  if(!L.length){el.innerHTML='<div class="pk-q"><span class="pq-ey">あなたの1件</span><h2>'+(anyDone?'今の答えに合う案件は、ぜんぶやりました':'今の答えに合う案件がありません')+'</h2><p>'+(lockedFit?'コンプリートにすると、合う案件が'+lockedFit+'件あります':'時間を長くすると、ほかの案件も出てきます')+'</p><div class="pq-o">'+(lockedFit?'<button type="button" data-up="1">プランを見る</button>':'')+'<button type="button" data-qreset="1">答えなおす</button></div></div>';return}
  var it=L[0],C=catOf(it);
  var steps='<ol class="k3sp">'+(it.ss||[]).map(function(x,j){return '<li><b>'+(j+1)+'</b><span>'+esc(x)+'</span></li>'}).join("")+'</ol>';
  el.innerHTML='<div class="pk-one" style="--c:'+C.c+';--cs:'+C.cs+'"><div class="po-top"><span class="pq-ey">あなたの1件</span><button type="button" class="po-re" data-qreset="1">答えなおす</button></div>'+
    '<div class="po-h"><span class="k3ic">'+C.ic+'</span><div><h2>'+esc(hd(it))+'</h2><small>'+esc(sub(it))+'</small></div></div>'+
    '<div class="po-amt"><small>もらえる額</small><b>'+esc(it.a)+'</b></div>'+
    '<div class="k3kc"><span>⏱ '+esc(EZ[it.e]||"")+'</span>'+(it.m==="0円"?'<span class="k3fr">💰 お金いらない</span>':'<span class="k3py">💴 '+esc(it.m)+'</span>')+'<span>📅 '+esc(it.w)+'</span></div>'+
    (QDO?'<p class="k3yl">やること</p>'+steps+(it.nt?'<div class="nt2">⚠️ '+esc(it.nt)+'</div>':'')+(it.fx?fxFlow():'')+
      '<div class="po-b">'+(it.fx||it.links?'':goBtn(it))+'<button type="button" class="k3btn b-big" data-applied="'+it.id+'">✓ 申し込んだ！</button></div>'+(it.links?goBtn(it):'')+
      '<button type="button" class="pq-skip" data-qback="1">‹ もどる</button>'
     :'<div class="po-b"><button type="button" class="k3btn b-big" data-qdo="1">これをやる</button><button type="button" class="k3btn b-more" data-qnext="'+it.id+'">ほかのにする</button></div>'+
      (QSKIP.length>=3?'<button type="button" class="pq-skip" data-f="all">一覧から自分で選ぶ ›</button>':'<p class="po-left">あなたに合う案件：あと'+(L.length-1)+'件</p>'))+'</div>';
}
function renderTiles(){
  var el=document.getElementById("pk3-tiles");if(!el)return;
  el.innerHTML='<h2 class="k3th">カテゴリから選ぶ</h2><div class="tg2">'+CATS.map(function(k){
    var L=ITEMS.filter(function(x){return x.cat===k.k}),ok=L.filter(function(x){return !isLocked(x)}).length,mx=0;
    L.forEach(function(x){if(x.v>mx)mx=x.v});
    return '<button type="button" class="k3tile" data-f="'+k.k+'" style="--c:'+k.c+';--cs:'+k.cs+'"><span class="k3ti">'+k.ic+'</span><b>'+esc(k.ts||k.t)+'</b><small>'+L.length+'件'+(PLAN===false?(ok?' ・ '+ok+'件使える':' ・ 🔒'):'')+'</small><em>最大 '+yen(mx)+'円</em></button>'}).join("")+'</div>';
}
function owlOn(){try{return localStorage.getItem("pk3-lineadd")==="1"}catch(e){return false}}
function renderOwl(){
  var el=document.getElementById("pk3-owl");if(!el)return;
  el.innerHTML=owlOn()
   ?'<div class="k3owl ok"><b>✓ フクロウ館長のLINE</b><a href="'+LN_OFFICIAL+'" target="_blank" rel="noopener">開く ›</a></div>'
   :'<div class="k3owl"><div class="ow"><img src="'+CB+TCH.zen+'" alt="" onerror="this.remove()"><div><span class="pq-ey">① 最初にこれだけ</span><h2>フクロウ館長の<br>LINEを追加</h2></div></div><p>新しい案件のお知らせが届きます。<br>わからないことも、ここで聞けます</p><a class="k3btn b-line k3mb" href="'+LN_OFFICIAL+'" target="_blank" rel="noopener" data-lineadd="1">フクロウ館長のLINEを追加する</a></div>';
}
function renderMon(){
  var el=document.getElementById("pk3-mon");if(!el)return;
  if(!MON_LINE){el.innerHTML="";el.style.display="none";return}
  el.style.display="";var ok=PLAN===true||MON_FREE;
  el.innerHTML='<div class="k3mon"><span class="pq-ey">② めんどくさい人は、ここから</span><h2>モニターを、Zoomで<br>まとめて申し込む</h2><p>担当の人が、あなたができる案件を選んで、申し込みまで一緒に進めます</p>'+
   '<div class="k3ms"><small>合計でもらえる額（目安）</small><b>'+esc(MON_SUM)+'</b><span>できる案件の数で変わります</span></div>'+
   '<ol class="k3sp"><li><b>1</b><span>モニター担当のLINEを追加して、会員登録する</span></li><li><b>2</b><span>Zoomの日にちを決める</span></li><li><b>3</b><span>Zoomで話しながら、まとめて申し込む</span></li></ol>'+
   (ok?'<a class="k3btn b-line k3mb" href="'+esc(MON_LINE)+'" target="_blank" rel="noopener">モニター担当のLINEを追加する</a>'
      :'<div class="lkbox" data-up="1" role="button" tabindex="0"><span class="lki">🔒</span><div><b>コンプリートで使えます</b><span>押すと、プランの案内が開きます</span></div><i>›</i></div>')+
   '<button type="button" class="k3tour" data-tour="1">▶ 説明をもう一度見る</button>'+
   '<details class="k3gd"><summary>どんな案件があるの？</summary><ul class="k3mx">'+MON_EX.map(function(x){return '<li><div><span>'+esc(x[0])+'</span><b>'+esc(x[1])+'</b></div><p>'+esc(x[2])+'</p><small>⚠️ '+esc(x[3])+'</small></li>'}).join("")+'</ul><p class="k3mn">全部やらなくてOK。やりたくないものは断れます。金額は目安で、年齢・年収・地域でできる案件が変わります</p></details></div>';
}
function render(){renderOwl();renderMon();var l2=document.getElementById('pk3-ln2');if(l2)l2.innerHTML=newsList().length?'':lineCard(true);var l1=document.getElementById('pk3-ln1');if(l1)l1.innerHTML='';renderPick();renderTiles();renderChips();renderMine();renderNew();renderList();}

/* ===== アップグレード案内（¥888の人だけ） ===== */
function openUp(){
  if(PLAN!==false)return;
  var lk=ITEMS.filter(function(x){return !x.free}),sum=lk.reduce(function(a,x){return a+x.v},0);
  var man=Math.floor(sum/10000);
  var m=document.createElement("div");m.id="pk3m";
  m.innerHTML='<div class="k3sh" role="dialog" aria-modal="true" aria-label="プランのご案内"><div class="k3top"><button type="button" class="k3x" data-x="1" aria-label="とじる">✕</button><img src="'+CH_KUMA+'" alt="" onerror="this.remove()">'+
   '<div class="k3ey">COMPLETE PLAN</div><h3>コンプリートにすると<br>ポイ活の案件が全部ひらきます</h3><p>今のプランで見られるのは4件。残りの'+lk.length+'件も、やり方と申込先まで見られます</p>'+
   '<div class="k3big"><small>ひらく案件を全部やると（目安）</small><b>約'+man+'万<span>円</span></b></div></div>'+
   '<div class="k3bd"><ul><li><i>🎁</i>ポイ活の案件が全部見られる（銀行・カード・モニターなど'+lk.length+'件）</li><li><i>📦</i>物販で、全部の商品を扱える</li><li><i>👜</i>リペアの作業ができる</li></ul>'+
   '<div class="cmp"><div>スタンダード<b>¥888</b>ポイ活 4件</div><div class="k3c">コンプリート<b>¥2,999</b>ポイ活 全'+ITEMS.length+'件</div></div>'+
   '<p class="k3nt">月の差額2,111円は、ポイ活の案件1〜2件で取り戻せる可能性があります。金額はすべて目安で、もらえる額は人によって変わります</p>'+
   '<a class="k3go" href="'+UPGRADE+'">コンプリートを見てみる</a><button type="button" class="k3no" data-x="1">今はこのまま使う</button></div></div>';
  document.body.appendChild(m);document.documentElement.style.overflow="hidden";
  m.addEventListener("click",function(e){if(e.target===m||e.target.closest("[data-x]")){m.remove();document.documentElement.style.overflow=""}});
}

/* ===== プランの確認（コンプリート¥2,999・パーフェクト¥5,999は全部見られる） ===== */
function checkPlan(){
  var tries=0;
  (function go(){
    var ms=window.$memberstackDom;
    if(!ms||!ms.getCurrentMember){if(++tries<40)return setTimeout(go,250);PLAN=false;render();return}
    ms.getCurrentMember().then(function(r){
      var m=r&&r.data;if(!m){PLAN=false;render();return}
      MEM={id:m.id,email:m.auth&&m.auth.email};
      var act=(m.planConnections||[]).filter(function(p){return !p.status||/ACTIVE|TRIAL/i.test(p.status)||p.active===true});
      var s=JSON.stringify(act);
      var amt=act.some(function(p){var a=p.payment&&Number(p.payment.amount);return a>=2999});
      PLAN=/92a40drq|dz6o0vm7|pln_--8o3v0sfm|pln_--y200g9e|pln_--hw6y0c9e/.test(s)||amt;
      render();
    }).catch(function(){PLAN=false;render()});
  })();
}

/* ===== タップで進む説明（ポイ活を開くたびに最初に出る。とばせる） ===== */
var TCH={zen:"6a0e7f9af1db89c3a6ae9065_00001.png",inu:"6a70266ac13831cf359778e7_2.png",kuma:"6a70266aa1ff6f59ec812945_3.png",kawauso:"6a70266ad1ab382fc10978ef_4.png",yagi:"6a7026762c071c03355c8bfe_7.png",usagi:"6a70268550fc4f50233a9ecd_9.png"};
function tourSlides(){
  var mon=(PLAN===true||MON_FREE)&&!!MON_LINE,tot=yen(Math.floor(totals().one/10000)*10000);
  return [
   {c:["yagi"],k:"ポイ活ってなに？",h:"スマホだけでできる\n超かんたんな\nおこづかい稼ぎ",p:"アプリに登録したり、\n届いた物を送ったりするだけで、\nお金がもらえます"},
   {c:["kuma"],k:"もらえる見込み",pre:"毎月",num:"15,000〜20,000",unit:"円",p:"商品の受け取りとFXの\n2つをやった場合の目安です"},
   {c:["usagi"],k:"ほかにも、こんなことで",h:"もらえるものが\nたくさんあります",rows:mon?[["資料を家に取り寄せるだけ","1,400〜3,500円"],["アプリに登録する","1,000〜5,000円"],["銀行の口座を作る","1,500〜20,000円"],["カードを作る","2,400〜15,000円"]]:[["アプリに登録する","1,000〜5,000円"],["銀行の口座を作る","1,500〜20,000円"],["カードを作る","2,400〜15,000円"]],p:"どれもスマホでできます"},
   {c:["inu"],k:"人と話す・見に行くだけでも",h:"もらえます",rows:[["保険の人の話を聞く","1社 5,000〜7,000円"]].concat(mon?[["家の値段を電話で聞く","1社 1,400〜4,200円"]]:[],[["住宅展示場を見に行く","5,000〜20,000円"],["お客さんとしてお店を見る","2,000〜3,000円"]]),p:"家や保険は、契約しなくて大丈夫です"},
   {c:["zen"],k:"あなたの合計見込み",num:"約"+tot,unit:"円",sub:"＋ 毎月 15,000〜20,000円",p:"全部やった場合の目安です。\nできるものだけでもOK"},
   {c:["kuma","yagi"],k:"ひとりじゃない",h:"一緒に\n進められます",p:"わからないことは、\nいつでもLINEで相談できます。\n会える人は、となりで\n一緒に申し込めます"}
  ].concat(owlOn()?[]:[
   {c:["zen"],k:"まず最初に",h:"フクロウ館長の\nLINEを追加してね",p:"新しい案件のお知らせが届きます。\nわからないことも、ここで聞けます",owl:1}
  ],mon?[
   {c:["kawauso"],k:owlOn()?"まずはこれからやってね":"つぎは、これ",h:"モニターを、Zoomで\nまとめて申し込む",num:MON_SUM.replace("円",""),unit:"円",p:"会社のサービスを試したり、\n話を聞いたりして、お礼をもらいます。\n金額は、できる案件の数で変わります"},
   {c:["yagi"],k:"やり方は3つだけ",list:["モニター担当のLINEを追加して、\n会員登録する","Zoomの日にちを決める","Zoomで話しながら、\nまとめて申し込む"],p:"あなたができる案件は、担当の人が選びます。\nやりたくないものは断れます"},
   {c:["kuma"],k:"さあ、始めよう",h:"次の画面で\nモニター担当の\nLINEを追加しよう",p:"迷ったら、画面の一番下の\nボタンからLINEで相談",last:1}
  ]:[
   {c:["kawauso"],k:"まずはこれからやってね",h:"届いた商品を、\n送り返すだけ",chips:["申し込み5分","お金いらない","1個1,000円"]},
   {c:["yagi"],k:"やり方は3つだけ",list:["「申し込む」を押して、\n名前などを書く","届いた商品を、\n箱にまとめて送る","このページで\n「申し込んだ」を押す"],p:"最後に、商品の定期便を止める\n手続きをします"},
   {c:["kuma"],k:"さあ、始めよう",h:"今日の1件は\n5分で終わります",p:"迷ったら、画面の一番下の\nボタンからLINEで相談",last:1}
  ]);
}
var TI=0,TS=null;
function tourDraw(){
  var x=TS[TI],el=document.getElementById("pk3cov-in");if(!el)return;
  el.innerHTML='<div class="tch'+(x.c[0]==="zen"?" big":"")+'">'+x.c.map(function(k){return '<img src="'+CB+TCH[k]+'" alt="" onerror="this.remove()">'}).join("")+'</div><span class="tk">'+esc(x.k)+'</span>'+
   (x.h?'<div class="th">'+br(x.h)+'</div>':'')+
   (x.num?'<div class="tn">'+(x.pre?'<i>'+esc(x.pre)+'</i>':'')+'<b>'+esc(x.num)+'<small>'+esc(x.unit)+'</small></b></div>':'')+
   (x.sub?'<div class="ts">'+esc(x.sub)+'</div>':'')+
   (x.chips?'<div class="tc">'+x.chips.map(function(c){return '<span>'+esc(c)+'</span>'}).join("")+'</div>':'')+
   (x.rows?'<ul class="tr">'+x.rows.map(function(r){return '<li><span>'+esc(r[0])+'</span><b>'+esc(r[1])+'</b></li>'}).join("")+'</ul>':'')+
   (x.list?'<ol class="tl">'+x.list.map(function(c,i){return '<li><b>'+(i+1)+'</b><span>'+br(c)+'</span></li>'}).join("")+'</ol>':'')+
   (x.p?'<p>'+br(x.p)+'</p>':'')+
   '<div class="td">'+TS.map(function(_,i){return '<i class="'+(i===TI?"on":"")+'"></i>'}).join("")+'</div>'+
   (x.owl?'<a class="tg tgl" href="'+LN_OFFICIAL+'" target="_blank" rel="noopener" data-towl="1">LINEを追加する</a><button type="button" class="tsk">追加したら、タップして次へ</button>':
   '<button type="button" class="tg">'+(x.last?"タップして始める":"タップして次へ")+'</button>')+
   (x.last||x.owl?'':'<button type="button" class="tsk" data-tskip="1">説明をとばして、すぐ始める</button>');
  el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");
  el.parentNode.scrollTop=0;
}
function tourClose(){var c=document.getElementById("pk3cov");if(!c)return;c.remove();document.documentElement.style.overflow=""}
function tourOpen(){
  tourClose();TI=0;TS=null;
  var c=document.createElement("div");c.id="pk3cov";c.setAttribute("role","dialog");c.setAttribute("aria-label","ポイ活の説明");
  c.innerHTML='<button type="button" class="tsk2" data-tskip="1">説明をとばす ›</button><div id="pk3cov-in"></div>';
  document.body.appendChild(c);document.documentElement.style.overflow="hidden";
  TS=tourSlides();tourDraw();
  c.addEventListener("click",function(e){
    if(e.target.closest("[data-tskip]")){tourClose();return}
    if(e.target.closest("[data-towl]")){try{localStorage.setItem("pk3-lineadd","1")}catch(_){}renderOwl();renderNew()}
    if(TI<TS.length-1){if(TI<5)TS=tourSlides();TI++;tourDraw()}else{tourClose();window.scrollTo({top:0})}
  });
}
/* ポイ活の画面が開いたら出す。別の画面に移ったら消す */
function tourWatch(scr){
  var was=scr.classList.contains("on");if(was)tourOpen();
  new MutationObserver(function(){var on=scr.classList.contains("on");if(on&&!was)tourOpen();if(!on&&was)tourClose();was=on}).observe(scr,{attributes:true,attributeFilter:["class"]});
}

/* ===== 組み込み ===== */
var HTML='<div class="k3hero"><div class="k3ey">POIKATSU LIST</div><h1>ポイ活 <span>案件一覧</span></h1>'+
 '<p>スマホで登録したり、届いた物を送るだけでもらえる案件を、カテゴリごとにまとめました</p><span class="asof">'+ASOF+'時点の目安</span><img src="'+CH_TORA+'" alt="" onerror="this.remove()"></div>'+
 '<div class="k3stats" id="pk3-stats"></div>'+
 '<div class="k3bar"><label class="k3srch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="pk3-q" type="search" placeholder="案件名・カード・銀行・モニターで探す" aria-label="案件をさがす"></label><div class="k3chips" id="pk3-chips" role="group" aria-label="カテゴリ"></div></div>'+
 '<div class="k3wrap">'+
 '<section id="pk3-owl"></section>'+
 '<section id="pk3-mon" style="display:none"></section>'+
 '<section id="pk3-pick"></section>'+
 '<div id="pk3-ln1"></div>'+
 '<div class="mine2" id="pk3-mine"></div>'+
 
 '<div class="tiles" id="pk3-tiles"></div>'+
 '<details class="k3why"><summary>🤔 なんでタダでお金がもらえるの？</summary><div class="k3wf"><div><span>🏢</span><b>会社</b><small>お客さんがほしい</small></div><i>広告のお金 ›</i><div><span>📱</span><b>ポイントサイト</b><small>お客さんを紹介</small></div><i>一部を ›</i><div><span>🙋</span><b>あなた</b><small>登録するだけ</small></div></div><p>会社は「新しいお客さん」を増やすために広告のお金を払っています。その一部が、登録した人にもどってくる仕組みです。</p></details>'+
 '<details class="k3notice"><summary>⚠️ はじめに読んでください（4つだけ）</summary><ul><li>金額は'+ASOF+'時点の目安です。今の金額は申込先で確認してください（期間限定の額は下がることがあります）</li><li>招待コード・紹介コードは、あとから入れられません</li><li>すでに持っている口座・カードの案件は対象外です</li><li>申し込みはご自身のスマホから。わからないときは公式LINEで相談できます</li></ul></details>'+
 
 '<section class="k3sec" id="pk3-new"></section>'+
 '<div id="pk3-ln2"></div>'+
 '<div id="pk3-list" style="display:flex;flex-direction:column;gap:18px;scroll-margin-top:118px"></div>'+
 '<div class="card2"><h3>📣 受け取れたら、報告してください</h3><p>入金の画面のスクショを、フクロウ館長のLINEに送ってください。OKの人の分は、みんなに紹介します。</p>'+
 '<div class="k3msg" id="pk3-rep">報告です！\n案件：\n受け取った金額：\n一言：\n載せてOK（名前を出してOK・名前なしでOK・載せないで のどれか）</div>'+
 '<button type="button" class="k3btn b-sh" data-repcopy="1">報告のメッセージをコピーする</button><span class="okm" id="pk3-repok" aria-live="polite"></span>'+
 '<a class="k3btn b-line" href="'+LN_OFFICIAL+'" target="_blank" rel="noopener">📸 フクロウ館長のLINEで報告する</a></div>'+
 '<div class="card2"><h3>一度会える人は、サポートを受けられます</h3><p>入力がめんどうな人や、やり方が分からない人は、一度会って、となりで一緒に申し込めます。当日はスマホと身分証を持ってきてください。</p><a class="k3btn b-line" href="'+LN_OFFICIAL+'" target="_blank" rel="noopener">LINEで相談する</a></div>'+
 '</div>';

function stats(){
  var t=totals();
  document.getElementById("pk3-stats").innerHTML=
   '<div class="k3st"><b>'+t.n+'<small>件</small></b><span>のってる案件</span></div>'+
   '<div class="k3st"><b>約'+Math.floor(t.one/10000)+'<small>万円</small></b><span>全部やると（目安）</span></div>'+
   '<div class="k3st"><b>1.5〜2<small>万円</small></b><span>毎月もらえる（目安）</span></div>';
}

var toastT=null;
function toast(t){var el=document.getElementById("pk3-toast");if(!el){el=document.createElement("div");el.id="pk3-toast";el.className="k3toast";document.getElementById("pk3").appendChild(el)}el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){el.hidden=true},2400)}

function bind(root){
  var qi=document.getElementById("pk3-q"),qt=null;
  qi.addEventListener("input",function(){clearTimeout(qt);qt=setTimeout(function(){Q=qi.value.trim();renderList()},150)});
  root.addEventListener("input",function(e){
    if(!e.target.classList.contains("fxname"))return;
    FXN=e.target.value.trim();try{localStorage.setItem("pk-fxname",FXN)}catch(_){}
    root.querySelectorAll(".fxmsg").forEach(function(x){x.innerHTML=br(fxTpl())});
  });
  root.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.closest("[data-up]")){e.preventDefault();openUp()}});
  root.addEventListener("click",function(e){
    var t;
    if((t=e.target.closest("[data-f]"))){FIL=t.dataset.f;render();var L=document.getElementById(FIL==="new"?"pk3-new":"pk3-list");if(L)L.scrollIntoView({behavior:"smooth",block:"start"});return}
    if(e.target.closest("[data-tour]")){tourOpen();return}
    if(e.target.closest("[data-up]")){openUp();return}
    if((t=e.target.closest("[data-jump]"))){
      var it=byId(t.dataset.jump);if(it&&isLocked(it)){openUp();return}
      if(FIL!=="all"&&!match(it)){FIL="all";Q="";qi.value="";render()}
      var c=document.getElementById("pk3-"+t.dataset.jump);if(c){c.scrollIntoView({behavior:"smooth",block:"center"});c.style.transition="box-shadow .3s";c.style.boxShadow="0 0 0 3px #FFC94D";setTimeout(function(){c.style.boxShadow=""},1600)}return}
    if((t=e.target.closest("[data-open]"))){var oid=t.dataset.open;OPEN[oid]=!OPEN[oid];var oc=document.getElementById("pk3-"+oid);if(oc)oc.outerHTML=cardFor(oid);return}
    if(e.target.closest("[data-lineadd]")){try{localStorage.setItem("pk3-lineadd","1")}catch(_){}setTimeout(function(){renderOwl();renderNew()},800)}
    if((t=e.target.closest("[data-qa]"))){QA[t.dataset.qa]=t.dataset.v;saveQ();renderPick();return}
    if(e.target.closest("[data-qreset]")){QA={};QSKIP=[];QDO=false;saveQ();renderPick();document.getElementById("pk3-pick").scrollIntoView({behavior:"smooth",block:"start"});return}
    if((t=e.target.closest("[data-qnext]"))){QSKIP.push(t.dataset.qnext);QDO=false;saveQ();renderPick();return}
    if(e.target.closest("[data-qdo]")){QDO=true;renderPick();return}
    if(e.target.closest("[data-qback]")){QDO=false;renderPick();return}
    if((t=e.target.closest("[data-applied]"))){var aid=t.dataset.applied,ax=byId(aid);setSt(aid,1);QDO=false;save();toast("申し込みおつかれさま！次の1件を出しました");renderPick();renderMine();var ac=document.getElementById("pk3-"+aid);if(ac)ac.outerHTML=cardFor(aid);return}
    if((t=e.target.closest("[data-st]"))){var sid=t.dataset.st,sn=Number(t.dataset.n);setSt(sid,stOf(sid)===sn&&sn>1?sn-1:sn);save();if(sn===3&&stOf(sid)===3)toast("🎉 もらえた！フクロウ館長のLINEで報告してください");renderMine();var sc=document.getElementById("pk3-"+sid);if(sc)sc.outerHTML=cardFor(sid);return}
    if((t=e.target.closest("[data-done]"))){
      var id=t.dataset.done,x=byId(id);
      if(stOf(id))setSt(id,0);else{setSt(id,1);toast("申し込んだ！上の「進み具合」に入りました")}
      save();var card=document.getElementById("pk3-"+id);if(card)card.outerHTML=cardFor(id);renderMine();renderPick();return}
    if((t=e.target.closest("[data-share]"))){
      var s=byId(t.dataset.share),txt=shareText(s);
      if(navigator.share){navigator.share({text:txt}).catch(function(){})}
      else window.open(lineShare(txt),"_blank","noopener");
      return}
    if(e.target.closest("[data-shareall]")){copy(shareAllText(),document.getElementById("pk3-allok"),"コピーしました。オープンチャットに貼り付けてください");return}
    if(e.target.closest("[data-repcopy]")){copy(document.getElementById("pk3-rep").textContent,document.getElementById("pk3-repok"),"コピーしました。公式LINEに貼り付けて、一言を書き足してください");return}
    if((t=e.target.closest("[data-fxcopy]"))){var ok=t.parentNode.querySelector(".fxok");if(!FXN){if(ok)ok.textContent="先にフルネームを入れてください";return}copy(fxTpl(),ok,"コピーしました。LINEのトークに貼り付けてください");return}
    if(e.target.closest("[data-fxgo]")){
      try{var body=JSON.stringify({case:"FX（XM・HFM）",name:FXN,memberId:MEM.id||"",email:MEM.email||"",at:new Date().toISOString()});
        if(!(navigator.sendBeacon&&navigator.sendBeacon(FX_HOOK,new Blob([body],{type:"text/plain"}))))fetch(FX_HOOK,{method:"POST",body:body,mode:"no-cors",keepalive:true})}catch(_){}
    }
  });
}
function cardFor(id){return card(byId(id))}

var tries=0;
function boot(){
  var app=document.getElementById("fbapp");
  if(!app){if(++tries<60)return setTimeout(boot,250);return}
  if(document.getElementById("pk3"))return;
  /* 前の版（pk2）が残っていたら消す */
  ["pk2-css"].forEach(function(i){var x=document.getElementById(i);if(x)x.remove()});
  document.querySelectorAll(".pkr-tile2,#scr-pkrun,#pk2wrap").forEach(function(o){o.remove()});
  document.querySelectorAll("#pkrun").forEach(function(o){var w=o.closest(".w-embed")||o;w.style.display="none";o.remove()});
  if(!document.getElementById("pk2-font")){var l=document.createElement("link");l.id="pk2-font";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=Noto+Sans+JP:wght@400;500;700&display=swap";document.head.appendChild(l)}
  var st=document.createElement("style");st.id="pk3-css";st.textContent=CSS;document.head.appendChild(st);
  var poi=document.getElementById("scr-poi"),back="learn",sec;
  if(poi){
    Array.prototype.forEach.call(poi.children,function(c){c.style.display="none";c.setAttribute("data-pk-old","1")});
    sec=document.createElement("div");sec.id="pk3wrap";poi.appendChild(sec);
  }else{
    sec=document.createElement("section");sec.className="screen";sec.id="scr-poi";
    var ref=document.getElementById("scr-repair")||document.getElementById("scr-learn");
    if(ref&&ref.parentNode===app)app.insertBefore(sec,ref.nextSibling);else app.appendChild(sec);
  }
  sec.innerHTML='<div class="rp-head"><button type="button" class="rp-back" id="pk3Back">‹ もどる</button><span class="t">ポイ活</span></div><div id="pk3">'+HTML+'</div>';
  document.getElementById("pk3Back").addEventListener("click",function(){if(history.state&&history.state.fb&&history.state.i>0)history.back();else if(typeof window.showScr==="function")window.showScr(back)});
  stats();render();bind(document.getElementById("pk3"));checkPlan();tourWatch(document.getElementById("scr-poi"));
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
