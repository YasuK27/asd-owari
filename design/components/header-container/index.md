---
title: "ヘッダーコンテナ"
category: "components"
slug: "header-container"
document_type: "reference"
source_url: "https://design.digital.go.jp/dads/components/header-container/"
language: "ja"
---

# ヘッダーコンテナ （ 概要 ）

[2026年11月27日更新](changelog.md)

![スクリーンショット：ヘッダーコンテナの3つのパターン。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_overview.png)

ヘッダーコンテナは、ヘッダーに含まれるアイテムとして使う、さまざまなコンポーネントが内包されます。\
多くのコンポーネントを格納可能であるため、エリアで区切って示しています。

## ユースケース

- ヘッダー内にさまざまなアイテムを配置するとき

  ヘッダー内を複数のエリアで区切り、ロゴ、水平メニュー、ユーティリティリンク、ランゲージセレクター、検索ボックスなどのコンポーネントを配置します。画面幅に応じて、ワイド、ミディアム、コンパクトの構成があります。

## 注意が必要なケース

- 画面幅が狭いときは、ハンバーガーメニューボタンを使う

  水平メニューを置けるのは、ワイドだけです。ミディアムとコンパクトでは、ハンバーガーメニューボタンで開閉するモバイルメニューを使用します。詳しくは[使い方](index.md)を参照してください。

## 関連コンポーネント

- [ユーティリティリンク](../utility-link/index.md)
- [ランゲージセレクター](../language-selector/index.md)
- [検索ボックス](../search-box/index.md)
- [水平メニュー](../horizontal-menu/index.md)
- [ハンバーガーメニューボタン](../hamburger-menu-button/index.md)

## 各種リソース

| 種別       | リソース                                                                                       | 状態   |
| -------- | ------------------------------------------------------------------------------------------ | ---- |
| デザイン     | [Figmaデザインデータ（v2） \[新規タブで開きます\]](https://www.figma.com/community/file/1377880368787735577) | 提供中  |
| HTML版実装  | ソースコード（GitHub）                                                                             | 提供予定 |
|          | サンプル（Storybook）                                                                            | 提供予定 |
| React版実装 | ソースコード（GitHub）                                                                             | 提供予定 |
|          | サンプル（Storybook）                                                                            | 提供予定 |

# ヘッダーコンテナ （ 使い方 ）

[2026年11月27日更新](changelog.md)

## 仕様

### ワイド

#### フル

![スクリーンショット：フル幅のヘッダーコンテナの例。①ロゴが左上部にある。②ヘッダーコンテナアイテムがロゴの右側を右端まで埋めている。③水平メニューがその下部にあり、ロゴとヘッダーコンテナアイテムを跨ぐように配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_wide_full.png)

#### スリム

![スクリーンショット：スリム幅のヘッダーコンテナの例。①ロゴが左部にある。②ヘッダーコンテナアイテムが右部にある。③水平メニューがロゴとヘッダーコンテナアイテムの間を埋めるように配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_wide_slim.png)

### ミディアム

![スクリーンショット：ミディアム幅のヘッダーコンテナの例。①ロゴが左部にある。②ヘッダーコンテナアイテムがロゴの右側にあり、右端の④ハンバーガーメニューボタンまでの間を埋めるように配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_medium_1.png)

![スクリーンショット：ミディアム幅のヘッダーコンテナの例。①ロゴが左部にある。④ハンバーガーメニューボタンが右端に配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_medium_2.png)

### コンパクト

![スクリーンショット：コンパクト幅のヘッダーコンテナの例。①ロゴが左部にある。④ハンバーガーメニューボタンが右端にある。②ヘッダーコンテナアイテムがハンバーガーメニューボタンの左部に配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_compact_1.png)

![スクリーンショット：コンパクト幅のヘッダーコンテナの例。①ロゴが左部にある。④ハンバーガーメニューボタンが右端に配置されている。](https://design.digital.go.jp/dads/images/components/header-container/overview/header_container_compact_2.png)

- ①ロゴ

- ②ヘッダーコンテナアイテム

  ヘッダーコンテナアイテムのエリアには、ヘッダーコンテナ内のあらゆる汎用的なコンポーネントが内包されます。たとえば、以下のようなコンポーネントです。

  - ユーティリティリンク
  - ランゲージセレクター
  - 検索ボックス
  - 新規登録/ログイン/ログアウトボタン【今後、提供予定】

- ③水平メニュー

- ④ハンバーガーメニューボタン

  画面幅の狭いデバイスで、ヘッダーコンテナアイテムや水平メニューの項目を内包するメニューを開閉するボタンです。
