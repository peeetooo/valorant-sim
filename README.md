# VALORANT マクロシミュレーター

VALORANT のラウンドの立ち回り（チーム全体の動き・作戦）をブラウザで再現するシミュレーターです。

- 公開版（本番）: https://claude.ai/artifact/FrgefDYk5zrjZ8vtgUXzen

## 中身

| 場所 | 内容 |
|---|---|
| `simulator-pro/` | 本番版。`index.html` がビルド済みの1ファイル版 |
| `simulator-pro/src/` | 本番版のソース（JS・HTML・マップ画像の .b64） |
| `simulator-pro/preview/` | 確認用のスクリーンショット |
| `simulator/` | 最初の試作版（残しておく版） |
| `notes/` | プロ試合動画から読んだ動き・作戦のメモ |

## ビルド

```
python3 simulator-pro/src/build.py
```

`src/` の JS と画像をまとめて `simulator-pro/index.html` を作り直します。ブラウザで開けばそのまま動きます。

## 前の版に戻す

変更はコミットごとに残っています。GitHub の「Commits」から前の版の `simulator-pro/index.html` を開けば、その時点の版を取り出せます。
