---
title: "ドロワー"
category: "components"
slug: "drawer"
document_type: "reference"
source_url: "https://design.digital.go.jp/dads/components/drawer/"
language: "ja"
---

# ドロワー （ 概要 ）

[2026年11月27日更新](changelog.md)

![スクリーンショット：モバイルメニューで構成されるドロワーの3つの展開パターン。](https://design.digital.go.jp/dads/images/components/drawer/overview/drawer_overview.png)

ブラウザ画面の左右端から展開し、モバイルメニューなどのコンポーネントを格納可能なコンテナです。

## ユースケース

- モバイルメニューなどを、画面の端から展開して表示したいとき

  ハンバーガーメニューボタンなどを起点に、ナビゲーションメニューを格納して開閉します。

## 注意が必要なケース

- 破壊的な操作の確認や短いメッセージの表示には、ドロワーではなく、モーダルダイアログを使う

  ドロワーは、ナビゲーションメニューを格納して開閉するコンポーネントです。削除などの破壊的な操作の確認や、短いメッセージの表示には、ドロワーではなく、モーダルダイアログを使用してください。

- ドロワーに設定や手続きのフォームを入れない

  設定や手続きのフォームをドロワーに入れると、フォーム内の入力や確認のために、さらに別のモーダルダイアログやポップアップが必要になる場合があり、モードが多重になってしまう可能性があります。また、ドロワーが表示されているあいだは、ドロワー外の情報を読んだりコピーしたりできません。設定や手続きのフォームは、ページ上に直接表示するようにしてください。なお、ヘッダーに置く検索ボックスは、画面幅が狭いときにドロワーの中へ移してもかまいません。

## 関連コンポーネント

- [ハンバーガーメニューボタン](../hamburger-menu-button/index.md)
- [モバイルメニュー](../mobile-menu/index.md)
- [モーダルダイアログ](../modal-dialog/index.md)

## 各種リソース

| 種別       | リソース                                                                                                                                    | 状態  |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- | --- |
| デザイン     | [Figmaデザインデータ（v2） \[新規タブで開きます\]](https://www.figma.com/community/file/1377880368787735577)                                              | 提供中 |
| HTML版実装  | [ソースコード（GitHub） \[新規タブで開きます\]](https://github.com/digital-go-jp/design-system-example-components-html/tree/main/src/components/drawer)  | 提供中 |
|          | [サンプル（Storybook） \[新規タブで開きます\]](https://design.digital.go.jp/dads/html/?path=/docs/components-ドロワー--docs)                               | 提供中 |
| React版実装 | [ソースコード（GitHub） \[新規タブで開きます\]](https://github.com/digital-go-jp/design-system-example-components-react/tree/main/src/components/Drawer) | 提供中 |
|          | [サンプル（Storybook） \[新規タブで開きます\]](https://design.digital.go.jp/dads/react/?path=/docs/component-dads-v2-drawer--full-drawer)              | 提供中 |

# ドロワー （ 使い方 ）

[2026年11月27日更新](changelog.md)

## 仕様

ハンバーガーメニューボタンのような起点となるコンポーネントによって開閉が制御されます。展開パターンとして、全面オーバーレイ、右・左タイプのオーバーレイを用意しています。

- ドロワーは必ずモードを持ちます（モーダル）。
- ドロワーにはエレベーションが設定され、親要素はオーバーレイシェードで覆われます。ドロワー内部に配置されたコンテンツやリンク以外にはアクセスできません。
- 「閉じる」ボタンの押下によりドロワーを閉じることができます。
