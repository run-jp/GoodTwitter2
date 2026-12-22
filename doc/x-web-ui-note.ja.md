# 現状の x.com Web UI の解説

**`旧UI` と `新UI` について**（Web ブラウザからアクセスする x.com）

[English](x-web-ui-note.md)

## 現状どうなっている?

- 2026年12月現在、x.com（旧Twitter）は従来の Web UI を作り直している
  - 以降、x.com の従来の Web UI を `旧UI`、作り直している新しい Web UI を `新UI` と呼ぶ
- `新UI` の目的は、主に表示の高速化（[Windows Report](https://windowsreport.com/x-com-now-loads-faster-displays-first-posts-in-just-2-7-seconds-after-a-massive-overhaul/)）。外見は `旧UI` とほぼ変わらない
- 旧Twitter は、`新UI` を一部のユーザーに先行的に提供している

## 旧Twitter ユーザーからはどう見える?

- `旧UI` のユーザーと `新UI` のユーザーが混在している（カオス!）
- あなたのアカウントが `旧UI`、`新UI` のどちらで動作しているかは、運次第（カオス!）
- 1人で複数のアカウントを切り替えて利用している場合、次のどれになるかわからない（カオス!）
  - 全部が `旧UI`
  - 全部が `新UI`
  - `旧UI` と `新UI` が混在
- ある日突然 `旧UI` から `新UI` に切り替わる（カオス!）
- と思ったら、ある日突然 `新UI` から `旧UI` に戻されることもある（カオス!）
- `旧UI` と `新UI` は、外見がほぼ同じのため、区別がつかない（カオス!）
- `旧UI` と `新UI` は、外見はほぼ同じだが、中身の構造は全然違う（カオス!）

## GoodTwitter2 への影響は?

- `旧UI` は従来の Web UI だが色々と変更されていて、2025年12月にリリースされた GoodTwitter2 v1.0.0-beta.6 はあちこち動かなくなっている
- `新UI` は中身の構造がガラッと変わっているので、GoodTwitter2 v1.0.0-beta.6 はそもそもほとんど動かない。特に「設定」周りが壊滅状態
- 「GoodTwitter2 が動きません!」それは `旧UI` 上で動かないのか? それとも `新UI` 上で動かないのか?（カオス!）

## `旧UI` と `新UI` を見分ける方法は?

- [run-jp 版 GoodTwitter2](https://github.com/run-jp/GoodTwitter2/releases) v1.0.0-beta.6-run.5 以降をインストールすると、右カラムのフッターに `(旧UI)` または `(新UI)` と表示されるので、その表示で区別できる
