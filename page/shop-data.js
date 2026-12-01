/* babuuu. 3周年記念 推しアイテム総選挙。【仮】と書いた値は先方確認後に差し替える */
window.SHOP_DATA = {
  demo: true, // 本番は false（「見本データ」の帯と確認用の切り替えが消える）
  shopName: 'babuuu.',
  anniversaryUrl: '', // 【仮】3周年記念キャンペーン会場のURL。空なら戻るボタンを出さない(見本では表示)
  vote: {
    start: '2026-12-03T00:00:00+09:00', // 【仮】投票(クーポン獲得)期間
    end: '2026-12-25T23:59:59+09:00',
    updateNote: '途中経過は随時更新いたします。', // 掲示板の下に出す一文
    firstUpdate: '2026-12-07T12:00:00+09:00', // 【仮】最初の途中経過
    finalDate: '2026-12-26T12:00:00+09:00' // 【仮】結果発表
  },
  coupon: { yen: 111, start: '2027-01-01T00:00:00+09:00', end: '2027-01-05T23:59:59+09:00' },
  lottery: { start: '2026-12-03T00:00:00+09:00', end: '2026-12-25T23:59:59+09:00', winners: 12 },
  /* short=掲示板と結果に出す短い名前(8文字くらいまで) name=商品名 catch=ひとこと(16文字くらいまで)
     text=詳しく見るの紹介文 points=おすすめポイント(3つ程度) imgs=正方形の写真(1枚目がカード、2枚目以降は詳しく見るで表示)
     couponUrl=その商品の「投票ありがとうクーポン」獲得URL itemUrl=商品ページ */
  // 価格は11/27時点の楽天の商品ページ(税込)。couponUrl=投票ありがとうクーポン(111円OFF)の直接獲得URL【A】〜【L】=No.1〜12
  candidates: [
    {
      "no": 1,
      "short": "ルーチェ",
      "name": "アップリカ ルーチェ フリー AD",
      "catch": "軽量6.3kgの両対面",
      "price": 78100,
      "text": "11月27日に発売されたばかりのA型ベビーカー。6.3kgの軽さで、両対面でも使えます。",
      "points": [
        "軽量6.3kg",
        "両対面・4輪フリー",
        "生後1カ月〜36カ月"
      ],
      "imgs": [
        "images/c/c01.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SjVCWS1aRkk5LTlRRkgtVEdKQw--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00021/"
    },
    {
      "no": 2,
      "short": "ジュニアプラス",
      "name": "グレコ ジュニアプラス ネクスト",
      "catch": "R129適合で軽い",
      "price": 9670,
      "text": "やわらかクッションで座り心地のいいジュニアシート。シートは洗えて、収納式のカップホルダー付きです。",
      "points": [
        "R129適合",
        "収納式カップホルダー",
        "洗えるシート"
      ],
      "imgs": [
        "images/c/c02.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=QUpBRC1PQ0JGLVdSWlItS0VTUA--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00262/"
    },
    {
      "no": 3,
      "short": "テンポ",
      "name": "エアバギー ベビーキャリア テンポ",
      "catch": "メッシュで涼しい",
      "price": 38500,
      "text": "通気性のいいメッシュ素材の抱っこ紐。撥水機能もあり、0か月から36か月(15kgまで)使えます。",
      "points": [
        "0〜36か月(15kgまで)",
        "メッシュで通気性がいい",
        "撥水機能つき"
      ],
      "imgs": [
        "images/c/c03.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=VzgzMy1XREFHLVpBRzQtWUpUWA--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00437/"
    },
    {
      "no": 4,
      "short": "エメラルド360",
      "name": "マキシコシ エメラルド360プロ",
      "catch": "新生児〜12歳まで",
      "price": 79200,
      "text": "回転式でスライド機能つきのチャイルドシート。ISOFIX固定で、新生児から12歳まで長く使えます。",
      "points": [
        "回転式・スライド機能",
        "ISOFIX固定",
        "R129(i-Size)適合"
      ],
      "imgs": [
        "images/c/c04.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=S0VMTC1SVkxILVdFWEUtVkVXVQ--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00328/"
    },
    {
      "no": 5,
      "short": "キッドフィックス",
      "name": "ブリタックス キッドフィックス プロ",
      "catch": "ブリタックス製",
      "price": 41800,
      "text": "ブリタックスのジュニアシート「キッドフィックス プロ」。即納・送料無料でお届けします。",
      "points": [
        "ブリタックスのジュニアシート",
        "即納",
        "送料無料"
      ],
      "imgs": [
        "images/c/c05.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=RkZSMi1QRUpELUJGVFUtR1k1Qg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00388/"
    },
    {
      "no": 6,
      "short": "スゴカルR",
      "name": "コンビ スゴカル R エッグショック ZA",
      "catch": "ハイシートの両対面",
      "price": 62000,
      "text": "ハイシート53cmの両対面A型ベビーカー。遮光100%の幌と片手リクライニングで、毎日のお出かけがラクに。",
      "points": [
        "生後1カ月〜36カ月頃",
        "ハイシート53cm",
        "遮光100%の幌"
      ],
      "imgs": [
        "images/c/c06.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=QlBSUy1NNU5VLU5GRUktRktNQg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00469/"
    },
    {
      "no": 7,
      "short": "ビットターン",
      "name": "リーマン ビットターンR129",
      "catch": "乗せ降ろしラクラク",
      "price": 29997,
      "text": "新基準R129に適合したチャイルドシート。乗せ降ろしがラクで、5段階のリクライニングができます。",
      "points": [
        "R129適合",
        "3層構造のガード",
        "5段階リクライニング"
      ],
      "imgs": [
        "images/c/c07.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SFg3WC1RMERRLThTRkwtSERSRw--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00269/"
    },
    {
      "no": 8,
      "short": "アッフル",
      "name": "大和屋 アッフル ソルベ チェア",
      "catch": "パステルカラーの木製",
      "price": 26400,
      "text": "パステルカラーがかわいい木製ハイチェア。高さを調節でき、安全ベルトとテーブルが付いています。",
      "points": [
        "木製ハイチェア",
        "高さ調節できる",
        "安全ベルト・テーブル付き"
      ],
      "imgs": [
        "images/c/c08.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=RE1MUC1ZNENZLUdKSFItVFBMQg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00326/"
    },
    {
      "no": 9,
      "short": "グランデ",
      "name": "カトージ 電動スイングハイローラック グランデ",
      "catch": "電動でゆらゆら",
      "price": 34800,
      "text": "電動でゆらゆらスイングするハイローラック。成長後はチェアとしても使えます。",
      "points": [
        "新生児〜7か月(9kg)まで",
        "スイング・リクライニング調整",
        "成長後はチェアにも"
      ],
      "imgs": [
        "images/c/c09.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=Qk1QRy1aUENQLUFLRVEtTjdXMQ--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00460/"
    },
    {
      "no": 10,
      "short": "パクト プロ",
      "name": "ジョイー パクト プロ",
      "catch": "横幅47cmのA型",
      "price": 24800,
      "text": "横幅47cmのコンパクトなA型ベビーカー。専用レインカバーと収納バッグが付いています。",
      "points": [
        "新生児〜4歳頃(22kgまで)",
        "横幅47cmのコンパクト設計",
        "レインカバー・収納バッグ付き"
      ],
      "imgs": [
        "images/c/c10.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=UUhKTS1TVlFCLVhBUE4tVzlJVg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00320/"
    },
    {
      "no": 11,
      "short": "オムニ",
      "name": "エルゴベビー オムニ デラックス",
      "catch": "対面もおんぶも",
      "price": 36850,
      "text": "エルゴベビーの抱っこひも。対面・おんぶ・前向きと、いろいろな抱き方ができます。",
      "points": [
        "対面・おんぶ・前向き",
        "収納ポケット付き",
        "SG規格"
      ],
      "imgs": [
        "images/c/c11.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=UjRYRC1MUFJOLUZLS1QtNjNBRg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00316/"
    },
    {
      "no": 12,
      "short": "バウンシング",
      "name": "リッチェル バウンシングシート N",
      "catch": "洗えるバウンサー",
      "price": 10000,
      "text": "メッシュ生地のバウンサー。洗えて、折りたたむこともできます。",
      "points": [
        "メッシュ生地",
        "洗える",
        "折りたたみできる"
      ],
      "imgs": [
        "images/c/c12.jpg"
      ],
      "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SlRCNS1SQ0xWLTFDSUotWVpDUg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
      "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00120/"
    }
  ]
};
