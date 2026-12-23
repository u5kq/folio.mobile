# folio.mobile

**Japan Mobile Plan Comparison & Sales Support System**

国内の通信会社・系列ブランド・オンライン専用ブランド・MVNOの料金プランと、スマートフォン端末を横断して比較するためのプロジェクトです。

## 開発方針

- 料金プランごとの詳細ページ
- 通信会社・ブランド・MVNOを横断するプランディレクトリ
- iPhone / Google Pixel / Galaxy / Xperia / AQUOS などの端末カタログ
- 画像付きの端末・料金プラン比較
- 新規契約・乗り換え・機種変更・家族契約などの状況別比較
- 月額料金、初期費用、割引条件、端末代金を分けた試算
- スマートフォン、タブレット、PCに対応するレスポンシブUI

## 現在の状態

初期UIプロトタイプを実装中です。現在のプラン一覧・端末一覧は画面構成のための仮表示であり、料金・割引・端末価格の正確性を示すものではありません。各社の公式情報を確認し、出典と確認日を付けて順次データを登録します。

端末画像についても、公式素材の利用条件を確認したうえで掲載します。現段階の端末ビジュアルはカテゴリを示す仮イラストです。

## GitHub Pages

GitHub の Settings → Pages で、Build and deployment を **Deploy from a branch**、Branch を **main / /(root)** に設定すると公開できます。

## 技術構成

- HTML
- CSS
- Vanilla JavaScript

外部フレームワークやバックエンドに依存しない初期構成です。
