# 統合ライフハックツール

大学生向けの SPA 型統合ライフハックツールです。

## 機能
- 晩御飯献立ルーレット
- CYBER PONG AI ミニゲーム
- 留年回避 時間割マネージャー
- タスク＆リマインダーカレンダー
- 設定画面

## 実行方法
ローカルサーバーで起動してください。例: Live Server

## ディレクトリ構成
- index.html
- main.js
- style.css
- manifest.webmanifest
- sw.js
- features/
  - dinner_roulette.html
  - minigame.html
  - timetable_tool.html
  - calendar.html
  - settings.html

## localStorage 主キー
- selectedFeature
- lastDinnerMain / lastDinnerNutrition
- lastLimitBreakTime
- cyberPongAIData
- timetable_categories / timetable_subjects / timetable_settings
- calendar_tasks_v1
- calendar_ui_state_v1
- calendar_notification_state_v1

## 通知について
Service Worker と Push 受信口は実装済みです。
ただし、実際の Web Push の完全なバックグラウンド配信には Push サーバー実装と VAPID 鍵が必要です。
現状コードでは以下を提供します。
- Service Worker 登録
- Push イベント受信ハンドラ
- 通知クリックでの復帰
- アプリ起動中のリマインド判定
- Service Worker 経由の通知表示
