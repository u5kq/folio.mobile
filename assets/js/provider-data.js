window.FOLIO_PROVIDERS = [
  {
    "id": "docomo",
    "name": "NTTドコモ",
    "brand": "docomo",
    "group": "major",
    "type": "MNO・大手通信会社",
    "company": "株式会社NTTドコモ",
    "parent": "NTT株式会社（NTTグループ）",
    "network": "ドコモ自社回線",
    "channel": "ドコモショップ・量販店・オンライン",
    "summary": "ドコモのメインブランド。ドコモ MAX、ドコモ ポイ活 MAX、ドコモ ポイ活 20、ドコモ mini2などの料金プラン、家族割引、ドコモ光・home 5G・ドコモでんきとのセット条件を確認できます。",
    "status": "現行ブランド",
    "website": "https://www.docomo.ne.jp/",
    "plans": [
      {
        "name": "ドコモ MAX",
        "detail": "データ無制限。1GB未満・3GB未満・3GB以上の段階制。通話料別途。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 1,
            "price": 5698
          },
          {
            "maxGB": 3,
            "price": 6798
          },
          {
            "maxGB": 9999,
            "price": 8448
          }
        ],
        "capacity": "無制限（段階制）",
        "voice": "国内通話 22円／30秒。通話オプション別途。",
        "sim": "音声SIM／eSIM",
        "initial": "契約事務手数料等は手続き方法により異なるため公式確認。",
        "addons": "かけ放題オプション等。",
        "extra": "データ無制限。利用条件・速度制御あり。",
        "conditions": "みんなドコモ割、ドコモ光セット割／home 5Gセット割、dカードお支払割など。併用・対象条件は公式確認。",
        "cancel": "契約期間・解約金・短期解約時条件は申込内容と約款を確認。",
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "ドコモ ポイ活 MAX",
        "detail": "データ無制限とdポイント還元を組み合わせたプラン。",
        "price": 11748,
        "capacity": "データ無制限",
        "voice": "国内通話 22円／30秒。通話オプション別途。",
        "sim": "音声SIM／eSIM",
        "conditions": "対象決済・ポイント還元率・還元上限・各種割引条件を公式確認。",
        "addons": "かけ放題オプション等。",
        "extra": "データ無制限。利用条件・速度制御あり。",
        "initial": "契約事務手数料等は手続き方法により異なるため公式確認。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "ドコモ ポイ活 20",
        "detail": "20GBまで／20GB超の2段階制。ポイント還元特典あり。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 20,
            "price": 7898
          },
          {
            "maxGB": 9999,
            "price": 9570
          }
        ],
        "capacity": "20GB超は追加段階",
        "voice": "国内通話 22円／30秒。通話オプション別途。",
        "sim": "音声SIM／eSIM",
        "conditions": "ポイント還元・決済条件・上限・各種割引は公式確認。",
        "addons": "通話オプション等。",
        "extra": "20GB超の料金段階に注意。",
        "initial": "契約事務手数料等は手続き方法により異なるため公式確認。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "ドコモ mini2",
        "detail": "6GB・12GBの2段階制。家族割・カード割・固定回線等の条件で割引。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 6,
            "price": 3278
          },
          {
            "maxGB": 12,
            "price": 4598
          }
        ],
        "capacity": "6GB／12GB",
        "voice": "家族間国内通話無料対象。その他国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "みんなドコモ割（2回線以上）550円、dカードお支払割（対象カード）550円、ドコモ光／home 5Gセット割1,210円、ドコモでんきセット割110円。最大割引の同時適用条件を要確認。",
        "addons": "かけ放題オプション。60歳以上向け特典あり。",
        "extra": "上限設定オプションで6GB上限設定可能。",
        "initial": "契約事務手数料等は手続き方法により異なるため公式確認。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.docomo.ne.jp/charge/docomo_mini2/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "ドコモ mini",
        "detail": "4GB・10GB。2026年11月30日新規受付終了、既存契約者向け。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 4,
            "price": 2750
          },
          {
            "maxGB": 10,
            "price": 3850
          }
        ],
        "capacity": "4GB／10GB",
        "status": "新規受付終了・既存契約者向け",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "既存契約の割引条件は契約内容と公式案内を確認。",
        "initial": "新規受付終了。",
        "cancel": "既存契約の変更・解約条件を公式確認。",
        "url": "https://www.docomo.ne.jp/charge/docomo_mini/",
        "verifiedAt": "2026-12-23",
        "simCategory": "voice",
        "availability": "verify"
      }
    ],
    "theme": "docomo"
  },
  {
    "id": "au",
    "name": "au",
    "brand": "au",
    "group": "major",
    "type": "MNO・大手通信会社",
    "company": "KDDI株式会社／沖縄セルラー電話株式会社",
    "parent": "KDDIグループ",
    "network": "au自社回線",
    "channel": "au Style・auショップ・量販店・オンライン",
    "summary": "auのメインブランド。データ使い放題系から小容量、年齢別プランまで幅広く展開。家族割プラス、auスマートバリュー、au PAY カードお支払い割などを組み合わせて確認します。",
    "status": "現行ブランド",
    "website": "https://www.au.com/",
    "plans": [
      {
        "name": "auバリューリンクプラン",
        "detail": "データ使い放題。200GB／月超は最大5Mbpsの速度制御、テザリング等は合計60GB／月まで。",
        "price": 8008,
        "capacity": "使い放題（テザリング等60GB）",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "家族割プラス（3人以上）1,210円、auスマートバリュー1,100円、au PAYカードお支払い割220円の例。対象条件・併用を確認。",
        "addons": "通話定額ライト／通話定額など。Pontaパス等のサービス含む。",
        "extra": "200GB／月超で最大5Mbps。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "auバリューリンク マネ活2",
        "detail": "データ使い放題。200GB／月超は最大5Mbpsの速度制御。テザリング等は合計60GBまで。金融サービス連携特典は後日還元のため基本料金と分離。",
        "capacity": "使い放題（利用条件・速度制御あり）",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "基本料金9,328円。auスマートバリュー1,100円割引のほか、auじぶん銀行への還元・au PAY等のポイント特典あり。還元は条件・上限・後日付与で、月額請求額からの即時値引きではありません。",
        "addons": "マネ活特典・通話オプション等。",
        "extra": "テザリング等の上限・速度制御は公式確認。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.au.com/mobile/charge/smartphone/plan/auvaluelink-moneyact2/",
        "verifiedAt": "2026-12-23",
        "price": 9328,
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "使い放題MAX＋ 5G／4G",
        "detail": "データ使い放題。200GB／月超は最大5Mbpsの速度制御。",
        "capacity": "使い放題（テザリング等60GB）",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "家族割プラス・auスマートバリュー・au PAYカードお支払い割等。",
        "addons": "通話定額・各種コンテンツセットプランあり。",
        "extra": "1GB以下利用時の割引条件等は公式確認。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.au.com/mobile/information/charge/plan/",
        "verifiedAt": "2026-12-23",
        "price": 8008,
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "スマホミニプラン＋",
        "detail": "1GB・3GB・5GBの段階制プラン。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 1,
            "price": 4928
          },
          {
            "maxGB": 3,
            "price": 6578
          },
          {
            "maxGB": 5,
            "price": 8228
          }
        ],
        "capacity": "1GB／3GB／5GB",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "家族割プラス・auスマートバリュー・au PAYカードお支払い割の対象可否は公式確認。",
        "addons": "通話定額等。",
        "extra": "5GB超過時の速度・料金条件を確認。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.au.com/mobile/information/charge/plan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "U18バリュープラン",
        "detail": "5〜18歳対象の年齢条件付きプラン。申込時の年齢・家族条件等を要確認。",
        "capacity": "20GB（5～18歳で加入。22歳まで利用量に応じた段階制）",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "申込時5～18歳。3GB以下2,398円、3GB超～20GB 4,048円。auスマートバリュー・家族割プラス・au PAYカードお支払い割の適用例あり。23歳以降は料金段階条件が変わるため公式確認。",
        "addons": "対象通話オプション等。",
        "extra": "年齢・契約状況で料金条件が変わる。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.au.com/mobile/charge/smartphone/plan/u18value/",
        "verifiedAt": "2026-12-23",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 3,
            "price": 2398
          },
          {
            "maxGB": 20,
            "price": 4048
          }
        ],
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "discounts": [
      {
        "name": "家族割プラス",
        "detail": "対象プラン・グループ回線数で割引",
        "url": "https://www.au.com/mobile/charge/charge-discount/kazoku-wari-plus/"
      },
      {
        "name": "auスマートバリュー",
        "detail": "対象の自宅ネット等とのセット割",
        "url": "https://www.au.com/mobile/charge/charge-discount/smartvalue/"
      },
      {
        "name": "au PAY カードお支払い割",
        "detail": "支払方法・対象プランの条件あり",
        "url": "https://www.au.com/mobile/charge/"
      }
    ],
    "support": [
      {
        "name": "au Style／auショップ",
        "detail": "対面での相談・手続き"
      },
      {
        "name": "My au",
        "detail": "契約内容・料金確認、各種手続き"
      },
      {
        "name": "オンラインショップ",
        "detail": "端末購入・申込"
      }
    ],
    "theme": "au"
  },
  {
    "id": "softbank",
    "name": "ソフトバンク",
    "brand": "SB",
    "group": "major",
    "type": "MNO・大手通信会社",
    "company": "ソフトバンク株式会社",
    "parent": "ソフトバンクグループ",
    "network": "ソフトバンク自社回線",
    "channel": "ソフトバンクショップ・量販店・オンライン",
    "summary": "ソフトバンクのメインブランド。PayPay特典を重視する無制限プラン、定額無制限、小容量の段階制、スマホデビュー向けまで、使い方に合わせて選べます。",
    "status": "現行ブランド",
    "website": "https://www.softbank.jp/",
    "theme": "softbank",
    "plans": [
      {
        "name": "ペイトク2",
        "detail": "データ無制限・PayPayポイント特典型／通話従量制",
        "capacity": "無制限※",
        "price": 10538,
        "url": "https://www.softbank.jp/mobile/price_plan/data/paytoku2/",
        "notes": "時間帯等の速度制御あり。直近30日300GB超は最大4.5Mbpsに制御される場合あり。PayPay特典は対象決済・連携・上限等の条件あり。",
        "verifiedAt": "2026-12-23",
        "voice": "国内通話22円／30秒（家族割引グループ内は条件付き無料）。",
        "addons": "準定額オプション＋：880円／月（1回5分以内の国内通話無料）、定額オプション＋：1,980円／月（国内通話無料）。無料通話対象外あり。",
        "callSource": "https://www.softbank.jp/mobile/price_plan/",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      },
      {
        "name": "テイガク無制限",
        "detail": "データ無制限の定額型／通話従量制",
        "capacity": "無制限※",
        "price": 8008,
        "url": "https://www.softbank.jp/mobile/price_plan/data/teigaku-museigen/",
        "notes": "時間帯等の速度制御あり。直近30日300GB超は最大4.5Mbpsに制御される場合あり。",
        "verifiedAt": "2026-12-23",
        "voice": "国内通話22円／30秒（家族割引グループ内は条件付き無料）。",
        "addons": "準定額オプション＋：880円／月（1回5分以内の国内通話無料）、定額オプション＋：1,980円／月（国内通話無料）。無料通話対象外あり。",
        "callSource": "https://www.softbank.jp/mobile/price_plan/",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      },
      {
        "name": "ミニフィット2",
        "detail": "2GBまで／2GB超～5GBの2段階制。基本料5,258円／6,358円。家族・固定回線・カード割引条件で支払額が変わります。",
        "capacity": "～2GB／～5GB",
        "price": null,
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 2,
            "price": 5258
          },
          {
            "maxGB": 5,
            "price": 6358
          }
        ],
        "url": "https://www.softbank.jp/mobile/price_plan/data/minifit2/",
        "notes": "実際の月間データ使用量（GB）により2段階で料金が変わります。2GBまで5,258円、2GB超～5GBは6,358円。",
        "verifiedAt": "2026-12-23",
        "voice": "国内通話22円／30秒（家族割引グループ内は条件付き無料）。",
        "addons": "準定額オプション＋：880円／月（1回5分以内の国内通話無料）、定額オプション＋：1,980円／月（国内通話無料）。無料通話対象外あり。",
        "callSource": "https://www.softbank.jp/mobile/price_plan/",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      },
      {
        "name": "スマホデビュープラン2",
        "detail": "初めてのスマホ等、対象条件を満たす方向け",
        "capacity": "3GB／30GB（2段階）",
        "price": null,
        "url": "https://www.softbank.jp/mobile/price_plan/data/sumaho-debut-plan2/",
        "notes": "対象年齢・旧端末利用歴・申込区分・期間等で料金と容量が変わるため自動価格入力対象外。",
        "verifiedAt": "2026-12-23",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 3,
            "price": 1958
          },
          {
            "maxGB": 30,
            "price": 4246
          }
        ],
        "conditions": "5～18歳の新規契約、または対象年齢・条件でのガラケーからのりかえ／機種変更、60歳以上の対象条件あり。家族回線数・PayPayカード種別等で割引が変わり、一部割引と併用不可。",
        "voice": "国内通話 22円／30秒（無料通話・通話オプションの対象条件は公式確認）。",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      }
    ],
    "discounts": [
      {
        "name": "新みんな家族割",
        "detail": "対象プラン・同一グループ回線数により割引。ペイトク2／テイガク無制限は3回線以上で1,210円、2回線で660円。ミニフィット2は3回線以上で550円。",
        "url": "https://www.softbank.jp/mobile/price_plan/"
      },
      {
        "name": "おうち割 光セット",
        "detail": "対象のSoftBank 光／SoftBank Air等とのセット割。対象プラン・指定オプション等の条件あり。",
        "url": "https://www.softbank.jp/mobile/campaigns/list/ouchiwari/"
      },
      {
        "name": "PayPayカード割",
        "detail": "通常カード330円／月、PayPayカード ゴールド550円／月。カード種別・支払方法・連携条件を確認。",
        "url": "https://www.softbank.jp/mobile/price_plan/"
      },
      {
        "name": "おうちスマホ割（期間限定施策）",
        "detail": "対象の固定通信サービス新規加入等の条件あり。新みんな家族割など併用不可の場合があるため個別確認。",
        "url": "https://www.softbank.jp/mobile/price_plan/data/teigaku-museigen/"
      }
    ],
    "support": [
      {
        "name": "ソフトバンクショップ",
        "detail": "対面での料金相談・契約・機種変更・初期設定"
      },
      {
        "name": "My SoftBank",
        "detail": "契約内容・請求・データ利用量の確認と各種手続き"
      },
      {
        "name": "ソフトバンクオンラインショップ",
        "detail": "端末購入・新規契約・乗り換え手続き"
      }
    ]
  },
  {
    "id": "rakuten",
    "name": "楽天モバイル",
    "brand": "楽天",
    "group": "major",
    "type": "MNO・大手通信会社",
    "company": "楽天モバイル株式会社",
    "parent": "楽天グループ",
    "network": "楽天自社回線（一部エリアでパートナー回線）",
    "channel": "楽天モバイルショップ・量販店・オンライン",
    "summary": "楽天モバイルの自社回線サービス。Rakuten最強プランを中心に、家族割・年齢別プログラム・楽天ポイント特典や、店舗／オンラインの申込サポートを確認します。",
    "status": "現行ブランド",
    "website": "https://network.mobile.rakuten.co.jp/",
    "plans": [
      {
        "name": "Rakuten最強プラン",
        "detail": "月間データ利用量に応じて3GB・20GB・無制限の3段階で料金が決まるプラン。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 3,
            "price": 1078
          },
          {
            "maxGB": 20,
            "price": 2178
          },
          {
            "maxGB": 9999,
            "price": 3278
          }
        ],
        "capacity": "無制限（3GB・20GBで段階制）",
        "voice": "Rakuten Linkアプリ利用時の国内通話無料（対象外番号あり）。OS標準電話アプリは従量課金。",
        "sim": "音声SIM／eSIM",
        "conditions": "最強家族割、最強青春割、最強こども割、最強シニアプログラム等は対象条件・併用を公式確認。",
        "addons": "15分かけ放題等。",
        "extra": "海外ローミング2GB／月等。通信エリア・公平利用条件を確認。",
        "initial": "契約事務手数料等は公式確認。",
        "url": "https://network.mobile.rakuten.co.jp/fee/saikyo-plan/detail/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "Rakuten最強U-NEXT",
        "detail": "Rakuten最強プランのデータ無制限とU-NEXT見放題プランをセット。家族割適用時の料金・ポイント条件は公式で確認。",
        "capacity": "ギガ無制限＋U-NEXT",
        "voice": "Rakuten Linkの国内通話条件等は公式確認。",
        "sim": "音声SIM／eSIM",
        "conditions": "U-NEXTサービス条件、セット特典・キャンペーンを公式確認。",
        "extra": "利用条件・速度制御等は公式確認。",
        "initial": "公式確認。",
        "url": "https://network.mobile.rakuten.co.jp/fee/unext/",
        "verifiedAt": "2026-12-23",
        "price": 4378,
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "discounts": [
      {
        "name": "最強家族割",
        "detail": "家族グループ条件・対象回線を確認",
        "url": "https://network.mobile.rakuten.co.jp/fee/saikyo-plan/"
      },
      {
        "name": "最強こどもプログラム",
        "detail": "対象年齢・利用量・エントリー条件あり",
        "url": "https://network.mobile.rakuten.co.jp/campaign/"
      },
      {
        "name": "最強青春／シニアプログラム",
        "detail": "対象年齢・条件を公式ページで確認",
        "url": "https://network.mobile.rakuten.co.jp/campaign/"
      }
    ],
    "support": [
      {
        "name": "楽天モバイルショップ",
        "detail": "対面での相談・手続き"
      },
      {
        "name": "my 楽天モバイル",
        "detail": "契約・料金・データ利用量の確認"
      },
      {
        "name": "オンライン申込サポート",
        "detail": "電話・ビデオ通話で相談しながら申込手続き"
      }
    ],
    "theme": "rakuten"
  },
  {
    "id": "ahamo",
    "name": "ahamo",
    "brand": "ahamo",
    "group": "online",
    "type": "オンライン専用ブランド",
    "company": "株式会社NTTドコモ",
    "parent": "NTT株式会社",
    "network": "ドコモ回線",
    "channel": "オンライン中心",
    "summary": "ドコモが提供するオンライン中心の料金ブランド。データ容量・通話条件・サポート条件を確認します。",
    "status": "現行ブランド",
    "website": "https://ahamo.com/",
    "plans": [
      {
        "name": "ahamo（40GB／60GB／120GB段階制）",
        "detail": "40GBから開始し、利用量に応じて60GB・120GBへ自動切替。5分以内の国内通話無料。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 40,
            "price": 3135
          },
          {
            "maxGB": 60,
            "price": 4125
          },
          {
            "maxGB": 120,
            "price": 5115
          }
        ],
        "capacity": "40GB／60GB／120GB",
        "voice": "5分以内の国内通話無料。超過後22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "割引・還元施策は対象サービス、契約時期、dポイント条件を公式確認。",
        "addons": "かけ放題オプション等。",
        "extra": "海外データ通信40GBまで。120GB超過後は通信制限。",
        "initial": "事務手数料0円。端末代金等別途。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://ahamo.com/plan/index.html",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "theme": "ahamo"
  },
  {
    "id": "linemo",
    "name": "LINEMO",
    "brand": "LINEMO",
    "group": "online",
    "type": "オンライン専用ブランド",
    "company": "ソフトバンク株式会社",
    "parent": "ソフトバンクグループ",
    "network": "ソフトバンク回線",
    "channel": "オンライン",
    "summary": "ソフトバンクが提供するオンライン専用ブランド。料金プランや通話オプションを確認します。",
    "status": "現行ブランド",
    "website": "https://www.linemo.jp/",
    "plans": [
      {
        "name": "LINEMOベストプラン",
        "detail": "3GBまで990円、3GB超〜10GBまで2,090円の段階制。LINEギガフリー。",
        "priceMode": "tiered",
        "tiers": [
          {
            "maxGB": 3,
            "price": 990
          },
          {
            "maxGB": 10,
            "price": 2090
          }
        ],
        "capacity": "最大10GB",
        "voice": "国内通話 22円／30秒。通話オプション別途。",
        "sim": "音声SIM／eSIM",
        "conditions": "通話オプション割引キャンペーン等の対象・期間は公式確認。",
        "addons": "通話準定額・通話定額等。",
        "extra": "LINEギガフリー対象外通信・速度制御条件あり。",
        "initial": "オンライン申込の手数料・条件は公式確認。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.linemo.jp/plan/index.html",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "LINEMOベストプランV",
        "detail": "30GB。5分以内の国内通話定額付き。",
        "price": 2970,
        "capacity": "30GB",
        "voice": "5分以内の国内通話無料。超過後22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "通話オプション・キャンペーンの適用条件は公式確認。",
        "addons": "通話定額等。",
        "extra": "LINEギガフリー対象外通信・速度制御条件あり。",
        "initial": "オンライン申込の手数料・条件は公式確認。",
        "url": "https://www.linemo.jp/plan/index.html",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "theme": "linemo"
  },
  {
    "id": "povo",
    "name": "povo",
    "brand": "povo",
    "group": "online",
    "type": "オンライン専用ブランド",
    "company": "KDDI株式会社",
    "parent": "KDDIグループ",
    "network": "au回線",
    "channel": "オンライン",
    "summary": "KDDIが提供するトッピング型のオンラインブランド。基本料金・トッピング・有効期間を確認します。",
    "status": "現行ブランド",
    "website": "https://povo.jp/",
    "plans": [
      {
        "name": "povo2.0（基本料0円＋データトッピング）",
        "detail": "基本料0円のベースプランに、必要なデータ・通話トッピングを都度またはサブスクで追加する方式。月額固定プランではありません。",
        "capacity": "トッピングごとに容量・有効期間が異なる",
        "voice": "国内通話 22円／30秒。5分以内通話かけ放題550円／月、通話かけ放題1,650円／月など。",
        "sim": "音声SIM／eSIM。データ専用プランは別条件。",
        "conditions": "180日間以上有料トッピング購入等がない場合の利用停止・契約解除条件あり。詳細は公式規約確認。",
        "addons": "通話トッピング、留守番電話、サブスクトッピング等。",
        "extra": "代表的なトッピング：3GB/30日990円、5GB/30日1,380円、30GB/30日2,780円、60GB/365日13,200円、120GB/365日21,600円、360GB/365日26,400円、使い放題24時間330円。販売内容は随時変動。",
        "initial": "基本料0円。トッピング購入時に決済。",
        "cancel": "トッピング途中解約・日割返金不可。有効期限、未購入期間の利用停止条件を確認。",
        "url": "https://povo.jp/topping-simulator/",
        "toppings": [
          {
            "name": "データ追加1GB（7日間）",
            "price": 390,
            "validity": "7日"
          },
          {
            "name": "データ追加3GB（30日間）",
            "price": 990,
            "validity": "30日"
          },
          {
            "name": "データ追加5GB（30日間）",
            "price": 1380,
            "validity": "30日"
          },
          {
            "name": "データ追加30GB（30日間）",
            "price": 2780,
            "validity": "30日"
          },
          {
            "name": "データ追加60GB（90日間）",
            "price": 6490,
            "validity": "90日"
          },
          {
            "name": "データ追加90GB（90日間）",
            "price": 7980,
            "validity": "90日"
          },
          {
            "name": "データ追加300GB（90日間）",
            "price": 9834,
            "validity": "90日"
          },
          {
            "name": "データ追加60GB（365日間）",
            "price": 13200,
            "validity": "365日"
          },
          {
            "name": "データ追加120GB（365日間）",
            "price": 21600,
            "validity": "365日"
          },
          {
            "name": "データ追加360GB（365日間）",
            "price": 26400,
            "validity": "365日"
          },
          {
            "name": "データ追加1.32TB（365日間）",
            "price": 39240,
            "validity": "365日"
          },
          {
            "name": "データ使い放題（24時間）",
            "price": 330,
            "validity": "24時間"
          },
          {
            "name": "データ使い放題（6時間）",
            "price": 250,
            "validity": "6時間"
          }
        ],
        "verifiedAt": "2026-12-23",
        "priceMode": "usage",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "theme": "povo"
  },
  {
    "id": "ymobile",
    "name": "ワイモバイル",
    "brand": "Y!",
    "group": "sub",
    "type": "サブブランド",
    "company": "ソフトバンク株式会社",
    "parent": "ソフトバンクグループ",
    "network": "ソフトバンク回線",
    "channel": "ワイモバイルショップ・取扱店・オンライン",
    "summary": "ソフトバンク回線を利用するサブブランド。シンプル3 S／M／Lを中心に、データくりこし、LYPプレミアム、PayPayカード割、家族割引・おうち割などを組み合わせて検討できます。",
    "status": "現行ブランド",
    "website": "https://www.ymobile.jp/",
    "theme": "ymobile",
    "plans": [
      {
        "name": "シンプル3 S",
        "detail": "5GB。余ったデータ容量は翌月にくりこし可能。",
        "price": 3278,
        "capacity": "5GB",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "おうち割 光セット（A）、家族割引サービス（2回線目以降）、PayPayカード割等。併用不可条件に注意。",
        "addons": "だれとでも定額＋／スーパーだれとでも定額＋等。",
        "extra": "データ増量オプション等あり。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.ymobile.jp/plan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "シンプル3 M",
        "detail": "30GB。余ったデータ容量は翌月にくりこし可能。",
        "price": 4378,
        "capacity": "30GB",
        "voice": "国内通話 22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "おうち割 光セット（A）、家族割引サービス、PayPayカード割、親子割等。対象・期間・併用条件を確認。",
        "addons": "通話オプション等。",
        "extra": "データ増量オプション等あり。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.ymobile.jp/plan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "シンプル3 L",
        "detail": "35GB。1回10分以内の国内通話無料特典付き。",
        "price": 5478,
        "capacity": "35GB",
        "voice": "1回10分以内の国内通話無料。超過後22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "おうち割 光セット（A）、家族割引サービス、PayPayカード割、親子割等。対象・期間・併用条件を確認。",
        "addons": "通話オプション等。",
        "extra": "データ増量オプション等あり。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.ymobile.jp/plan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "discounts": [
      {
        "name": "おうち割 光セット（A）",
        "detail": "対象のSoftBank 光／SoftBank Air等とのセット割。シンプル3は1,650円／月割引。家族割引等とは重複不可。固定回線側の指定オプション等が別途必要。",
        "url": "https://www.ymobile.jp/plan/discount/ouchiwari/"
      },
      {
        "name": "家族割引サービス",
        "detail": "対象プランの2回線目以降が1,100円／月割引。おうち割 光セット（A）等とは重複不可。",
        "url": "https://www.ymobile.jp/plan/discount/kazoku/"
      },
      {
        "name": "PayPayカード割",
        "detail": "通常カード330円／月、PayPayカード ゴールド770円／月（ゴールド割引と増額特典の合算例）。カード種別・期間・対象条件を確認。",
        "url": "https://www.ymobile.jp/plan/"
      },
      {
        "name": "超！おトク割",
        "detail": "シンプル3 M／Lが加入翌月から12カ月間1,100円／月割引。おうち割・家族割等との重複不可。受付期間・適用条件を確認。",
        "url": "https://www.ymobile.jp/cp/cho-otokuwari/"
      },
      {
        "name": "ワイモバ親子割",
        "detail": "対象年齢5～18歳と家族のシンプル3 M／Lが条件を満たす場合、13カ月目まで1,100円／月割引。Sは対象外。",
        "url": "https://www.ymobile.jp/plan/"
      }
    ],
    "support": [
      {
        "name": "ワイモバイルショップ・取扱店",
        "detail": "対面での料金相談・契約・機種変更・初期設定"
      },
      {
        "name": "My Y!mobile",
        "detail": "契約内容・請求・データ利用量の確認と各種手続き"
      },
      {
        "name": "ワイモバイルオンラインストア",
        "detail": "端末購入・SIM／eSIM申込・乗り換え手続き"
      }
    ]
  },
  {
    "id": "uqmobile",
    "name": "UQ mobile",
    "brand": "UQ",
    "group": "sub",
    "type": "サブブランド",
    "company": "KDDI株式会社／沖縄セルラー電話株式会社",
    "parent": "KDDIグループ",
    "network": "au回線",
    "channel": "店舗・オンライン",
    "summary": "KDDIのサブブランド。自宅セット割・家族セット割などの条件を確認します。",
    "status": "現行ブランド",
    "website": "https://www.uqwimax.jp/mobile/",
    "plans": [
      {
        "name": "トクトクプラン2",
        "detail": "基本30GB。月間データ利用量5GB以下の月は追加割引。",
        "price": 4048,
        "capacity": "最大30GB",
        "voice": "国内通話 22円／30秒。通話オプション別途。",
        "sim": "音声SIM／eSIM",
        "conditions": "自宅セット割1,100円または家族セット割550円（併用不可）、au PAYカードお支払い割220円。5GB以下の月は追加1,100円割引。",
        "addons": "通話パック60・通話放題ライト・通話放題等。",
        "extra": "容量超過後は最大1Mbps、さらに40GB超で最大128kbpsの条件あり。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "cancel": "契約約款・解約条件を公式確認。",
        "url": "https://www.uqwimax.jp/mobile/plan/tokutoku2/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "コミコミプランバリュー",
        "detail": "35GBと1回10分以内の国内通話定額、Pontaパス等を含む。",
        "price": 3828,
        "capacity": "35GB",
        "voice": "1回10分以内の国内通話無料。超過後22円／30秒。",
        "sim": "音声SIM／eSIM",
        "conditions": "UQコミコミおトク割：新規加入で最大13カ月間660円割引。au PAYゴールドカード会員条件で14カ月目以降の特典あり。",
        "addons": "Pontaパス等を含む。",
        "extra": "容量超過後最大1Mbps、50GB超で最大128kbpsの条件あり。",
        "initial": "契約事務手数料等は手続き方法により異なる。",
        "url": "https://www.uqwimax.jp/mobile/plan/komikomi-pv/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "theme": "uqmobile"
  },
  {
    "id": "iijmio",
    "name": "IIJmio",
    "brand": "IIJ",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社インターネットイニシアティブ",
    "parent": "IIJグループ",
    "network": "ドコモ回線・au回線（プランによる）",
    "channel": "オンライン・一部店頭",
    "summary": "音声SIM・データSIMなどを提供するMVNO。プランごとの回線タイプと端末セットを確認します。",
    "status": "現行ブランド",
    "website": "https://www.iijmio.jp/",
    "plans": [
      {
        "name": "2ギガプラン（音声SIM）",
        "price": 850,
        "capacity": "2GB",
        "detail": "2GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "5ギガプラン（音声SIM）",
        "price": 950,
        "capacity": "5GB",
        "detail": "5GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "10ギガプラン（音声SIM）",
        "price": 1400,
        "capacity": "10GB",
        "detail": "10GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "15ギガプラン（音声SIM）",
        "price": 1600,
        "capacity": "15GB",
        "detail": "15GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "25ギガプラン（音声SIM）",
        "price": 2000,
        "capacity": "25GB",
        "detail": "25GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "35ギガプラン（音声SIM）",
        "price": 2400,
        "capacity": "35GB",
        "detail": "35GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "45ギガプラン（音声SIM）",
        "price": 3300,
        "capacity": "45GB",
        "detail": "45GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "55ギガプラン（音声SIM）",
        "price": 3900,
        "capacity": "55GB",
        "detail": "55GB・音声SIM／音声eSIM。余ったデータは翌月繰越。",
        "voice": "国内通話 11円／30秒（専用アプリ等の条件を公式確認）。",
        "sim": "音声SIM／音声eSIM",
        "conditions": "家族割・通話定額・期間限定キャンペーンは公式確認。",
        "addons": "通話定額5分＋・10分＋・かけ放題＋等。",
        "extra": "データシェア・繰越対応。",
        "initial": "初期費用・SIM発行手数料等は申込条件を確認。",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ],
    "theme": "iijmio"
  },
  {
    "id": "bic-sim",
    "name": "BIC SIM",
    "brand": "BIC",
    "group": "mvno",
    "type": "MVNO・販売ブランド",
    "company": "株式会社ラネット（IIJのサービスを利用）",
    "parent": "ビックカメラグループ",
    "network": "IIJmioの回線タイプに準拠",
    "channel": "ビックカメラ店頭・オンライン",
    "summary": "ビックカメラで取り扱うSIMサービス。IIJmioとのサービス・特典の違いを確認します。",
    "status": "現行ブランド",
    "website": "https://www.biccamera.com/bc/c/service/bicsim/"
  },
  {
    "id": "mineo",
    "name": "mineo",
    "brand": "mineo",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社オプテージ",
    "parent": "関西電力グループ",
    "network": "ドコモ・au・ソフトバンク回線（プランによる）",
    "channel": "オンライン・一部店頭",
    "summary": "複数の回線タイプを選べるMVNO。データ容量・速度・独自サービスを確認します。",
    "status": "現行ブランド",
    "website": "https://mineo.jp/",
    "plans": [
      {
        "name": "マイピタ 3GB（デュアルタイプ）",
        "price": 1298,
        "capacity": "3GB",
        "detail": "3GB・音声通話＋データ通信。余ったデータは翌月繰越。",
        "voice": "国内通話料別途。通話オプションあり。",
        "sim": "デュアルタイプ（音声＋データ）",
        "conditions": "家族割・複数回線割・キャンペーンは対象条件を公式確認。",
        "addons": "パケット放題サービス、通話オプション等。",
        "extra": "容量超過後最大200kbps。",
        "initial": "契約事務手数料・SIM発行料等は公式確認。",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "マイピタ 7GB（デュアルタイプ）",
        "price": 1518,
        "capacity": "7GB",
        "detail": "7GB・音声通話＋データ通信。余ったデータは翌月繰越。",
        "voice": "国内通話料別途。通話オプションあり。",
        "sim": "デュアルタイプ（音声＋データ）",
        "conditions": "家族割・複数回線割・キャンペーンは対象条件を公式確認。",
        "addons": "パケット放題サービス、通話オプション等。",
        "extra": "容量超過後最大200kbps。",
        "initial": "契約事務手数料・SIM発行料等は公式確認。",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "マイピタ 15GB（デュアルタイプ）",
        "price": 1958,
        "capacity": "15GB",
        "detail": "15GB・音声通話＋データ通信。余ったデータは翌月繰越。",
        "voice": "国内通話料別途。通話オプションあり。",
        "sim": "デュアルタイプ（音声＋データ）",
        "conditions": "家族割・複数回線割・キャンペーンは対象条件を公式確認。",
        "addons": "パケット放題サービス、通話オプション等。",
        "extra": "容量超過後最大200kbps。",
        "initial": "契約事務手数料・SIM発行料等は公式確認。",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "マイピタ 30GB（デュアルタイプ）",
        "price": 2178,
        "capacity": "30GB",
        "detail": "30GB・音声通話＋データ通信。余ったデータは翌月繰越。",
        "voice": "国内通話料別途。通話オプションあり。",
        "sim": "デュアルタイプ（音声＋データ）",
        "conditions": "家族割・複数回線割・キャンペーンは対象条件を公式確認。",
        "addons": "パケット放題サービス、通話オプション等。",
        "extra": "容量超過後最大200kbps。",
        "initial": "契約事務手数料・SIM発行料等は公式確認。",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "マイピタ 50GB（デュアルタイプ）",
        "price": 2948,
        "capacity": "50GB",
        "detail": "50GB・音声通話＋データ通信。余ったデータは翌月繰越。",
        "voice": "国内通話料別途。通話オプションあり。",
        "sim": "デュアルタイプ（音声＋データ）",
        "conditions": "家族割・複数回線割・キャンペーンは対象条件を公式確認。",
        "addons": "パケット放題サービス、通話オプション等。",
        "extra": "容量超過後最大200kbps。",
        "initial": "契約事務手数料・SIM発行料等は公式確認。",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "マイそく スタンダード",
        "price": 990,
        "capacity": "データ無制限（最大1.5Mbps）",
        "detail": "通信速度で選ぶデータ無制限系プラン。平日12時台は最大32kbps。",
        "voice": "音声通話付き。通話料別途。",
        "sim": "デュアルタイプ／シングルタイプの区分を公式確認。",
        "conditions": "3日間で10GB以上利用時など速度制限あり。",
        "extra": "平日12〜13時は最大32kbps（プレミアムを除く）。",
        "initial": "契約事務手数料等は公式確認。",
        "url": "https://mineo.jp/price/mysoku/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      },
      {
        "name": "マイそく プレミアム",
        "price": 2200,
        "capacity": "データ無制限（最大5Mbps）",
        "detail": "通信速度で選ぶデータ無制限系プラン。平日12時台は最大200kbps。",
        "voice": "音声通話付き。通話料別途。",
        "sim": "デュアルタイプ／シングルタイプの区分を公式確認。",
        "conditions": "3日間で10GB以上利用時など速度制限あり。",
        "extra": "平日12〜13時は最大200kbps。",
        "initial": "契約事務手数料等は公式確認。",
        "url": "https://mineo.jp/price/mysoku/",
        "verifiedAt": "2026-12-23",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      }
    ],
    "theme": "mineo"
  },
  {
    "id": "aeon",
    "name": "イオンモバイル",
    "brand": "AEON",
    "group": "mvno",
    "type": "MVNO",
    "company": "イオンリテール株式会社",
    "parent": "イオングループ",
    "network": "ドコモ・au回線（タイプによる）",
    "channel": "イオン店舗・オンライン",
    "summary": "全国のイオン店舗でも相談できるMVNO。容量の選択肢や家族シェアを確認します。",
    "status": "現行ブランド",
    "website": "https://aeonmobile.jp/",
    "plans": [
      {
        "name": "音声プラン（容量選択）",
        "detail": "0.5GB〜150GBから選べる音声SIM向け月額プラン。家族でデータ容量を分け合うシェア音声プランも選択可能。",
        "priceMode": "capacity",
        "capacity": "0.5GB〜150GB（容量選択制）",
        "capacityOptions": [
          {
            "capacity": "0.5GB",
            "price": 803
          },
          {
            "capacity": "1GB",
            "price": 858
          },
          {
            "capacity": "2GB",
            "price": 968
          },
          {
            "capacity": "3GB",
            "price": 1078
          },
          {
            "capacity": "4GB",
            "price": 1188
          },
          {
            "capacity": "5GB",
            "price": 1298
          },
          {
            "capacity": "6GB",
            "price": 1408
          },
          {
            "capacity": "7GB",
            "price": 1518
          },
          {
            "capacity": "8GB",
            "price": 1628
          },
          {
            "capacity": "9GB",
            "price": 1738
          },
          {
            "capacity": "10GB",
            "price": 1848
          },
          {
            "capacity": "20GB",
            "price": 1958
          },
          {
            "capacity": "30GB",
            "price": 2508
          },
          {
            "capacity": "40GB",
            "price": 3058
          },
          {
            "capacity": "50GB",
            "price": 3608
          },
          {
            "capacity": "60GB",
            "price": 4158
          },
          {
            "capacity": "70GB",
            "price": 4708
          },
          {
            "capacity": "80GB",
            "price": 5258
          },
          {
            "capacity": "90GB",
            "price": 5808
          },
          {
            "capacity": "100GB",
            "price": 6358
          },
          {
            "capacity": "150GB",
            "price": 9108
          }
        ],
        "voice": "国内通話 11円／30秒（一部対象外番号あり）。",
        "addons": "定額かけ放題オプションあり。料金・対象通話は公式確認。",
        "extra": "高速データ容量超過後は最大200kbps。余ったデータの繰越・シェア条件は契約タイプを確認。",
        "conditions": "音声プランは1人利用、シェア音声プランは複数SIMで容量共有。ドコモ回線／au回線を選択。イオンゴールドカード割等は対象条件を確認。",
        "sim": "音声SIM／データSIM／シェア音声プラン。ドコモ・au回線（タイプ別）。",
        "initial": "SIMカード1回線につき3,300円（税込）。エントリーパッケージ等の例外あり。",
        "cancel": "契約期間・解約条件は最新の重要事項説明書を確認。",
        "url": "https://aeonmobile.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "シェア音声プラン（容量選択）",
        "detail": "1人目の音声SIMを基本に、2〜8人でデータ容量を分け合うプラン。回線数に応じた追加SIM料金・音声利用料が発生。",
        "priceMode": "capacity",
        "capacity": "1GB〜150GB（合計容量を共有）",
        "capacityOptions": [
          {
            "capacity": "1GB",
            "price": 1188
          },
          {
            "capacity": "2GB",
            "price": 1298
          },
          {
            "capacity": "3GB",
            "price": 1408
          },
          {
            "capacity": "4GB",
            "price": 1518
          },
          {
            "capacity": "5GB",
            "price": 1628
          },
          {
            "capacity": "6GB",
            "price": 1738
          },
          {
            "capacity": "7GB",
            "price": 1848
          },
          {
            "capacity": "8GB",
            "price": 1958
          },
          {
            "capacity": "9GB",
            "price": 2068
          },
          {
            "capacity": "10GB",
            "price": 2178
          },
          {
            "capacity": "20GB",
            "price": 2288
          },
          {
            "capacity": "30GB",
            "price": 2838
          },
          {
            "capacity": "40GB",
            "price": 3388
          },
          {
            "capacity": "50GB",
            "price": 3938
          },
          {
            "capacity": "60GB",
            "price": 4488
          },
          {
            "capacity": "70GB",
            "price": 5038
          },
          {
            "capacity": "80GB",
            "price": 5588
          },
          {
            "capacity": "90GB",
            "price": 6138
          },
          {
            "capacity": "100GB",
            "price": 6688
          },
          {
            "capacity": "150GB",
            "price": 9438
          }
        ],
        "voice": "音声SIM追加分は1人につき月額220円（税込）。国内通話11円／30秒。",
        "addons": "SIMカード追加料金・定額かけ放題は人数とSIM種別で異なる。",
        "extra": "2〜8人でデータ容量を共有。SIM追加料・音声利用料が別途加算されます。",
        "conditions": "1人目のシェア基本料に、追加SIM利用料・音声利用料を加算。人数別の合計額は公式料金表で確認。",
        "sim": "音声SIM・データSIMを組み合わせ可能。ドコモ・au回線（タイプ別）。",
        "initial": "SIMカード1回線につき3,300円（税込）。",
        "cancel": "契約条件・SIM追加／削除手続きは公式確認。",
        "url": "https://aeonmobile.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ]
  },
  {
    "id": "biglobe",
    "name": "BIGLOBEモバイル",
    "brand": "BIGLOBE",
    "group": "mvno",
    "type": "MVNO",
    "company": "ビッグローブ株式会社",
    "parent": "KDDIグループ",
    "network": "ドコモ・au回線（タイプによる）",
    "channel": "オンライン・一部店頭",
    "summary": "音声SIMなどを提供するMVNO。エンタメ系オプションや回線タイプを確認します。",
    "status": "現行ブランド",
    "website": "https://join.biglobe.ne.jp/mobile/",
    "plans": [
      {
        "name": "音声通話SIM（ベーシック）",
        "detail": "電話番号付きの音声通話SIM。タイプA（au回線）・タイプD（ドコモ回線）。",
        "priceMode": "capacity",
        "capacity": "1GB／3GB／6GB",
        "capacityOptions": [
          {
            "capacity": "1GB",
            "price": 1078
          },
          {
            "capacity": "3GB",
            "price": 1320
          },
          {
            "capacity": "6GB",
            "price": 1870
          }
        ],
        "sim": "音声SIM／音声eSIM（対応条件は公式確認）",
        "voice": "国内通話料・通話オプションは別途。",
        "conditions": "初月無料。2回線目以降のモバイル複数回線割等は対象条件を確認。",
        "extra": "余ったデータ容量は翌月繰越。エンタメフリー・オプション等は別料金。",
        "url": "https://join.biglobe.ne.jp/mobile/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "データSIM（ベーシック）",
        "detail": "音声通話を使わないデータ通信専用SIM。",
        "priceMode": "capacity",
        "capacity": "3GB／6GB／12GB／20GB／30GB",
        "capacityOptions": [
          {
            "capacity": "3GB",
            "price": 990
          },
          {
            "capacity": "6GB",
            "price": 1595
          },
          {
            "capacity": "12GB",
            "price": 2970
          },
          {
            "capacity": "20GB",
            "price": 4950
          },
          {
            "capacity": "30GB",
            "price": 7425
          }
        ],
        "sim": "データSIM／SMS付きデータSIM（タイプ・回線により異なる）",
        "voice": "音声通話なし。SMS機能の有無・料金はSIMタイプ別に公式確認。",
        "conditions": "データSIMはタイプD等、利用可能な回線・容量に制限あり。",
        "extra": "シェアSIMの追加料金は別プラン項目を参照。",
        "url": "https://join.biglobe.ne.jp/mobile/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "sms-data"
      },
      {
        "name": "シェアSIM追加（音声）",
        "detail": "3GB以上のシェア可能プランに追加する音声SIM。主回線のデータ容量を複数SIMで共有。",
        "price": 990,
        "capacity": "主回線のデータ容量を共有",
        "sim": "音声シェアSIM",
        "voice": "音声通話料・SMS送信料は別途。",
        "conditions": "音声通話SIMのシェア可能プランに最大4枚追加。",
        "extra": "追加手数料3,300円／枚、SIMカード準備料433円／枚。",
        "url": "https://join.biglobe.ne.jp/mobile/plan/share-sim/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "シェアSIM追加（データ）",
        "detail": "主回線のデータ容量を共有するデータ専用SIM。",
        "price": 220,
        "capacity": "主回線のデータ容量を共有",
        "sim": "データシェアSIM",
        "voice": "音声通話なし。SMS機能なし。",
        "conditions": "3GB以上のシェア可能プラン。タイプDのみ。最大4枚。",
        "extra": "追加手数料3,300円／枚、SIMカード準備料433円／枚。",
        "url": "https://join.biglobe.ne.jp/mobile/plan/share-sim/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "verify"
      }
    ]
  },
  {
    "id": "nihon-tsushin",
    "name": "日本通信SIM",
    "brand": "日本通信",
    "group": "mvno",
    "type": "MVNO",
    "company": "日本通信株式会社",
    "parent": "独立系",
    "network": "ドコモ回線",
    "channel": "オンライン",
    "summary": "合理的な料金プランを掲げるMVNO。データ量・通話条件・追加データを確認します。",
    "status": "現行ブランド",
    "website": "https://www.nihontsushin.com/",
    "plans": [
      {
        "name": "合理的シンプル290プラン",
        "detail": "月額基本料290円で1GB付き。小容量利用向け。",
        "price": 290,
        "capacity": "1GB",
        "voice": "国内通話 11円／30秒。無料通話なし。",
        "addons": "5分かけ放題＋390円／月、月70分無料通話＋390円／月、通話かけ放題＋1,600円／月。",
        "extra": "追加データ1GBあたり220円。追加容量の上限等はマイページで設定。",
        "conditions": "ドコモ回線。音声SIM／eSIM。通話専用アプリ不要。",
        "sim": "音声SIM／eSIM（プランにより異なる）",
        "initial": "契約事務手数料・SIM発行料は申込窓口・キャンペーンにより異なるため公式確認。",
        "cancel": "最低利用期間・解約金・MNP転出条件は最新の重要事項説明書・約款を確認。",
        "verifiedAt": "2026-12-24",
        "url": "https://www.nihontsushin.com/service/index.html",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "合理的みんなのプラン",
        "detail": "20GB付き。5分かけ放題または月70分無料通話のいずれかを選択できる。",
        "price": 1390,
        "capacity": "20GB",
        "voice": "5分以内の国内通話無料、または月70分まで無料通話のいずれかを選択。超過分は11円／30秒。",
        "addons": "通話かけ放題＋1,600円／月。",
        "extra": "追加データ1GBあたり220円。",
        "conditions": "ドコモ回線。音声SIM／eSIM。無料通話方式は申込時に選択。",
        "sim": "音声SIM／eSIM（プランにより異なる）",
        "initial": "契約事務手数料・SIM発行料は申込窓口・キャンペーンにより異なるため公式確認。",
        "cancel": "最低利用期間・解約金・MNP転出条件は最新の重要事項説明書・約款を確認。",
        "verifiedAt": "2026-12-24",
        "url": "https://www.nihontsushin.com/service/index.html",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "合理的50GBプラン",
        "detail": "50GB付き。5分かけ放題または月70分無料通話を選択できる大容量プラン。",
        "price": 2178,
        "capacity": "50GB",
        "voice": "5分以内の国内通話無料、または月70分まで無料通話のいずれかを選択。超過分は11円／30秒。",
        "addons": "通話かけ放題＋1,200円／月。",
        "extra": "追加データ1GBあたり220円。",
        "conditions": "ドコモ回線。音声SIM／eSIM。無料通話方式は申込時に選択。",
        "sim": "音声SIM／eSIM（プランにより異なる）",
        "initial": "契約事務手数料・SIM発行料は申込窓口・キャンペーンにより異なるため公式確認。",
        "cancel": "最低利用期間・解約金・MNP転出条件は最新の重要事項説明書・約款を確認。",
        "verifiedAt": "2026-12-24",
        "url": "https://www.nihontsushin.com/service/index.html",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "ネットだけプラン",
        "detail": "音声通話なしのデータ通信専用プラン。20GBまで利用可能。",
        "price": 1200,
        "capacity": "20GB（データ専用）",
        "voice": "音声通話なし。",
        "addons": "音声通話オプションなし。",
        "extra": "1GB以下の月は119円。追加データは20GB単位1,200円。",
        "conditions": "ドコモ回線。データ通信専用SIM。",
        "sim": "データ専用SIM／eSIM",
        "initial": "契約事務手数料・SIM発行料は申込窓口・キャンペーンにより異なるため公式確認。",
        "cancel": "最低利用期間・解約金・MNP転出条件は最新の重要事項説明書・約款を確認。",
        "verifiedAt": "2026-12-24",
        "url": "https://www.nihontsushin.com/service/index.html",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      }
    ]
  },
  {
    "id": "bmobile",
    "name": "b-mobile",
    "brand": "b-mobile",
    "group": "mvno",
    "type": "MVNO",
    "company": "日本通信株式会社",
    "parent": "独立系",
    "network": "ドコモ・ソフトバンク回線（サービスによる）",
    "channel": "オンライン",
    "summary": "日本通信が提供するSIMブランド。サービスごとの回線・料金・受付状況を確認します。",
    "status": "現行ブランド・商品別確認",
    "website": "https://www.bmobile.ne.jp/"
  },
  {
    "id": "nuro",
    "name": "NUROモバイル",
    "brand": "NURO",
    "group": "mvno",
    "type": "MVNO",
    "company": "ソニーネットワークコミュニケーションズ株式会社",
    "parent": "ソニーグループ",
    "network": "ドコモ・au・ソフトバンク回線（プランによる）",
    "channel": "オンライン",
    "summary": "複数回線タイプのプランを提供するMVNO。容量・NEOプラン・回線タイプを確認します。",
    "status": "現行ブランド",
    "website": "https://mobile.nuro.jp/",
    "plans": [
      {
        "name": "バリュープラス VS（音声通話SIM）",
        "detail": "小容量の音声通話付きSIM。",
        "price": 792,
        "capacity": "3GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒（NUROモバイルでんわ）。",
        "conditions": "ドコモ・au・ソフトバンク回線。",
        "extra": "データ繰越対応。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円（SIMカードの場合）。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス VM（音声通話SIM）",
        "detail": "5GBの音声通話付きSIM。LINE対象機能のデータフリーとGigaプラス対象。",
        "price": 990,
        "capacity": "5GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒。",
        "addons": "5分490円／月、10分880円／月、かけ放題1,430円／月。",
        "conditions": "ドコモ・au・ソフトバンク回線。Gigaプラスは3か月ごとに3GB付与（手続き必要）。",
        "extra": "データ繰越、バリューデータフリー。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス VL（音声通話SIM）",
        "detail": "10GBの音声通話付きSIM。LINE対象機能のデータフリーとGigaプラス対象。",
        "price": 1485,
        "capacity": "10GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒。",
        "addons": "5分490円／月、10分880円／月、かけ放題1,430円／月。",
        "conditions": "ドコモ・au・ソフトバンク回線。Gigaプラスは3か月ごとに6GB付与（手続き必要）。",
        "extra": "データ繰越、バリューデータフリー。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス VLL（音声通話SIM）",
        "detail": "15GBの音声通話付きSIM。LINE対象機能のデータフリーとGigaプラス対象。",
        "price": 1790,
        "capacity": "15GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒。",
        "addons": "5分490円／月、10分880円／月、かけ放題1,430円／月。",
        "conditions": "ドコモ・au・ソフトバンク回線。Gigaプラスは3か月ごとに9GB付与（手続き必要）。",
        "extra": "データ繰越、バリューデータフリー。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス（データ＋SMS SIM）",
        "detail": "音声通話を使わずSMSとデータ通信を利用。",
        "priceMode": "capacity",
        "capacity": "3GB／5GB／10GB／15GB",
        "capacityOptions": [
          {
            "capacity": "3GB",
            "price": 792
          },
          {
            "capacity": "5GB",
            "price": 990
          },
          {
            "capacity": "10GB",
            "price": 1485
          },
          {
            "capacity": "15GB",
            "price": 1790
          }
        ],
        "sim": "データ通信＋SMS SIM",
        "simCategory": "sms-data",
        "voice": "音声通話なし。SMS送信料別途。",
        "conditions": "ドコモ・au回線。",
        "extra": "VM/VL/VLLはGigaプラス対象。データ繰越対応。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス（データ専用SIM）",
        "detail": "音声通話・SMSを使わないデータ専用SIM。",
        "priceMode": "capacity",
        "capacity": "3GB／5GB／10GB／15GB",
        "capacityOptions": [
          {
            "capacity": "3GB",
            "price": 627
          },
          {
            "capacity": "5GB",
            "price": 825
          },
          {
            "capacity": "10GB",
            "price": 1320
          },
          {
            "capacity": "15GB",
            "price": 1625
          }
        ],
        "sim": "データ通信専用SIM",
        "simCategory": "data",
        "voice": "音声通話なし。",
        "conditions": "ドコモ・au・ソフトバンク回線。",
        "extra": "VM/VL/VLLはGigaプラス対象。データ繰越対応。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス お試し（データ＋SMS）",
        "detail": "0.2GBの小容量お試しSIM。",
        "price": 495,
        "capacity": "0.2GB",
        "sim": "データ通信＋SMS SIM",
        "simCategory": "sms-data",
        "voice": "音声通話なし。",
        "conditions": "ドコモ・au回線。",
        "extra": "データ繰越・Gigaプラス対象外。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "バリュープラス お試し（データ専用）",
        "detail": "0.2GBの小容量お試しデータSIM。",
        "price": 330,
        "capacity": "0.2GB",
        "sim": "データ通信専用SIM",
        "simCategory": "data",
        "voice": "音声通話なし。",
        "conditions": "ドコモ・au・ソフトバンク回線。",
        "extra": "データ繰越・Gigaプラス対象外。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "NEOプラン",
        "detail": "35GBの音声通話付き上位プラン。NEOデータフリー・アップロード使い放題・Gigaプラス15GB対象。",
        "price": 2699,
        "capacity": "35GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒。",
        "addons": "5分490円／月、10分880円／月、かけ放題1,430円／月。",
        "conditions": "ドコモ・au・ソフトバンク回線。Gigaプラスは3か月ごとに15GB付与。",
        "extra": "NEOデータフリー、あげ放題、データ繰越。容量超過後最大1Mbps。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/neoplan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "NEOプランW",
        "detail": "55GBの音声通話付き大容量プラン。NEOデータフリー・アップロード使い放題・Gigaプラス15GB対象。",
        "price": 3980,
        "capacity": "55GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話11円／30秒。",
        "addons": "5分490円／月、10分880円／月、かけ放題1,430円／月。",
        "conditions": "ドコモ・au・ソフトバンク回線。Gigaプラスは3か月ごとに15GB付与。",
        "extra": "NEOデータフリー、あげ放題、データ繰越。容量超過後最大1Mbps。",
        "initial": "登録事務手数料3,300円＋SIMカード準備料440円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/neoplan/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "かけ放題ジャスト（5分）",
        "detail": "1GBと5分以内国内通話定額をセットにした音声プラン。",
        "price": 930,
        "capacity": "1GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "1回5分以内の国内通話が回数無制限。超過後11円／30秒。",
        "conditions": "ドコモ・au回線のみ。",
        "extra": "バリューデータフリー対象。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/kakeho/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "かけ放題ジャスト（10分）",
        "detail": "1GBと10分以内国内通話定額をセットにした音声プラン。",
        "price": 1320,
        "capacity": "1GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "1回10分以内の国内通話が回数無制限。超過後11円／30秒。",
        "conditions": "ドコモ・au回線のみ。",
        "extra": "バリューデータフリー対象。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/kakeho/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      },
      {
        "name": "かけ放題ジャスト（完全かけ放題）",
        "detail": "1GBと国内通話かけ放題をセットにした音声プラン。",
        "price": 1870,
        "capacity": "1GB",
        "sim": "音声通話付きSIM",
        "simCategory": "voice",
        "voice": "国内通話かけ放題。1回120分超は切断。対象外通話あり。",
        "conditions": "ドコモ・au回線のみ。",
        "extra": "バリューデータフリー対象外。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://mobile.nuro.jp/plan/kakeho/",
        "verifiedAt": "2026-12-24",
        "sharing": "容量の家族共通プールではなく、NUROモバイル利用者間のパケットギフトに対応。",
        "dataAddons": "容量チャージ：1GB 550円。"
      }
    ],
    "discounts": [
      {
        "name": "Gigaプラス",
        "detail": "対象プランで3か月ごとに追加データを受け取り。VM 3GB、VL 6GB、VLL 9GB、NEO 15GB。受取手続きが必要。",
        "url": "https://mobile.nuro.jp/option/giga-plus/"
      },
      {
        "name": "バリューデータフリー",
        "detail": "対象プランでLINEの対象機能の通信量をカウントしない。対象機能・プラン条件あり。",
        "url": "https://mobile.nuro.jp/option/"
      },
      {
        "name": "NEOデータフリー",
        "detail": "NEOプラン対象SNSの通信量をカウントしない。対象SNS・機能条件あり。",
        "url": "https://mobile.nuro.jp/plan/neoplan/"
      }
    ],
    "planNotes": "NUROモバイルは同一月額容量を家族で共有するファミリーシェアプランではなく、ユーザー間のパケットギフト機能。容量チャージは1GB 550円。通話定額オプションは5分490円・10分880円・かけ放題1,430円。"
  },
  {
    "id": "libmo",
    "name": "LIBMO",
    "brand": "LIBMO",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社TOKAIコミュニケーションズ",
    "parent": "TOKAIグループ",
    "network": "ドコモ回線",
    "channel": "オンライン・一部店頭",
    "summary": "TOKAIグループのMVNO。料金プラン・端末セット・光回線との関係を確認します。",
    "status": "現行ブランド",
    "website": "https://www.libmo.jp/",
    "plans": [
      {
        "name": "超なっとくプラン（音声通話SIM）",
        "detail": "音声通話・SMS・データ通信に対応。5GB〜60GBから選択。余ったデータは翌月繰越。",
        "priceMode": "capacity",
        "capacity": "5GB／10GB／20GB／40GB／60GB",
        "capacityOptions": [
          {
            "capacity": "5GB",
            "price": 990
          },
          {
            "capacity": "10GB",
            "price": 1540
          },
          {
            "capacity": "20GB",
            "price": 1980
          },
          {
            "capacity": "40GB",
            "price": 2970
          },
          {
            "capacity": "60GB",
            "price": 3960
          }
        ],
        "sim": "音声通話機能付きSIM（音声＋SMS＋データ）",
        "simCategory": "voice",
        "voice": "国内通話22円／30秒。",
        "addons": "5分かけ放題550円／月、10分かけ放題770円／月、かけ放題マックス1,430円／月。",
        "conditions": "LIBMO×光セット割／CATVセット割あり。容量別割引額と対象サービスを確認。",
        "extra": "データ繰越対応。データシェアオプションは対象外。",
        "initial": "契約事務手数料3,300円＋SIM発行手数料433円。",
        "cancel": "音声SIMを利用開始から1年以内に解約した場合、契約プラン月額料金1か月分相当。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://www.libmo.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      },
      {
        "name": "超なっとくプラン（データ専用SIM）",
        "detail": "音声通話を使わず、データ通信のみを利用するSIM。ライトプランは最大300kbps。",
        "priceMode": "capacity",
        "capacity": "ライト（最大300kbps）／5GB／10GB／20GB／40GB／60GB",
        "capacityOptions": [
          {
            "capacity": "ライト（最大300kbps）",
            "price": 660
          },
          {
            "capacity": "5GB",
            "price": 880
          },
          {
            "capacity": "10GB",
            "price": 1430
          },
          {
            "capacity": "20GB",
            "price": 1870
          },
          {
            "capacity": "40GB",
            "price": 2860
          },
          {
            "capacity": "60GB",
            "price": 3850
          }
        ],
        "sim": "データ通信専用SIM",
        "simCategory": "data",
        "voice": "音声通話なし。",
        "conditions": "LIBMO×光セット割／CATVセット割の対象可否は公式条件を確認。",
        "extra": "データ繰越対応（ライトを除く）。データシェアオプションは対象外。",
        "initial": "契約事務手数料3,300円＋SIM発行手数料433円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://www.libmo.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      },
      {
        "name": "超ゴーゴープラン（5分かけ放題）",
        "detail": "500MBと5分以内の国内通話定額を組み合わせた音声通話向けセットプラン。",
        "price": 1100,
        "capacity": "500MB",
        "sim": "音声通話機能付きSIM",
        "simCategory": "voice",
        "voice": "1回5分以内の国内通話が回数無制限。対象外通話あり。",
        "addons": "5分かけ放題を含む。",
        "conditions": "かけ放題サービス込みのセット料金。",
        "extra": "データ容量500MB。",
        "initial": "契約事務手数料3,300円＋SIM発行手数料433円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://www.libmo.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      },
      {
        "name": "超ゴーゴープラン（10分かけ放題）",
        "detail": "500MBと10分以内の国内通話定額を組み合わせた音声通話向けセットプラン。",
        "price": 1320,
        "capacity": "500MB",
        "sim": "音声通話機能付きSIM",
        "simCategory": "voice",
        "voice": "1回10分以内の国内通話が回数無制限。対象外通話あり。",
        "addons": "10分かけ放題を含む。",
        "conditions": "かけ放題サービス込みのセット料金。",
        "extra": "データ容量500MB。",
        "initial": "契約事務手数料3,300円＋SIM発行手数料433円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://www.libmo.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      },
      {
        "name": "超ゴーゴープラン（かけ放題マックス）",
        "detail": "500MBと国内通話かけ放題を組み合わせた音声通話向けセットプラン。",
        "price": 1980,
        "capacity": "500MB",
        "sim": "音声通話機能付きSIM",
        "simCategory": "voice",
        "voice": "国内通話かけ放題。対象外通話あり。",
        "addons": "かけ放題マックスを含む。",
        "conditions": "かけ放題サービス込みのセット料金。",
        "extra": "データ容量500MB。",
        "initial": "契約事務手数料3,300円＋SIM発行手数料433円。",
        "status": "現行・新規受付中",
        "availability": "new",
        "url": "https://www.libmo.jp/plan/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      },
      {
        "name": "SMS機能付きSIM（旧プラン）",
        "detail": "SMS機能付きデータSIM。現在は新規受付を終了しており、対象時期に契約した既存利用者向け。",
        "capacity": "契約時期・旧プランにより異なる",
        "sim": "SMS機能付きデータSIM",
        "simCategory": "sms-data",
        "voice": "音声通話なし。",
        "conditions": "2021年3月14日に新規受付終了。既存契約者のみ継続利用可能。",
        "status": "新規受付終了・既存契約者向け",
        "availability": "closed",
        "url": "https://www.libmo.jp/plan_renewal/",
        "verifiedAt": "2026-12-24",
        "sharing": "データシェアオプション対象外（公式案内）"
      }
    ],
    "discounts": [
      {
        "name": "LIBMO×光セット割",
        "detail": "対象のTOKAIグループ光回線サービスとのセット割。容量・プラン別の割引額と対象サービス、適用条件を確認。",
        "url": "https://www.libmo.jp/"
      },
      {
        "name": "LIBMO×CATVセット割",
        "detail": "対象ケーブルテレビサービスとのセット割。プラン別割引額と対象条件を確認。",
        "url": "https://www.libmo.jp/"
      }
    ],
    "planNotes": "現行プランは2026年10月20日開始の超なっとくプラン／超ゴーゴープラン。旧なっとくプラン等は既存契約者向け。SMS機能付きSIMは2021年3月14日新規受付終了。現行プランはデータシェアオプション対象外。"
  },
  {
    "id": "his",
    "name": "HISモバイル",
    "brand": "HIS",
    "group": "mvno",
    "type": "MVNO",
    "company": "H.I.S.Mobile株式会社",
    "parent": "HISグループ等",
    "network": "ドコモ・ソフトバンク回線（プランによる）",
    "channel": "オンライン・一部店頭",
    "summary": "旅行会社系のモバイルブランド。プランごとの回線・通話条件を確認します。",
    "status": "現行ブランド",
    "website": "https://his-mobile.com/",
    "plans": [
      {
        "name": "自由自在3.0プラン",
        "detail": "100MB〜30GBから容量を選べる音声SIMプラン。20GB・30GBは6分かけ放題込み。",
        "priceMode": "capacity",
        "capacity": "100MB〜30GB",
        "capacityOptions": [
          {
            "capacity": "100MB",
            "price": 280
          },
          {
            "capacity": "1GB",
            "price": 550
          },
          {
            "capacity": "3GB",
            "price": 770
          },
          {
            "capacity": "7GB",
            "price": 990
          },
          {
            "capacity": "10GB",
            "price": 1299
          },
          {
            "capacity": "20GB",
            "price": 1699
          },
          {
            "capacity": "30GB",
            "price": 1999
          }
        ],
        "voice": "国内通話 9円／30秒。20GB・30GBは6分かけ放題込み。",
        "addons": "6分かけ放題＋500円／月（20GB・30GBは基本料金に込み）。完全かけ放題＋1,480円／月。",
        "extra": "データ容量超過後の速度・追加データ条件は公式確認。",
        "conditions": "2026年9月17日提供開始。海外eSIM 4GB・15日間を年1回提供する付帯特典あり。対象国・条件を確認。",
        "sim": "音声SIM／eSIM（対応条件を公式確認）",
        "initial": "契約事務手数料・SIM発行料は申込窓口・キャンペーンにより異なるため公式確認。",
        "cancel": "最低利用期間・解約金・MNP転出条件は最新の重要事項説明書・約款を確認。",
        "verifiedAt": "2026-12-24",
        "url": "https://his-mobile.com/news20260828-2.html",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ]
  },
  {
    "id": "y-u-mobile",
    "name": "y.u mobile",
    "brand": "y.u",
    "group": "mvno",
    "type": "MVNO",
    "company": "Y.U-mobile株式会社",
    "parent": "U-NEXT・ヤマダホールディングス関連",
    "network": "ドコモ回線",
    "channel": "オンライン・一部店頭",
    "summary": "U-NEXTと連携したMVNO。データ繰越やサービスセット条件を確認します。",
    "status": "現行ブランド",
    "website": "https://www.yumobile.jp/"
  },
  {
    "id": "tone",
    "name": "トーンモバイル",
    "brand": "TONE",
    "group": "mvno",
    "type": "MVNO・独自サービス",
    "company": "ドリーム・トレイン・インターネット株式会社",
    "parent": "フリービットグループ",
    "network": "ドコモ回線等（商品により確認）",
    "channel": "オンライン・取扱店",
    "summary": "見守り機能など独自サービスを持つモバイルブランド。対象端末・機能条件を確認します。",
    "status": "現行ブランド・提供条件確認",
    "website": "https://tone.ne.jp/"
  },
  {
    "id": "nifmo",
    "name": "NifMo",
    "brand": "NifMo",
    "group": "mvno",
    "type": "MVNO",
    "company": "ニフティ株式会社",
    "parent": "ノジマグループ",
    "network": "ドコモ回線",
    "channel": "オンライン",
    "summary": "ニフティが提供するMVNOブランド。現行プラン・新規受付条件を確認します。",
    "status": "現行情報確認中",
    "website": "https://nifmo.nifty.com/"
  },
  {
    "id": "jcom",
    "name": "J:COM MOBILE",
    "brand": "J:COM",
    "group": "mvno",
    "type": "MVNO・ケーブル系",
    "company": "JCOM株式会社",
    "parent": "JCOMグループ",
    "network": "au回線等（サービス条件を確認）",
    "channel": "オンライン・J:COM窓口",
    "summary": "ケーブルテレビ事業者J:COMのモバイルサービス。J:COMサービスとのセット条件を確認します。",
    "status": "現行ブランド",
    "website": "https://www.jcom.co.jp/service/mobile/",
    "plans": [
      {
        "name": "J:COM MOBILE Aプラン ST／SU",
        "detail": "1GB・5GB・10GB・20GB・50GBから選べる音声プラン。対象J:COMサービス利用者はデータ盛で容量増量。",
        "priceMode": "capacity",
        "capacity": "1GB／5GB／10GB／20GB／50GB（データ盛適用で最大60GB）",
        "capacityOptions": [
          {
            "capacity": "1GB",
            "price": 1408
          },
          {
            "capacity": "5GB",
            "price": 1958
          },
          {
            "capacity": "10GB",
            "price": 2508
          },
          {
            "capacity": "20GB",
            "price": 3058
          },
          {
            "capacity": "50GB",
            "price": 3828
          }
        ],
        "voice": "国内通話 22円／30秒。",
        "addons": "5分かけ放題＋550円／月、60分かけ放題＋1,650円／月。",
        "extra": "容量超過後は1GB・5GBプラン最大200kbps、10GB・20GB・50GBプラン最大1Mbps。余った容量は翌月末まで繰越。",
        "conditions": "対象J:COMサービス（ネット・テレビ・電気・固定電話等）との組み合わせでデータ盛。容量増量後は5GB・10GB・20GB・30GB・60GB。家族全員適用等の詳細条件は公式確認。",
        "sim": "音声SIM（ST）／eSIM（SU）。au回線。",
        "initial": "契約事務手数料3,300円（税込）。AプランSU等、一部免除条件あり。",
        "cancel": "契約期間の縛りなし・契約解除料なし（詳細は重要事項説明書確認）。",
        "url": "https://www.jcom.co.jp/service/mobile/price/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      }
    ]
  },
  {
    "id": "qt",
    "name": "QTモバイル",
    "brand": "QT",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社QTnet",
    "parent": "九州電力グループ",
    "network": "ドコモ・au・ソフトバンク回線（タイプによる）",
    "channel": "店舗・オンライン",
    "summary": "九州を中心に店舗展開するMVNO。回線タイプ・九電やBBIQとのセット条件を確認します。",
    "status": "現行ブランド",
    "website": "https://www.qtmobile.jp/",
    "plans": [
      {
        "name": "データ＋通話コース",
        "detail": "ドコモ・au・ソフトバンクの3回線から選べる音声通話SIM。",
        "priceMode": "capacity",
        "capacity": "2GB／4GB／6GB／10GB／20GB／30GB／50GB",
        "capacityOptions": [
          {
            "capacity": "2GB",
            "price": 1100
          },
          {
            "capacity": "4GB",
            "price": 1540
          },
          {
            "capacity": "6GB",
            "price": 1760
          },
          {
            "capacity": "10GB",
            "price": 1980
          },
          {
            "capacity": "20GB",
            "price": 2200
          },
          {
            "capacity": "30GB",
            "price": 2860
          },
          {
            "capacity": "50GB",
            "price": 3630
          }
        ],
        "sim": "音声SIM",
        "voice": "国内通話11円／30秒。通話オプション別途。",
        "conditions": "九電・BBIQとのセット割で料金が変わる。上記は通常料金。",
        "extra": "回線タイプ別にSMS料金・機能が異なる。",
        "url": "https://www.qtmobile.jp/price/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "データコース",
        "detail": "音声通話を使わないデータ通信専用コース。",
        "priceMode": "capacity",
        "capacity": "2GB／4GB／6GB／10GB／20GB／30GB／50GB",
        "capacityOptions": [
          {
            "capacity": "2GB",
            "price": 770
          },
          {
            "capacity": "4GB",
            "price": 990
          },
          {
            "capacity": "6GB",
            "price": 1430
          },
          {
            "capacity": "10GB",
            "price": 1650
          },
          {
            "capacity": "20GB",
            "price": 1870
          },
          {
            "capacity": "30GB",
            "price": 2530
          },
          {
            "capacity": "50GB",
            "price": 3300
          }
        ],
        "sim": "データSIM",
        "voice": "音声通話なし。SMS月額料金は回線タイプにより異なる。",
        "conditions": "ドコモ・au・ソフトバンク回線。上記は基本料金。",
        "extra": "データ容量追加50円／100MB。",
        "url": "https://www.qtmobile.jp/price/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      }
    ]
  },
  {
    "id": "links",
    "name": "LinksMate",
    "brand": "Links",
    "group": "mvno",
    "type": "MVNO",
    "company": "LogicLinks株式会社",
    "parent": "Cygames関連",
    "network": "ドコモ回線",
    "channel": "オンライン",
    "summary": "ゲーム連携やカウントフリーオプションを特徴とするMVNO。対象サービス条件を確認します。",
    "status": "現行ブランド",
    "website": "https://linksMate.jp/",
    "plans": [
      {
        "name": "LinksMate（音声通話＋SMS＋データ）",
        "detail": "100MB〜1.5TBから容量を選択。音声通話・SMS・データ通信のセット。",
        "priceMode": "capacity",
        "capacity": "100MB〜1.5TB（容量選択制）",
        "capacityOptions": [
          {
            "capacity": "100MB",
            "price": 517
          },
          {
            "capacity": "200MB",
            "price": 627
          },
          {
            "capacity": "300MB",
            "price": 660
          },
          {
            "capacity": "400MB",
            "price": 682
          },
          {
            "capacity": "500MB",
            "price": 715
          },
          {
            "capacity": "1GB",
            "price": 737
          },
          {
            "capacity": "2GB",
            "price": 770
          },
          {
            "capacity": "3GB",
            "price": 902
          },
          {
            "capacity": "4GB",
            "price": 1078
          },
          {
            "capacity": "5GB",
            "price": 1210
          },
          {
            "capacity": "6GB",
            "price": 1342
          },
          {
            "capacity": "7GB",
            "price": 1463
          },
          {
            "capacity": "8GB",
            "price": 1606
          },
          {
            "capacity": "9GB",
            "price": 1705
          },
          {
            "capacity": "15GB",
            "price": 1870
          },
          {
            "capacity": "18GB",
            "price": 2090
          }
        ],
        "sim": "音声SIM＋SMS＋データ",
        "voice": "通常22円／30秒。MatePhone利用時11円／30秒。10分かけ放題935円／月。",
        "conditions": "全プランで容量シェア機能・カウントフリーオプション利用可能。",
        "extra": "5Gオプション無料。100MB〜1.5TBの全38容量。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "LinksMate（SMS＋データ）",
        "detail": "SMS機能付きデータSIM。",
        "priceMode": "capacity",
        "capacity": "100MB〜1.5TB（容量選択制）",
        "capacityOptions": [
          {
            "capacity": "100MB",
            "price": 297
          },
          {
            "capacity": "200MB",
            "price": 407
          },
          {
            "capacity": "300MB",
            "price": 440
          },
          {
            "capacity": "400MB",
            "price": 462
          },
          {
            "capacity": "500MB",
            "price": 495
          },
          {
            "capacity": "1GB",
            "price": 517
          },
          {
            "capacity": "2GB",
            "price": 550
          },
          {
            "capacity": "3GB",
            "price": 682
          },
          {
            "capacity": "4GB",
            "price": 858
          },
          {
            "capacity": "5GB",
            "price": 990
          },
          {
            "capacity": "6GB",
            "price": 1122
          },
          {
            "capacity": "7GB",
            "price": 1243
          },
          {
            "capacity": "8GB",
            "price": 1386
          },
          {
            "capacity": "9GB",
            "price": 1485
          },
          {
            "capacity": "15GB",
            "price": 1650
          },
          {
            "capacity": "18GB",
            "price": 1870
          }
        ],
        "sim": "SMS＋データSIM",
        "voice": "音声通話なし。SMS送信料別途。",
        "conditions": "容量シェア機能利用可能。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "sms-data"
      },
      {
        "name": "LinksMate（データ通信のみ）",
        "detail": "データ通信専用SIM。",
        "priceMode": "capacity",
        "capacity": "100MB〜1.5TB（容量選択制）",
        "capacityOptions": [
          {
            "capacity": "100MB",
            "price": 165
          },
          {
            "capacity": "200MB",
            "price": 275
          },
          {
            "capacity": "300MB",
            "price": 308
          },
          {
            "capacity": "400MB",
            "price": 330
          },
          {
            "capacity": "500MB",
            "price": 363
          },
          {
            "capacity": "1GB",
            "price": 385
          },
          {
            "capacity": "2GB",
            "price": 418
          },
          {
            "capacity": "3GB",
            "price": 550
          },
          {
            "capacity": "4GB",
            "price": 726
          },
          {
            "capacity": "5GB",
            "price": 858
          },
          {
            "capacity": "6GB",
            "price": 990
          },
          {
            "capacity": "7GB",
            "price": 1111
          },
          {
            "capacity": "8GB",
            "price": 1254
          },
          {
            "capacity": "9GB",
            "price": 1353
          },
          {
            "capacity": "15GB",
            "price": 1518
          },
          {
            "capacity": "18GB",
            "price": 1738
          }
        ],
        "sim": "データSIM",
        "voice": "音声通話なし。",
        "conditions": "容量シェア機能利用可能。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      },
      {
        "name": "LinksMate SIM追加（音声＋SMS＋データ）",
        "detail": "同一契約内で追加する音声通話対応SIM。契約データ容量をシェア。",
        "price": 462,
        "capacity": "主回線の契約容量を共有",
        "sim": "音声＋SMS＋データSIM",
        "voice": "通話料別途。",
        "conditions": "追加SIM月額462円。最大5回線まで。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "LinksMate SIM追加（SMS＋データ）",
        "detail": "同一契約内で追加するSMS付きデータSIM。契約データ容量をシェア。",
        "price": 242,
        "capacity": "主回線の契約容量を共有",
        "sim": "SMS＋データSIM",
        "voice": "音声通話なし。",
        "conditions": "追加SIM月額242円。最大5回線まで。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "sms-data"
      },
      {
        "name": "LinksMate SIM追加（データのみ）",
        "detail": "同一契約内で追加するデータ専用SIM。契約データ容量をシェア。",
        "price": 110,
        "capacity": "主回線の契約容量を共有",
        "sim": "データSIM",
        "voice": "音声通話・SMSなし。",
        "conditions": "追加SIM月額110円。最大5回線まで。",
        "url": "https://www.linksmate.jp/plan/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      }
    ]
  },
  {
    "id": "excite",
    "name": "エキサイトモバイル",
    "brand": "excite",
    "group": "mvno",
    "type": "MVNO",
    "company": "エキサイト株式会社",
    "parent": "XTechグループ",
    "network": "ドコモ・au回線（プランによる）",
    "channel": "オンライン",
    "summary": "段階制・定額制などのプランを提供するMVNO。現行プランと回線タイプを確認します。",
    "status": "現行ブランド",
    "website": "https://bb.excite.co.jp/exmb/",
    "plans": [
      {
        "name": "Fitプラン（音声SIM）",
        "detail": "毎月の高速データ使用量に応じて料金が決まる段階制。",
        "priceMode": "capacity",
        "capacity": "低速のみ〜25GB",
        "capacityOptions": [
          {
            "capacity": "低速のみ",
            "price": 495
          },
          {
            "capacity": "3GBまで",
            "price": 690
          },
          {
            "capacity": "7GBまで",
            "price": 1190
          },
          {
            "capacity": "12GBまで",
            "price": 1890
          },
          {
            "capacity": "17GBまで",
            "price": 2750
          },
          {
            "capacity": "25GBまで",
            "price": 2990
          }
        ],
        "sim": "音声SIM",
        "voice": "国内通話11円／30秒（エキモバでんわ）。未使用時22円／30秒。",
        "extra": "追加容量チャージ220円／1GB。",
        "url": "https://bb.excite.co.jp/exmb/sim/fit/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "Fitプラン（データSIM）",
        "detail": "データ通信専用。月間利用量に応じた段階制。",
        "priceMode": "capacity",
        "capacity": "低速のみ〜25GB",
        "capacityOptions": [
          {
            "capacity": "低速のみ",
            "price": 385
          },
          {
            "capacity": "3GBまで",
            "price": 690
          },
          {
            "capacity": "7GBまで",
            "price": 1080
          },
          {
            "capacity": "12GBまで",
            "price": 1780
          },
          {
            "capacity": "17GBまで",
            "price": 2640
          },
          {
            "capacity": "25GBまで",
            "price": 2880
          }
        ],
        "sim": "データSIM",
        "voice": "音声通話なし。",
        "extra": "追加容量チャージ220円／1GB。",
        "url": "https://bb.excite.co.jp/exmb/sim/fit/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      },
      {
        "name": "Fitプラン（SMS SIM）",
        "detail": "SMS機能付きデータSIM。月間利用量に応じた段階制。",
        "priceMode": "capacity",
        "capacity": "低速のみ〜25GB",
        "capacityOptions": [
          {
            "capacity": "低速のみ",
            "price": 462
          },
          {
            "capacity": "3GBまで",
            "price": 690
          },
          {
            "capacity": "7GBまで",
            "price": 1157
          },
          {
            "capacity": "12GBまで",
            "price": 1857
          },
          {
            "capacity": "17GBまで",
            "price": 2717
          },
          {
            "capacity": "25GBまで",
            "price": 2957
          }
        ],
        "sim": "SMS付きデータSIM",
        "voice": "音声通話なし。SMS送信料別途。",
        "url": "https://bb.excite.co.jp/exmb/sim/fit/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "sms-data"
      },
      {
        "name": "Flatプラン（音声SIM）",
        "detail": "5GB〜50GBから選べる定額制。余った容量は翌月繰越。",
        "priceMode": "capacity",
        "capacity": "5GB／14GB／30GB／40GB／50GB",
        "capacityOptions": [
          {
            "capacity": "5GB",
            "price": 1210
          },
          {
            "capacity": "14GB",
            "price": 1650
          },
          {
            "capacity": "30GB",
            "price": 1980
          },
          {
            "capacity": "40GB",
            "price": 2970
          },
          {
            "capacity": "50GB",
            "price": 4400
          }
        ],
        "sim": "音声SIM",
        "voice": "国内通話11円／30秒（エキモバでんわ）。未使用時22円／30秒。",
        "extra": "最大4枚の追加SIMでデータシェア可能。追加音声SIM528円／枚。",
        "url": "https://bb.excite.co.jp/exmb/sim/flat/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "voice"
      },
      {
        "name": "Flatプラン（データSIM）",
        "detail": "5GB〜50GBから選べるデータ通信専用の定額制。",
        "priceMode": "capacity",
        "capacity": "5GB／14GB／30GB／40GB／50GB",
        "capacityOptions": [
          {
            "capacity": "5GB",
            "price": 1100
          },
          {
            "capacity": "14GB",
            "price": 1540
          },
          {
            "capacity": "30GB",
            "price": 1870
          },
          {
            "capacity": "40GB",
            "price": 2860
          },
          {
            "capacity": "50GB",
            "price": 4290
          }
        ],
        "sim": "データSIM（ドコモ回線）",
        "voice": "音声通話なし。",
        "extra": "データシェアの追加SIM料金はタイプ別に公式確認。",
        "url": "https://bb.excite.co.jp/exmb/sim/flat/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      },
      {
        "name": "Flatプラン（データシェア追加SIM）",
        "detail": "Flatプランの容量を複数SIMで分け合う追加SIM。",
        "price": 220,
        "capacity": "主回線の契約容量を共有",
        "sim": "データSIM追加",
        "voice": "音声通話なし。",
        "conditions": "最大4枚まで追加可能。追加SIM種別ごとに月額料金が異なる。",
        "extra": "音声SIM追加528円／枚、SMS SIM追加462円／枚、データSIM追加220円／枚。",
        "url": "https://bb.excite.co.jp/exmb/sim/flat/",
        "verifiedAt": "2026-12-24",
        "status": "受付状況・対象条件を公式確認",
        "availability": "verify",
        "simCategory": "data"
      }
    ]
  },
  {
    "id": "dti",
    "name": "DTI SIM",
    "brand": "DTI",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社ドリーム・トレイン・インターネット",
    "parent": "フリービットグループ",
    "network": "ドコモ回線",
    "channel": "オンライン",
    "summary": "DTIが提供するSIMサービス。現行プラン・受付状況を確認します。",
    "status": "現行情報確認中",
    "website": "https://dream.jp/"
  },
  {
    "id": "xmobile",
    "name": "X-mobile",
    "brand": "X",
    "group": "mvno",
    "type": "MVNO・販売網型",
    "company": "エックスモバイル株式会社",
    "parent": "独立系",
    "network": "ドコモ回線等（サービスごとに確認）",
    "channel": "取扱店・オンライン",
    "summary": "取扱店ネットワークを持つモバイルブランド。プラン・販売店・回線条件を確認します。",
    "status": "現行ブランド",
    "website": "https://xmobile.ne.jp/"
  },
  {
    "id": "center",
    "name": "センターモバイル",
    "brand": "CENTER",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社センターモバイル",
    "parent": "独立系",
    "network": "ドコモ回線等（契約条件を確認）",
    "channel": "店舗・オンライン",
    "summary": "独自の料金還元・販売施策を案内するMVNO。適用条件・費用を分けて確認します。",
    "status": "現行ブランド",
    "website": "https://centermobile.co.jp/"
  },
  {
    "id": "kabu",
    "name": "KABU&モバイル",
    "brand": "KABU&",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社カブ＆ピース",
    "parent": "独立系",
    "network": "ドコモ回線等（サービス条件を確認）",
    "channel": "オンライン",
    "summary": "KABU&サービス群のモバイルブランド。料金・特典・対象条件を確認します。",
    "status": "現行ブランド",
    "website": "https://kabuand.com/"
  },
  {
    "id": "ana",
    "name": "ANAモバイル",
    "brand": "ANA",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "ANA X株式会社",
    "parent": "ANAグループ",
    "network": "ドコモ回線等（公式条件を確認）",
    "channel": "オンライン",
    "summary": "ANA Xが提供するマイル連携型モバイルサービス。付与条件・対象プランを確認します。",
    "status": "現行ブランド",
    "website": "https://ana-mobile.com/"
  },
  {
    "id": "jal",
    "name": "JALモバイル",
    "brand": "JAL",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "株式会社ジャルカード等の提携サービス",
    "parent": "JALグループ",
    "network": "IIJ提供回線（プラン条件を確認）",
    "channel": "オンライン",
    "summary": "JALのマイル連携を特徴とするモバイルサービス。提供会社・回線・マイル条件を確認します。",
    "status": "現行情報確認中",
    "website": "https://www.jal.co.jp/"
  },
  {
    "id": "mercari",
    "name": "メルカリモバイル",
    "brand": "mercari",
    "group": "mvno",
    "type": "MVNO・プラットフォーム系",
    "company": "株式会社メルカリ",
    "parent": "メルカリグループ",
    "network": "ドコモ回線等（公式条件を確認）",
    "channel": "オンライン",
    "summary": "メルカリのサービスと連携するモバイルブランド。ギガ売買等の機能条件を確認します。",
    "status": "現行ブランド",
    "website": "https://mobile.mercari.com/"
  },
  {
    "id": "unext",
    "name": "U-NEXT MOBILE",
    "brand": "U-NEXT",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "株式会社U-NEXT",
    "parent": "USEN-NEXT GROUP",
    "network": "提携回線（公式条件を確認）",
    "channel": "オンライン",
    "summary": "U-NEXTサービスと連携するモバイルブランド。セット条件・データ特典を確認します。",
    "status": "現行ブランド",
    "website": "https://mobile.unext.jp/"
  },
  {
    "id": "smiles",
    "name": "Smiles Connect",
    "brand": "Smiles",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "株式会社デジタルワレットソリューションズ",
    "parent": "独立系",
    "network": "提携回線（公式条件を確認）",
    "channel": "オンライン",
    "summary": "多言語・決済等の利用者向けモバイルサービス。対象者・料金条件を確認します。",
    "status": "現行情報確認中",
    "website": "https://smilesmobile.com/"
  },
  {
    "id": "rayl",
    "name": "RayL Mobile",
    "brand": "RayL",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "株式会社ハイホー",
    "parent": "Hi-hoグループ",
    "network": "提携回線（公式条件を確認）",
    "channel": "オンライン",
    "summary": "ハイホーが提供するモバイルブランド。現行プラン・対象条件を確認します。",
    "status": "現行情報確認中",
    "website": "https://raylmobile.jp/"
  },
  {
    "id": "jp-smart",
    "name": "JP SMART SIM",
    "brand": "JP",
    "group": "mvno",
    "type": "MVNO",
    "company": "提供会社・販売窓口を要確認",
    "parent": "—",
    "network": "提携回線（公式条件を確認）",
    "channel": "オンライン",
    "summary": "多言語利用者向けSIMブランド。運営主体・現行受付条件を確認中です。",
    "status": "運営・現行情報の確認中",
    "website": ""
  },
  {
    "id": "penguin",
    "name": "ペンギンモバイル",
    "brand": "ペンギン",
    "group": "mvno",
    "type": "MVNO・販売網型",
    "company": "一般社団法人全国事業協会等（要確認）",
    "parent": "—",
    "network": "提携回線（公式条件を確認）",
    "channel": "代理店・オンライン",
    "summary": "販売パートナー網を通じたモバイルサービス。契約主体・料金・販売条件を確認します。",
    "status": "運営・現行情報の確認中",
    "website": ""
  },
  {
    "id": "ocn",
    "name": "OCN モバイル ONE",
    "brand": "OCN",
    "group": "archive",
    "type": "旧プラン・新規受付終了",
    "company": "旧NTTコミュニケーションズ／NTTレゾナント、現在NTTドコモ関連",
    "parent": "NTTグループ",
    "network": "ドコモ回線",
    "channel": "新規受付終了",
    "summary": "過去に提供されていたMVNOサービス。現行契約者向け情報と新規受付終了の履歴を区別して掲載します。",
    "status": "新規受付終了・アーカイブ",
    "website": "https://www.docomo.ne.jp/"
  },
  {
    "id": "irumo",
    "name": "irumo",
    "brand": "irumo",
    "group": "archive",
    "type": "旧料金ブランド・新規受付終了",
    "company": "株式会社NTTドコモ",
    "parent": "NTT株式会社",
    "network": "ドコモ回線",
    "channel": "新規受付終了",
    "summary": "ドコモの旧料金ブランド。新規受付終了済みのため、現行プランと混同しないよう履歴情報として掲載します。",
    "status": "新規受付終了・アーカイブ",
    "website": "https://www.docomo.ne.jp/"
  },
  {
    "id": "line-mobile",
    "name": "LINEモバイル",
    "brand": "LINE",
    "group": "archive",
    "type": "旧ブランド・新規受付終了",
    "company": "LINEモバイル株式会社（旧）",
    "parent": "LINEヤフー関連",
    "network": "ドコモ・au・ソフトバンク回線（旧プラン）",
    "channel": "新規受付終了",
    "summary": "過去に提供されていたMVNOブランド。新規受付終了済みの履歴情報です。",
    "status": "新規受付終了・アーカイブ",
    "website": "https://www.softbank.jp/"
  },
  {
    "id": "nuro-old",
    "name": "NUROモバイル旧プラン・旧サービス",
    "brand": "NURO",
    "group": "archive",
    "type": "旧プラン情報",
    "company": "ソニーネットワークコミュニケーションズ株式会社",
    "parent": "ソニーグループ",
    "network": "プランにより異なる",
    "channel": "プラン別確認",
    "summary": "旧プランの条件確認用。現行プランと分けて管理します。",
    "status": "旧プラン・個別確認",
    "website": "https://mobile.nuro.jp/"
  },
  {
    "id": "asahi-net",
    "name": "ASAHIネット LTE（ANSIM）",
    "brand": "ASAHI",
    "group": "mvno",
    "type": "MVNO",
    "company": "株式会社朝日ネット",
    "parent": "朝日ネット",
    "network": "ドコモ回線（プラン条件を要確認）",
    "channel": "オンライン",
    "summary": "ASAHIネットが提供するLTE通信サービス。新規受付状況・料金・対応端末は公式情報で確認します。",
    "status": "現行提供条件の確認中",
    "website": "https://asahi-net.jp/"
  },
  {
    "id": "the-wifi",
    "name": "THE WiFi",
    "brand": "THE WiFi",
    "group": "other",
    "type": "モバイルWi-Fiサービス",
    "company": "スマートモバイルコミュニケーションズ株式会社",
    "parent": "スマートモバイルコミュニケーションズ",
    "network": "サービス・端末ごとに確認",
    "channel": "オンライン",
    "summary": "モバイルWi-Fiを中心とする通信サービス。スマートフォン用音声SIMとは分けて比較します。",
    "status": "現行サービス・契約条件の確認中",
    "website": "https://thewifi.co.jp/"
  },
  {
    "id": "smamoba",
    "name": "スマモバ",
    "brand": "SMA",
    "group": "mvno",
    "type": "MVNO・モバイル通信",
    "company": "スマートモバイルコミュニケーションズ株式会社",
    "parent": "スマートモバイルコミュニケーションズ",
    "network": "提携回線（プラン別確認）",
    "channel": "オンライン・取扱店",
    "summary": "モバイル通信ブランド。現行の音声SIM・データSIMの受付状況を公式情報で確認します。",
    "status": "現行提供条件の確認中",
    "website": "https://www.smamoba.jp/"
  },
  {
    "id": "daredemo-mobile",
    "name": "だれでもモバイル",
    "brand": "だれでも",
    "group": "mvno",
    "type": "MVNO",
    "company": "だれでもモバイル株式会社",
    "parent": "独立系",
    "network": "提携回線（プラン別確認）",
    "channel": "オンライン",
    "summary": "音声通話付きSIMを提供するモバイルブランド。申込条件・料金・本人確認条件は公式情報を確認します。",
    "status": "現行ブランド・条件確認中",
    "website": "https://daredemomobile.com/"
  },
  {
    "id": "daredemo-sumaho",
    "name": "誰でもスマホ",
    "brand": "誰スマ",
    "group": "mvno",
    "type": "MVNO・取扱店型",
    "company": "株式会社アーラリンク",
    "parent": "独立系",
    "network": "提携回線（公式条件を確認）",
    "channel": "オンライン・店舗",
    "summary": "スマートフォンと通信サービスを提供するブランド。契約条件・端末・サポート範囲を確認します。",
    "status": "現行ブランド・条件確認中",
    "website": "https://www.a-sas.ne.jp/"
  },
  {
    "id": "chupicom",
    "name": "ちゅピCOMモバイル",
    "brand": "ちゅピCOM",
    "group": "mvno",
    "type": "MVNO・ケーブル系",
    "company": "株式会社ちゅピCOM",
    "parent": "中国新聞グループ関連",
    "network": "ドコモ回線（公式条件を確認）",
    "channel": "地域窓口・オンライン",
    "summary": "ケーブルテレビ事業者が提供する地域密着型モバイルサービス。対象エリア・料金・サポートを確認します。",
    "status": "現行提供条件の確認中",
    "website": "https://www.chupicom.jp/"
  },
  {
    "id": "japanet-mobile",
    "name": "ジャパネットたかた通信サービス",
    "brand": "Japanet",
    "group": "mvno",
    "type": "MVNO・提携サービス",
    "company": "株式会社ジャパネットたかた",
    "parent": "ジャパネットグループ",
    "network": "提携回線（公式条件を確認）",
    "channel": "通販・オンライン等",
    "summary": "ジャパネットが案内する通信サービス。対象プラン・端末・契約条件を公式情報で確認します。",
    "status": "現行提供条件の確認中",
    "website": "https://www.japanet.co.jp/"
  },
  {
    "id": "lp-mobile",
    "name": "LPモバイル",
    "brand": "LP",
    "group": "mvno",
    "type": "MVNO・提携ブランド",
    "company": "株式会社ゼロモバイル",
    "parent": "独立系",
    "network": "提携回線（公式条件を確認）",
    "channel": "取扱店・オンライン",
    "summary": "提携・販売網を通じて提供されるモバイルブランド。契約主体・料金・販売条件を確認します。",
    "status": "現行提供条件の確認中",
    "website": "https://zeromobile.co.jp/"
  },
  {
    "id": "broad-wimax",
    "name": "Broad WiMAX",
    "brand": "Broad",
    "group": "other",
    "type": "モバイルWiMAXサービス",
    "company": "株式会社リンクライフ",
    "parent": "LinkLifeグループ",
    "network": "WiMAX回線",
    "channel": "オンライン・取扱店",
    "summary": "モバイルルーター・ホームルーター向け通信サービス。スマートフォン用SIMとは別カテゴリで比較します。",
    "status": "現行サービス・契約条件の確認中",
    "website": "https://wimax-broad.jp/"
  }
];
