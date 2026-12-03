/* babuuu. 3周年記念 推しアイテム総選挙。【仮】と書いた値は先方確認後に差し替える */
window.SHOP_DATA = {
  demo: false, // 本番は false（「見本データ」の帯と確認用の切り替えが消える）
  shopName: 'babuuu.',
  anniversaryUrl: 'https://www.rakuten.ne.jp/gold/babuuu/c/babykids/babuuu-3rd/', // 3周年記念キャンペーン会場
  vote: {
    start: '2026-12-03T20:00:00+09:00', // 投票期間(ページに出す日付)
    openFrom: '2026-12-01T00:00:00+09:00', // 投票ボタンが押せるようになる日時(表示より前倒し)
    end: '2026-12-31T23:59:59+09:00',
    updateNote: '途中経過は随時更新いたします。', // 掲示板の下に出す一文
    firstUpdate: '2026-12-07T12:00:00+09:00', // 【仮】最初の途中経過
    finalDate: '2027-01-05T00:00:00+09:00' // 結果発表(日程表は「1/5(火)ごろ」と表示)
  },
  coupon: { start: '2026-12-30T00:00:00+09:00', end: '2027-01-08T23:59:59+09:00' },
  lottery: { start: '2026-12-03T20:00:00+09:00', end: '2026-12-31T23:59:59+09:00', winners: 12 },
  /* short=掲示板と結果に出す短い名前(8文字くらいまで) brand=ブランド名 name=商品名(先頭のブランド名はカードで外して表示) color=カラー名 catch=ひとこと(16文字くらいまで)
     text=詳しく見るの紹介文 points=おすすめポイント(3つ程度) imgs=正方形の写真(1枚目がカード、2枚目以降は詳しく見るで表示)
     couponUrl=その商品の「投票ありがとうクーポン」獲得URL itemUrl=商品ページ */
  // 商品名・カラー・画像・ポイントは「バブー12商品 溝口さん＆さっこへ.xlsx」(12/1)。価格は11/27時点の楽天の商品ページ(税込)。couponUrl=投票ありがとうクーポンの獲得URL【A】〜【L】=No.1〜12
  candidates: [
  {
    "no": 1,
    "short": "ルーチェ",
    "brand": "アップリカ",
    "name": "アップリカ ルーチェ フリー AD",
    "color": "フォグベージュ",
    "catch": "軽量6.3kgの両対面",
    "price": 78100,
    "text": "11月27日に発売されたばかりのA型ベビーカー。6.3kgの軽さで、両対面でも使えます。",
    "points": [
      "4輪フリーで狭い場所でもスイスイ",
      "50Lの大容量収納で荷物が多い日も安心",
      "マグネットベルトでサッと簡単装着"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/1_4969220011998.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SjVCWS1aRkk5LTlRRkgtVEdKQw--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00021/"
  },
  {
    "no": 2,
    "short": "ジュニアプラス",
    "brand": "グレコ",
    "name": "グレコ ジュニアプラス ネクスト",
    "color": "アビスネイビー",
    "catch": "R129適合で軽い",
    "price": 9670,
    "text": "やわらかクッションで座り心地のいいジュニアシート。シートは洗えて、収納式のカップホルダー付きです。",
    "points": [
      "大切なわが子を守るR129適合で安心",
      "約3.2kgの軽さで車の載せ替えもラクラク",
      "3歳半頃から12歳頃まで使える"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/2_4969220009520.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=QUpBRC1PQ0JGLVdSWlItS0VTUA--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00262/"
  },
  {
    "no": 3,
    "short": "TEMPO",
    "brand": "エアバギー",
    "name": "エアバギー A.B.C TEMPO",
    "color": "サンドアッシュ",
    "catch": "メッシュで涼しい",
    "price": 38500,
    "text": "全面メッシュで蒸れにくい抱っこ紐。肩や腰にやさしい厚手のサポートパッドが付いています。",
    "points": [
      "汗ばんでも蒸れにくいオールメッシュ",
      "安心のセーフティロック付きバックル",
      "肩や腰にやさしい厚手のサポートパッド付き"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/3_4580445433534.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=VzgzMy1XREFHLVpBRzQtWUpUWA--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00437/"
  },
  {
    "no": 4,
    "short": "エメラルド360",
    "brand": "マキシコシ",
    "name": "マキシコシ エメラルド360プロ",
    "color": "オーセンティックトリュフ",
    "catch": "新生児〜12歳まで",
    "price": 79200,
    "text": "回転式でスライド機能つきのチャイルドシート。ISOFIX固定で、新生児から12歳まで長く使えます。",
    "points": [
      "新生児から12歳頃まで長く使える",
      "スライドするから乗せ降ろしがラク",
      "大切なわが子を守るR129適合で安心"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/4_8712930011040.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=S0VMTC1SVkxILVdFWEUtVkVXVQ--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00328/"
  },
  {
    "no": 5,
    "short": "KIDFIX PRO",
    "brand": "ブリタックス",
    "name": "ブリタックス KIDFIX PRO",
    "color": "ナイトブルー",
    "catch": "独自の衝撃保護機能",
    "price": 41800,
    "text": "ブリタックスのジュニアシート。コンパクトなのに座面が広く、メッシュシートは洗濯機で丸洗いできます。",
    "points": [
      "独自の衝撃保護機能を搭載",
      "メッシュシートは洗濯機で丸洗いOK",
      "コンパクトなのに座面は広々"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/5_6936139506554_.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=RkZSMi1QRUpELUJGVFUtR1k1Qg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00388/"
  },
  {
    "no": 6,
    "short": "スゴカルR",
    "brand": "コンビ",
    "name": "コンビ スゴカルR エッグショック ZA",
    "color": "ブランベージュ",
    "catch": "ハイシートの両対面",
    "price": 62000,
    "text": "ハイシート53cmの両対面A型ベビーカー。遮光100%の幌と片手リクライニングで、毎日のお出かけがラクに。",
    "points": [
      "エッグショックで頭と体をやさしく守る",
      "シングルタイヤで軽やかな押し心地",
      "赤ちゃんを抱っこしたまま片手で持てる"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/6_4972990198134.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=QlBSUy1NNU5VLU5GRUktRktNQg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00469/"
  },
  {
    "no": 7,
    "short": "ビットターン",
    "brand": "リーマン",
    "name": "リーマン ビットターンR129",
    "color": "モカーキ",
    "catch": "乗せ降ろしラクラク",
    "price": 29997,
    "text": "新基準R129に適合したチャイルドシート。乗せ降ろしがラクで、5段階のリクライニングができます。",
    "points": [
      "新生児から12歳頃まで長く使える",
      "くるっと回して乗せ降ろしラクラク",
      "三層構造のガードで全方位の衝撃を吸収"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/7_4903536230315.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SFg3WC1RMERRLThTRkwtSERSRw--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00269/"
  },
  {
    "no": 8,
    "short": "アッフル",
    "brand": "大和屋",
    "name": "大和屋 アッフル ソルベ チェア",
    "color": "ミントクリーム",
    "catch": "パステルカラーの木製",
    "price": 26400,
    "text": "パステルカラーがかわいい木製ハイチェア。高さを調節でき、安全ベルトとテーブルが付いています。",
    "points": [
      "子どもと目線を合わせやすい設計",
      "成長に合わせて座板の高さを調節",
      "お部屋を彩るやさしいパステルカラー"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/8_4539066037126.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=RE1MUC1ZNENZLUdKSFItVFBMQg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00326/"
  },
  {
    "no": 9,
    "short": "グランデ",
    "brand": "カトージ",
    "name": "カトージ 電動スイングハイローラック グランデ",
    "color": "バニラ",
    "catch": "電動でゆらゆら",
    "price": 34800,
    "text": "電動でゆらゆらスイングするハイローラック。成長後はチェアとしても使えます。",
    "points": [
      "やさしい電動スイングで赤ちゃんをご機嫌に",
      "高さ5段階・背もたれ3段階調節",
      "離乳食期はお食事チェアとして活躍"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/9_4930969036030.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=Qk1QRy1aUENQLUFLRVEtTjdXMQ--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00460/"
  },
  {
    "no": 10,
    "short": "パクト プロ",
    "brand": "Joie",
    "name": "Joie ベビーカー パクト プロ",
    "color": "オーク",
    "catch": "横幅47cmのA型",
    "price": 24800,
    "text": "横幅47cmのコンパクトなA型ベビーカー。専用レインカバーと収納バッグが付いています。",
    "points": [
      "新生児から4歳頃まで使える",
      "約6.3kgの軽量ボディで移動も身軽に",
      "コンパクトに折りたたんで収納"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/10_4930969414081.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=UUhKTS1TVlFCLVhBUE4tVzlJVg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00320/"
  },
  {
    "no": 11,
    "short": "オムニ",
    "brand": "エルゴベビー",
    "name": "エルゴベビー オムニデラックス",
    "color": "ナチュラルベージュ",
    "catch": "対面もおんぶも",
    "price": 36850,
    "text": "エルゴベビーの抱っこひも。対面・おんぶ・前向きと、いろいろな抱き方ができます。",
    "points": [
      "全面メッシュでムレにくく快適",
      "新生児から4歳頃まで使える",
      "充実の収納で手ぶらのお出かけも◎"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/11_0191653010796.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=UjRYRC1MUFJOLUZLS1QtNjNBRg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00316/"
  },
  {
    "no": 12,
    "short": "バウンシング",
    "brand": "リッチェル",
    "name": "バウンシングシートN",
    "color": "ローズベージュ",
    "catch": "洗えるバウンサー",
    "price": 10000,
    "text": "リッチェルのバウンサー。赤ちゃんの動きに合わせて自然に揺れて、折りたたんで収納できます。",
    "points": [
      "赤ちゃんの動きに合わせて自然に揺れる",
      "全面メッシュで通気性抜群",
      "折りたたんでコンパクトに収納"
    ],
    "imgs": [
      "https://image.rakuten.co.jp/babuuu/cabinet/event_img/12_4945680204798.jpg"
    ],
    "couponUrl": "https://coupon.rakuten.co.jp/getCoupon?getkey=SlRCNS1SQ0xWLTFDSUotWVpDUg--&rt=&rd=https://search.rakuten.co.jp/search/mall/%E3%83%99%E3%83%93%E3%83%BC%E7%94%A8%E5%93%81/%3Fl-id=shoptop_shopmenu_search_bar%26sid=422856",
    "itemUrl": "https://item.rakuten.co.jp/babuuu/bgoods-00120/"
  }
]
};
