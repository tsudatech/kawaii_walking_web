# 散歩メモ — 紹介ページ

散歩メモ（英語名 Walk Memo）の紹介ページ。HTML / CSS / JavaScript だけの静的サイトで、GitHub Pages 等にそのまま置ける。構成は `tsudatech/puzzle_chan_web` を踏襲している（スクリーンショットの節はなし）。

## ファイル

| ファイル | 役割 |
|---|---|
| `index.html` | 本文。**日本語の文はここが元**で、`data-i18n-key` を付けてある |
| `script.js` | 英語の文（`en`）／言語の切り替え／ヘッダ／フェードイン |
| `styles.css` | 配色とレイアウト。色はアプリの `Theme/Theme.swift` と同じ |
| `images/` | アプリアイコン（512px）と、アプリ内と同じキャラクターの絵 2 枚 |

文を足すときは、`index.html` に日本語を書いて `data-i18n-key` を付け、同じ名前で `script.js` の `en` に英語を足す。`?lang=en` / `?lang=ja` を付けると、その言語で開く（App Store Connect に英語のページを登録するときに使える）。

## 公開前に確かめること

- [ ] App Store の URL（`index.html` の「App Store でダウンロード」。いまは `href="#"`）
- [ ] 対応 iOS（いまのプロジェクト設定に合わせて 27.0。下げたら日英とも直す）
- [ ] 問い合わせ先メールアドレス（ほかのアプリの紹介ページと同じもの）
- [ ] プライバシーポリシーの最終更新日

## 書いてあることの根拠

アプリを変えたら、ここも見直す。パスは `kawaii_walking_memo/` から。

| 内容 | 根拠 |
|---|---|
| まわりの場所を地図に出す・動かした先で探す | `Models/AppModel.swift`（`toggleNearby` `findNearbyAgain`） |
| 種類は、日本語では神社、英語では美術館 | `Services/PlaceSearch.swift`（`categories`） |
| 行きたい場所を短く回る道順 | `Services/Course.swift`（5km 以内・10 か所まで） |
| 記録した場所を次の散歩の日も出す | `Models/Models.swift`（`Spot.keep`） |
| ロック画面の表示・一時停止と再開 | `../WalkWidget/`、`../Shared/WalkActivity.swift` |
| 歩数は距離からの目安 | `Models/Models.swift`（`Walk.steps`） |
| 画面を消しても記録するのは散歩中だけ | `Services/LocationTracker.swift`（`allowsBackgroundLocationUpdates`） |
| 地図・検索・道順は Apple のサービス | `Services/PlaceSearch.swift` |
| 写真は選んだものだけ | `Theme/Components.swift`（`PhotosPicker`） |
| iCloud は任意・写真は預けない | `Services/ICloudBackup.swift` |
| 広告は AdMob・許可と同意 | `Ads/AdsCenter.swift` |
| すべてのデータを消す | `Views/Settings/SettingsView.swift` |
# kawaii_walking_web
