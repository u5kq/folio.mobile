/* folio.mobile official price & campaign dataset
 * Snapshot: 2026-12-23 JST. Prices are tax-inclusive.
 * Only explicitly sourced values are populated; unknown values remain null.
 */
window.FOLIO_OFFERS={
 verifiedAt:"2026-12-23",
 devicePrices:[
  {carrier:"au",device:"iphone-17",price:170800,url:"https://www.au.com/iphone/product/iphone-17/",label:"iPhone 17 256GB・au Online Shop"},
  {carrier:"au",device:"iphone-17e",price:132800,url:"https://www.au.com/iphone/",label:"iPhone 17e・au公式"},
  {carrier:"docomo",device:"iphone-17",price:199793,url:"https://www.docomo.ne.jp/iphone/",label:"iPhone 17・ドコモオンラインショップ"},
  {carrier:"docomo",device:"iphone-17e",price:158345,url:"https://www.docomo.ne.jp/iphone/",label:"iPhone 17e・ドコモオンラインショップ"},
  {carrier:"docomo",device:"pixel-11",price:152680,url:"https://www.docomo.ne.jp/product/android_smartphone.html",label:"Google Pixel 11・ドコモ"},
  {carrier:"docomo",device:"pixel-10a",price:108570,url:"https://www.docomo.ne.jp/product/android_smartphone.html",label:"Google Pixel 10a・ドコモ"},
  {carrier:"softbank",device:"iphone-17",price:199440,url:"https://www.softbank.jp/iphone/iphone-17/",label:"iPhone 17 256GB・SoftBank"},
  {carrier:"softbank",device:"iphone-17e",price:149904,url:"https://www.softbank.jp/mobile/special/iphone-new/",label:"iPhone 17e 256GB・SoftBank"},
  {carrier:"softbank",device:"pixel-11",price:164880,url:"https://www.softbank.jp/mobile/products/google-pixel/",label:"Google Pixel 11・SoftBank"},
  {carrier:"softbank",device:"pixel-10a",price:108720,url:"https://www.softbank.jp/mobile/products/google-pixel/google-pixel-10a/",label:"Google Pixel 10a・SoftBank"},
  {carrier:"rakuten",device:"iphone-17",price:176800,url:"https://network.mobile.rakuten.co.jp/product/iphone/iphone-17/",label:"iPhone 17・楽天モバイル"},
  {carrier:"rakuten",device:"pixel-11",price:139900,url:"https://network.mobile.rakuten.co.jp/product/smartphone/google-pixel-11/",label:"Google Pixel 11 256GB・楽天モバイル"},
  {carrier:"rakuten",device:"pixel-10a",price:99840,url:"https://network.mobile.rakuten.co.jp/product/smartphone/google-pixel-10a/",label:"Google Pixel 10a・楽天モバイル"},
  {carrier:"rakuten",device:"galaxy-s26",price:136800,url:"https://network.mobile.rakuten.co.jp/product/smartphone/samsung-galaxy-s26/",label:"Samsung Galaxy S26・楽天モバイル"},
  {carrier:"uqmobile",device:"iphone-17e",price:132800,url:"https://shop.uqmobile.jp/shop/pricelist/",label:"iPhone 17e 256GB・UQ mobileオンラインショップ"}
 ],
 campaigns:[
  {id:"au-iphone17e-mnp",carrier:"au",device:"iphone-17e",name:"MNPおトク割（iPhone 17e 256GB）",kind:"device_discount",amount:44000,scenario:["mnp"],from:"2026-12-04",to:null,url:"https://www.au.com/mobile/campaign/mnpotoku2612/",conditions:"他社からMNP。UQ mobile・povo1.0利用者等は対象外条件あり。対象プラン・購入経路・年齢条件を公式ページで確認。"},
  {id:"au-iphone17-mnp",carrier:"au",device:"iphone-17",name:"MNPおトク割（iPhone 17 256GB）",kind:"device_discount",amount:39600,scenario:["mnp"],from:"2026-12-04",to:null,url:"https://www.au.com/mobile/campaign/mnpotoku2612/",conditions:"他社からMNP。UQ mobile・povo1.0利用者等は対象外条件あり。対象プラン・購入経路・年齢条件を公式ページで確認。"},
  {id:"docomo-iphone17e-mnp",carrier:"docomo",device:"iphone-17e",name:"5G WELCOME割（iPhone 17e 256GB）",kind:"device_discount",amount:44000,scenario:["mnp"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"他社から乗り換え。適用日から1年間の再適用制限あり。店頭・量販店の掲載条件。オンライン購入は別条件を確認。"},
  {id:"docomo-pixel11-mnp",carrier:"docomo",device:"pixel-11",name:"5G WELCOME割（Google Pixel 11 256GB）",kind:"device_discount",amount:43879,scenario:["mnp"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"他社から乗り換え。適用日から1年間の再適用制限あり。店頭・量販店の掲載条件。"},
  {id:"docomo-pixel10a-mnp",carrier:"docomo",device:"pixel-10a",name:"5G WELCOME割（Google Pixel 10a 128GB）",kind:"device_discount",amount:43857,scenario:["mnp"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"他社から乗り換え。適用日から1年間の再適用制限あり。店頭・量販店の掲載条件。"},
  {id:"docomo-galaxys26-mnp",carrier:"docomo",device:"galaxy-s26",name:"5G WELCOME割（Galaxy S26 256GB）",kind:"device_discount",amount:34232,scenario:["mnp"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"他社から乗り換え。適用日から1年間の再適用制限あり。店頭・量販店の掲載条件。"},
  {id:"docomo-xperia10vii-mnp",carrier:"docomo",device:"xperia-10-vii",name:"5G WELCOME割（Xperia 10 VII）",kind:"device_discount",amount:33000,scenario:["mnp"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"他社から乗り換え。適用日から1年間の再適用制限あり。店頭・量販店の掲載条件。"},
  {id:"docomo-iphone17e-new",carrier:"docomo",device:"iphone-17e",name:"5G WELCOME割（iPhone 17e・新規/U22等）",kind:"device_discount",amount:44000,scenario:["new"],from:"2026-12-22",to:null,url:"https://www.docomo.ne.jp/campaign_event/5g-welcome_wari/",conditions:"新規契約かつU22＆MAX／スマデビュU15等の指定条件。量販・一般販売店の掲載額。ドコモショップは33,000円の場合あり。"},
  {id:"rakuten-pixel11-mnp-points",carrier:"rakuten",device:"pixel-11",name:"スマホトク得乗り換え（Pixel 11・ポイント還元）",kind:"points",amount:16000,scenario:["mnp"],from:"2026-12-17",to:null,url:"https://network.mobile.rakuten.co.jp/campaign/start-point/",conditions:"初めて楽天モバイルを申し込み、他社からMNP等の条件。事前エントリー・Rakuten Link利用等の細則、ポイント進呈時期・上限を公式ページで確認。ポイントは端末値引きではありません。"},
  {id:"uq-iphone17e-mnp",carrier:"uqmobile",device:"iphone-17e",name:"オンラインショップおトク割等（iPhone 17e 256GB）",kind:"device_discount",amount:44000,scenario:["mnp"],from:"2026-12-04",to:null,url:"https://shop.uqmobile.jp/shop/pricelist/",conditions:"他社からMNP・対象プラン・増量オプションII等の選択条件により異なる。au/povoからの乗り換えは対象外。"},
  {id:"softbank-yearend-pixel10a",carrier:"softbank",device:"pixel-10a",name:"年末大感謝モバイルセール（Pixel 10a 128GB）",kind:"device_discount",amount:43992,scenario:["mnp"],from:"2026-12-14",to:"2026-12-25",url:"https://www.softbank.jp/mobile/campaigns/list/nenmatsu-mobile-sale/",conditions:"他社からMNP・SoftBankオンラインショップで期間内に購入完了。対象容量・購入方法に制限。48回割賦対象外（表示条件）。"},
  {id:"softbank-yearend-iphone17pro",carrier:"softbank",device:"iphone-17-pro",name:"年末大感謝モバイルセール（iPhone 17 Pro 256GB）",kind:"device_discount",amount:40080,scenario:["mnp"],from:"2026-12-14",to:"2026-12-25",url:"https://www.softbank.jp/mobile/campaigns/list/nenmatsu-mobile-sale/",conditions:"他社からMNP・SoftBankオンラインショップで期間内に購入完了。48回割賦の場合は割引が1～24回に分割適用。"},
  {id:"softbank-yearend-galaxys26plus",carrier:"softbank",device:"galaxy-s26-plus",name:"年末大感謝モバイルセール（Galaxy S26+ 512GB）",kind:"device_discount",amount:9936,scenario:["mnp"],from:"2026-12-14",to:"2026-12-25",url:"https://www.softbank.jp/mobile/campaigns/list/nenmatsu-mobile-sale/",conditions:"他社からMNP・SoftBankオンラインショップで期間内に購入完了。48回割賦の場合は割引が1～24回に分割適用。"}
 ],
 programs:[
  {carrier:"softbank",name:"新トクするサポート＋",url:"https://www.softbank.jp/mobile/products/new-tokusuru-support-plus/",summary:"48回払いで購入し13か月目または25か月目以降に特典申込・回収。特典利用料や買替え応援割、早期利用料、査定条件を確認。残価・免除額を通常の値引きとして扱わない。"},
  {carrier:"docomo",name:"いつでもカエドキプログラム／＋",url:"https://www.docomo.ne.jp/campaign_event/kaedoki_program/",summary:"対象機種・返却時期・残価・査定条件・プログラム利用料等を確認。"},
  {carrier:"au",name:"スマホトクするプログラム＋",url:"https://www.au.com/mobile/tokusuru-program/",summary:"対象機種・回収時期・査定・特典利用料等を確認。"},
  {carrier:"uqmobile",name:"スマホトクするプログラム＋ for UQ mobile",url:"https://shop.uqmobile.jp/shop/pricelist/",summary:"対象機種を13～25か月目に回収。査定・特典利用料等の条件あり。"},
  {carrier:"rakuten",name:"楽天モバイル買い替え超トクプログラム",url:"https://network.mobile.rakuten.co.jp/service/replacement-program/",summary:"楽天カード48回払い。25か月目以降の回収で残額支払い不要となる条件あり。回収事務手数料・査定条件を確認。"}
 ]
};
