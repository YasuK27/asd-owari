---
title: "メニューリストボックス"
category: "components"
slug: "menu-list-box"
document_type: "reference"
source_url: "https://design.digital.go.jp/dads/components/menu-list-box/"
language: "ja"
---

# メニューリストボックス （ 概要 ）

[2026年11月27日更新](changelog.md)

![スクリーンショット：メニューリストボックスの3つのパターン。](https://design.digital.go.jp/dads/images/components/menu-list-box/overview/menu_list_box_overview.png)

メニューリストボックスは内容を示すテキストラベルと開閉ステータスを示すアイコンの組み合わせで表現されたオープナーで開閉し、ボックス内にメニューリストを内包します。ドロップダウンと呼ばれることもあります。

## ユースケース

- メニューアイテムを、必要なときだけ開いて見せたいとき

  テーブルの列に対する追加アクションや、カードやリソースリストの各アイテムに対する操作の選択など、狭い領域で、必要なときだけメニューアイテムを開いて見せる場合に使用します。

## 注意が必要なケース

- フォームで値を選ぶときは、セレクトボックスを使う

  メニューリストボックスは、移動先や操作を選ぶためのメニューです。フォームで値を選ぶ入力項目は、メニューリストボックスで作らず、セレクトボックスを使用してください。

- 表示言語の切り替えには、ランゲージセレクターを使う

  ランゲージセレクターは、表示言語の切り替えに用途を絞ったコンポーネントです。メニューリストボックスとメニューリストを組み合わせて構成しています。表記や配置が決まっているため、表示言語の切り替えには、ランゲージセレクターを使用してください。

## 関連コンポーネント

- [メニューリスト](../menu-list/index.md)
- [セレクトボックス](../select/index.md)
- [水平メニュー](../horizontal-menu/index.md)
- [メガメニュー](../mega-menu/index.md)
- [ランゲージセレクター](../language-selector/index.md)

## 各種リソース

| 種別       | リソース                                                                                                                                          | 状態   |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| デザイン     | [Figmaデザインデータ（v2） \[新規タブで開きます\]](https://www.figma.com/community/file/1377880368787735577)                                                    | 提供中  |
| HTML版実装  | [ソースコード（GitHub） \[新規タブで開きます\]](https://github.com/digital-go-jp/design-system-example-components-html/tree/main/src/components/menu-list-box) | 提供中  |
|          | [サンプル（Storybook） \[新規タブで開きます\]](https://design.digital.go.jp/dads/html/?path=/docs/components-メニューリストボックス--docs)                              | 提供中  |
| React版実装 | ソースコード（GitHub）                                                                                                                                | 提供予定 |
|          | サンプル（Storybook）                                                                                                                               | 提供予定 |

# メニューリストボックス （ 使い方 ）

[2026年11月27日更新](changelog.md)

## 使い方

### 表示位置

![スクリーンショット：メニューアイテムの左端または右端を基準に揃えながら展開されているメニューリストボックスの2つの例。](https://design.digital.go.jp/dads/images/components/menu-list-box/overview/menu_list_box_alignment.png)

メニューリストボックスは、開閉の起点となるメニューアイテム等の左端、もしくは右端に揃え、視覚的にどのメニューアイテム等がメニューリストボックスのパネルをもっているのかが分かるようにします。

### メニューリストボックスの開き方

![スクリーンショット：水平メニューの項目から、メニューリストボックスが展開されている。](https://design.digital.go.jp/dads/images/components/menu-list-box/overview/menu_list_box_expand.png)

メニューリストボックスはクリックによって展開します。
