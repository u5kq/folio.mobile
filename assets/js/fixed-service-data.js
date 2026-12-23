/* folio.mobile — fixed home service directory.
   Provider names and official reference links only; prices are entered from each household's actual quote.
   Checked: 2026-12-23. Availability, tariff, campaign and contract eligibility must be checked on official pages. */
window.FOLIO_FIXED_SERVICES = {
 internet: [
  {id:"docomo-hikari",provider:"NTTドコモ",name:"ドコモ光",plans:["1ギガ タイプA・タイプB","10ギガ"],url:"https://www.docomo.ne.jp/hikari/",status:"提供条件・プロバイダ・住居タイプを確認",referencePrices:[{plan:"1ギガ マンション",monthly:4400,verifiedAt:"2026-12-23"},{plan:"1ギガ 戸建て",monthly:5720,verifiedAt:"2026-12-23"},{plan:"10ギガ",monthly:6380,verifiedAt:"2026-12-23"}]},
  {id:"softbank-hikari-plus",provider:"ソフトバンク",name:"SoftBank 光＋",plans:["2.5/1ギガ","10ギガ"],url:"https://www.softbank.jp/internet/sbhikari/price/",status:"2026年12月の名称・プラン改定後の条件を確認"},
  {id:"au-hikari",provider:"KDDI",name:"auひかり",plans:["ホーム1ギガ","ホーム10ギガ","マンション"],url:"https://www.au.com/internet/auhikari_1g/charge/",status:"提供エリア・契約年数・2027年1月料金改定を確認",referencePrices:[{plan:"ホーム1ギガ・ネットのみ",monthly:5610,validUntil:"2026-12-31",verifiedAt:"2026-12-23"},{plan:"ホーム1ギガ・ネットのみ",monthly:5940,validFrom:"2027-01-01",verifiedAt:"2026-12-23"}]},
  {id:"gmo-hikari",provider:"GMOインターネット",name:"GMOとくとくBB光",plans:["1ギガ ファミリー","1ギガ マンション","10ギガ"],url:"https://gmobb.jp/service/gmohikari/price/",status:"事務手数料・工事費・キャンペーン条件を確認",referencePrices:[{plan:"1ギガ ファミリー",monthly:5390,verifiedAt:"2026-12-23"},{plan:"1ギガ マンション",monthly:4290,verifiedAt:"2026-12-23"},{plan:"10ギガ",monthly:5940,verifiedAt:"2026-12-23"}]},
  {id:"biglobe-hikari",provider:"ビッグローブ",name:"BIGLOBE光",plans:["1ギガ ファミリー","1ギガ マンション","10ギガ"],url:"https://join.biglobe.ne.jp/ftth/hikari/price/",status:"契約期間・工事費・オプションを確認",referencePrices:[{plan:"1ギガ ファミリー",monthly:5478,verifiedAt:"2026-12-23"},{plan:"1ギガ マンション",monthly:4378,verifiedAt:"2026-12-23"},{plan:"10ギガ",monthly:6270,verifiedAt:"2026-12-23"}]},
  {id:"rakuten-hikari",provider:"楽天モバイル",name:"楽天ひかり",plans:["マンションプラン","ファミリープラン"],url:"https://network.mobile.rakuten.co.jp/hikari/",status:"2026年12月23日時点で新規申込受付休止の告知あり。再開状況を要確認"},
  {id:"nuro-hikari",provider:"ソニーネットワークコミュニケーションズ",name:"NURO 光",plans:["2ギガ","10ギガ"],url:"https://www.nuro.jp/hikari/",status:"提供エリア・建物設備・工事条件を確認"},
  {id:"jcom-net",provider:"J:COM",name:"J:COM NET",plans:["1ギガ","10ギガ","集合住宅向けプラン"],url:"https://www.jcom.co.jp/service/net/",status:"建物導入状況・テレビ等とのセット条件を確認"},
  {id:"flets-east",provider:"NTT東日本",name:"フレッツ光",plans:["フレッツ 光クロス","フレッツ 光ネクスト"],url:"https://flets.com/",status:"別途プロバイダ料金・割引・提供エリアを確認"}
 ],
 electricity: [
  {id:"tepco",provider:"東京電力エナジーパートナー",name:"東京電力",plans:["スタンダードS","スタンダードL","プレミアム","従量電灯B・C"],url:"https://www.tepco.co.jp/ep/private/plan/chargelist01.html",status:"契約アンペア・使用量・燃料費調整額を確認"},
  {id:"softbank-denki",provider:"ソフトバンク",name:"ソフトバンクでんき",plans:["おうちでんき","自然でんき"],url:"https://www.softbank.jp/energy/",status:"供給エリア・スマホ等のセット条件を確認"},
  {id:"au-denki",provider:"auエネルギー＆ライフ",name:"auでんき",plans:["でんきMプラン","でんきLプラン","ecoM・ecoL"],url:"https://www.au.com/electricity/",status:"供給エリア・電気料金・ポイント還元条件を確認"},
  {id:"docomo-denki",provider:"NTTアノードエナジー",name:"ドコモでんき",plans:["Basic M・L","Green M・L"],url:"https://denki.docomo.ne.jp/",status:"供給エリア・dポイント還元条件を確認"},
  {id:"rakuten-denki",provider:"楽天エナジー",name:"楽天でんき",plans:["プランS","プランM"],url:"https://energy.rakuten.co.jp/electricity/",status:"供給エリア・市場連動要素・ポイント条件を確認"},
  {id:"eneos-denki",provider:"ENEOS Power",name:"ENEOSでんき",plans:["東京Vプラン","オール電化向け等"],url:"https://www.eneos-power.co.jp/denki/",status:"エリア別単価・契約アンペア・特典を確認"},
  {id:"tokyo-gas-denki",provider:"東京ガス",name:"東京ガスの電気",plans:["基本プラン","ずっとも電気"],url:"https://www.tokyo-gas.co.jp/",status:"ガスとのセット条件・供給エリアを確認"},
  {id:"looop-denki",provider:"Looop",name:"Looopでんき",plans:["スマートタイムONE（電灯）"],url:"https://looop-denki.com/home/menu/plan/",status:"市場価格連動の仕組み・時間帯別単価を確認"},
  {id:"jcom-denki",provider:"J:COM",name:"J:COMでんき",plans:["家庭用コース 従量B・C"],url:"https://www.jcom.co.jp/service/electricity/",status:"供給エリア・対象コース・セット条件を確認"},
  {id:"cd-energy",provider:"CDエナジーダイレクト",name:"CDエナジー",plans:["ベーシックでんき","ファミリーでんき"],url:"https://www.cdedirect.co.jp/",status:"契約容量・使用量・ガスセット条件を確認"}
 ]
};
