# ライフハック統合ツール

大学生向けの SPA（シングルページアプリケーション）型 統合ライフハックツールです。

## 機能一覧
- 晩御飯献立ルーレット
- タスク＆リマインドカレンダー
- 留年回避 時間割マネージャー
- CYBER PONG AI ミニゲーム
- 設定画面（サンプル）

## フォルダ構成
- `index.html`
- `main.js`
- `style.css`
- `README.md`
- `features/`
  - `dinner_roulette.html`
  - `calendar.html`
  - `timetable_tool.html`
  - `minigame.html`
  - `settings.html`

## 実行方法
`main.js` は `fetch()` で `features/*.html` を読み込むため、ローカルファイル直開きではなく Live Server などのローカルサーバーで実行してください。

## カレンダー機能の保存キー
- `calendar_tasks_v1`: タスク本体
- `calendar_ui_state_v1`: 表示中の年月などの UI 状態
- `calendar_notification_state_v1`: 通知重複防止や既読管理

## 通知仕様
- 本日タスクはカレンダー画面読込時に画面内通知します。
- ブラウザ通知は許可済みの場合に送信します。
- 周期リマインダーは既定で2時間ごとです。
- 「行った」を押すと、その時刻から次の周期カウントを再開します。

## 制約
ブラウザの通常ページのみで構成しているため、周期通知はページを開いている間に動作します。完全なバックグラウンド通知まで必要な場合は Service Worker / Push API への拡張が必要です。
