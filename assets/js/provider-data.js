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
        "detail": "1GB未満・3GB未満・3GB以上の段階制／データ無制限",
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
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "ドコモ ポイ活 MAX",
        "detail": "データ無制限・ポイント還元型",
        "price": 11748,
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "ドコモ ポイ活 20",
        "detail": "20GBまで／20GB超の2段階制",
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
        "url": "https://www.docomo.ne.jp/charge/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "ドコモ mini2",
        "detail": "6GB／12GBの2段階制・2026年12月開始",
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
        "url": "https://www.docomo.ne.jp/charge/docomo_mini2/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "ドコモ mini",
        "detail": "4GB／10GB・2026年11月30日新規受付終了、既存契約者向け",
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
        "url": "https://www.docomo.ne.jp/charge/docomo_mini/",
        "verifiedAt": "2026-12-23"
      }
    ]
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
        "detail": "データ使い放題・割引前基本料金",
        "price": 8008,
        "url": "https://www.au.com/mobile/charge/smartphone/plan/auvaluelink/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "auバリューリンク マネ活2",
        "detail": "データ使い放題・金融サービス連携特典。基本料金は公式確認",
        "url": "https://www.au.com/mobile/charge/"
      },
      {
        "name": "使い放題MAX＋ 5G／4G",
        "detail": "データ使い放題系・割引前料金は契約条件を公式確認",
        "url": "https://www.au.com/mobile/charge/"
      },
      {
        "name": "スマホミニプラン＋",
        "detail": "1GB／3GB／5GBの段階制",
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
        "url": "https://www.au.com/mobile/information/charge/plan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "U18／U12バリュープラン",
        "detail": "対象年齢向けプラン・申込条件あり。料金は公式確認",
        "url": "https://www.au.com/mobile/charge/"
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
    ]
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
        "url": "https://www.softbank.jp/mobile/price_plan/",
        "notes": "時間帯等の速度制御あり。直近30日300GB超は最大4.5Mbpsに制御される場合あり。PayPay特典は対象決済・連携・上限等の条件あり。",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "テイガク無制限",
        "detail": "データ無制限の定額型／通話従量制",
        "capacity": "無制限※",
        "price": 8008,
        "url": "https://www.softbank.jp/mobile/price_plan/data/teigaku-museigen/",
        "notes": "時間帯等の速度制御あり。直近30日300GB超は最大4.5Mbpsに制御される場合あり。",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "ミニフィット2",
        "detail": "月間データ利用量に応じた2段階制",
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
        "url": "https://www.softbank.jp/mobile/price_plan/",
        "notes": "実際の月間データ使用量（GB）により2段階で料金が変わります。2GBまで5,258円、2GB超～5GBは6,358円。",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "スマホデビュープラン2",
        "detail": "初めてのスマホ等、対象条件を満たす方向け",
        "capacity": "3GB～30GB・条件による",
        "price": null,
        "url": "https://www.softbank.jp/mobile/price_plan/",
        "notes": "対象年齢・旧端末利用歴・申込区分・期間等で料金と容量が変わるため自動価格入力対象外。"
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
        "detail": "3GBまで／20GBまで／20GB超の段階制・割引前料金",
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
        "url": "https://network.mobile.rakuten.co.jp/fee/saikyo-plan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "Rakuten最強U-NEXT",
        "detail": "動画サービスとデータ無制限のセット型・料金は公式確認",
        "url": "https://network.mobile.rakuten.co.jp/fee/"
      },
      {
        "name": "Rakuten最強プラン（データタイプ）",
        "detail": "データ通信中心・利用条件を要確認",
        "url": "https://network.mobile.rakuten.co.jp/fee/"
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
    ]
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
        "detail": "40GBまで3,135円・60GBまで4,125円・120GBまで5,115円。5分以内の国内通話無料を含む",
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
        "url": "https://ahamo.com/plan/",
        "verifiedAt": "2026-12-23"
      }
    ]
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
        "detail": "3GBまで990円・3GB超～10GB 2,090円。LINEギガフリー。通話従量制",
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
        "url": "https://www.linemo.jp/plan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "LINEMOベストプランV",
        "detail": "30GB・5分以内の国内通話定額付き",
        "price": 2970,
        "url": "https://www.linemo.jp/plan/",
        "verifiedAt": "2026-12-23"
      }
    ]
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
    "website": "https://povo.jp/"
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
        "detail": "小容量向け・データくりこし対応",
        "capacity": "5GB",
        "price": 3278,
        "url": "https://www.ymobile.jp/plan/",
        "notes": "データ増量オプション加入時は最大7GB。",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "シンプル3 M",
        "detail": "中容量向け・データくりこし対応",
        "capacity": "30GB",
        "price": 4378,
        "url": "https://www.ymobile.jp/plan/",
        "notes": "データ増量オプション加入時は最大35GB。",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "シンプル3 L",
        "detail": "大容量向け・10分以内の国内通話無料特典付き",
        "capacity": "35GB",
        "price": 5478,
        "url": "https://www.ymobile.jp/plan/",
        "notes": "データ増量オプション加入時は最大40GB。1回10分を超える通話等は別料金。",
        "verifiedAt": "2026-12-23"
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
    "website": "https://www.uqwimax.jp/mobile/"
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
        "detail": "2GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "5ギガプラン（音声SIM）",
        "price": 950,
        "detail": "5GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "10ギガプラン（音声SIM）",
        "price": 1400,
        "detail": "10GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "15ギガプラン（音声SIM）",
        "price": 1600,
        "detail": "15GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "25ギガプラン（音声SIM）",
        "price": 2000,
        "detail": "25GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "35ギガプラン（音声SIM）",
        "price": 2400,
        "detail": "35GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "45ギガプラン（音声SIM）",
        "price": 3300,
        "detail": "45GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "55ギガプラン（音声SIM）",
        "price": 3900,
        "detail": "55GB・音声SIM／音声eSIMの通常月額料金。通話料別途",
        "url": "https://www.iijmio.jp/gigaplan/",
        "verifiedAt": "2026-12-23"
      }
    ]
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
        "detail": "3GB・音声通話＋データ通信（デュアルタイプ）",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "マイピタ 7GB（デュアルタイプ）",
        "price": 1518,
        "detail": "7GB・音声通話＋データ通信（デュアルタイプ）",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "マイピタ 15GB（デュアルタイプ）",
        "price": 1958,
        "detail": "15GB・音声通話＋データ通信（デュアルタイプ）",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "マイピタ 30GB（デュアルタイプ）",
        "price": 2178,
        "detail": "30GB・音声通話＋データ通信（デュアルタイプ）",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23"
      },
      {
        "name": "マイピタ 50GB（デュアルタイプ）",
        "price": 2948,
        "detail": "50GB・音声通話＋データ通信（デュアルタイプ）",
        "url": "https://mineo.jp/price/mypita/",
        "verifiedAt": "2026-12-23"
      }
    ]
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
    "website": "https://aeonmobile.jp/"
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
    "website": "https://join.biglobe.ne.jp/mobile/"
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
    "website": "https://www.nihontsushin.com/"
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
    "website": "https://mobile.nuro.jp/"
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
    "website": "https://www.libmo.jp/"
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
    "website": "https://his-mobile.com/"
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
    "website": "https://www.jcom.co.jp/service/mobile/"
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
    "website": "https://www.qtmobile.jp/"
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
    "website": "https://linksMate.jp/"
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
    "website": "https://bb.excite.co.jp/exmb/"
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
