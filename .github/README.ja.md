# GoodTwitter2（run-jp版）

[English](README.md)

x.com（旧Twitter）の見た目を昔の Twitter に近づけるユーザースクリプト「GoodTwitter2」を、現在の x.com で動くように修正した非公式版です。

本家は [Bl4Cc4t/GoodTwitter2](https://github.com/Bl4Cc4t/GoodTwitter2) です。本家の v1.0.0-beta.6 は、x.com の変更によりあちこち動かなくなっています。このリポジトリでは、修正が本家に取り込まれるまでの暫定版を配布しています。

## インストール

1. ブラウザに [Tampermonkey](https://www.tampermonkey.net/) か [Violentmonkey](https://violentmonkey.github.io/get-it/) を入れます。
2. [goodtwitter2.user.js](https://github.com/run-jp/GoodTwitter2/releases/latest/download/goodtwitter2.user.js) を開き、インストールします。

- 本家の GoodTwitter2 がすでにインストールされている場合は、このビルドで上書きされます。
- 今後のアップデートは、このリポジトリの[リリース](https://github.com/run-jp/GoodTwitter2/releases)から提供されます。
- Chrome で Tampermonkey を入れても動かないときは、ユーザースクリプトの実行が許可されているかを確認してください（[Tampermonkey の説明](https://www.tampermonkey.net/faq.php?q=Q209)、英語）。

動作確認は Firefox と Chrome の Tampermonkey で行っています。Violentmonkey では確認していません。

## 旧UIと新UI

x.com の Web UI には現在、`旧UI` と `新UI` の2種類があり、どちらになるかはアカウントによって違います。詳しくは[現状の x.com Web UI の解説](https://github.com/run-jp/GoodTwitter2/blob/typescript-port-fixes/doc/x-web-ui-note.ja.md)を参照してください。

run-jp版は両方に対応しています。自分がどちらを使っているかは、サイドバーのフッターにある `(旧UI)` または `(新UI)` の表示でわかります。

2026年12月31日以降、テスト用のアカウントがすべて旧UIに戻されたため、それ以降の変更は新UIで十分に確認できていません。

## 主な機能

- 画面上部のナビバー、左サイドバーのプロフィールなど、昔の Twitter に近いレイアウト
- Twitter の鳥アイコン
- 昔のレイアウトのプロフィールページ（設定でオンにします）

### run-jp版で追加した主な設定

x.com の「設定」にある「GoodTwitter2」から変更できます。

| 分類 | できること |
|---|---|
| フォント / 色 | 表示フォントを選ぶ、文字を太くする |
| アイコン / ボタン | ツイートの Grok アイコン、Grok とチャットのボタンを非表示にする |
| 画像 / リンク | 外部リンク画像を目立たせる |
| 画面の幅 | 中央パネルの幅を広げる |
| サイドバー | 右サイドバーの項目をすべて左に移す、欄の並び順を変える（※） |
| トレンド | おすすめトレンドの数を変える（※）、トレンドランキングを表示する（※） |
| x.com のおすすめ / 広告 | 関連性の高いユーザーを非表示にする、広告を非表示にする |
| 通知 | 通知を開いたとき、いつも「すべて」タブを表示する |

（※）新UIでは未対応です。

本家の設定もほぼそのまま使えます。x.com 側の機能がなくなって意味のなくなった設定は削除しました。

## うまく動かないとき

[Issues](https://github.com/run-jp/GoodTwitter2/issues) で知らせてください。日本語で構いません。次のことを書いてもらえると助かります。

- `旧UI` と `新UI` のどちらか
- GoodTwitter2 のバージョン（GoodTwitter2 の設定画面の上に表示されます）
- ブラウザとユーザースクリプトマネージャーの名前、バージョン

run-jp版の不具合は、本家には報告しないでください。

## 変更履歴とソースコード

- 変更履歴: [リリース](https://github.com/run-jp/GoodTwitter2/releases)
- ソースコード: [typescript-port-fixes](https://github.com/run-jp/GoodTwitter2/tree/typescript-port-fixes) ブランチ（本家の `typescript-port` に修正を加えたもの）
- 本家へのプルリクエスト: [#609](https://github.com/Bl4Cc4t/GoodTwitter2/pull/609)（旧UI）、[#610](https://github.com/Bl4Cc4t/GoodTwitter2/pull/610)（新UI）
- 本家の README: [readme.md](https://github.com/run-jp/GoodTwitter2/blob/typescript-port-fixes/readme.md)（翻訳者の一覧、使用ライブラリなど）

## 備考

GoodTwitter2 の作者は [Bl4Cc4t](https://github.com/Bl4Cc4t) さんです。run-jp版の分析とコードは、AI コーディングアシスタント（Claude）を使って作成しました。
