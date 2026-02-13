# 札幌ごみ収集カレンダー

札幌市のごみ収集日を確認できるWebアプリです。

## 🚀 公開方法

### オプション1: Netlify（推奨・最も簡単）

1. **GitHubリポジトリ作成**
   - GitHub.comにログイン
   - 新規リポジトリ作成
   - このフォルダの全ファイルをアップロード

2. **Netlifyで公開**
   - [Netlify](https://www.netlify.com/)にアクセス
   - 「Add new site」→「Import an existing project」
   - GitHubと連携
   - リポジトリを選択
   - デプロイ設定：
     ```
     Build command: (空欄)
     Publish directory: /
     ```
   - 「Deploy site」をクリック

3. **完了！**
   - `https://ランダム名.netlify.app` のURLが発行されます
   - カスタムドメインも設定可能（例：`sapporo-gomi.com`）

### オプション2: Vercel

1. [Vercel](https://vercel.com/)にアクセス
2. GitHubリポジトリをインポート
3. そのままデプロイ
4. URLが発行されます

### オプション3: GitHub Pages

1. GitHubリポジトリの Settings → Pages
2. Source を「main branch」に設定
3. `https://あなたのユーザー名.github.io/リポジトリ名/` でアクセス可能

### オプション4: ローカルで動かす

```bash
# ファイルをダウンロード
# index.htmlをダブルクリックで開く
# または、簡易サーバーを起動：

# Pythonがある場合
python -m http.server 8000

# Node.jsがある場合
npx serve .

# ブラウザで http://localhost:8000 を開く
```

## 📱 PWA機能（スマホアプリ化）

1. スマホのブラウザでサイトにアクセス
2. ブラウザのメニューから「ホーム画面に追加」を選択
3. アプリアイコンがホーム画面に追加されます
4. アプリのように起動できます

## ✨ 機能

- ✅ 今日・明日の収集予定表示
- ✅ 月間カレンダー表示
- ✅ ごみ種別一覧
- ✅ ブラウザ通知機能
- ✅ 複数地域対応
- ✅ オフライン動作
- ✅ 設定の永続化

## 🗺️ 対応地域

- 厚別区-❸
- 中央区-❶
- 北区-❷

※他の地域を追加する場合は、garbage-reminder-v2.jsx の regionSchedules に追加してください

## 📞 お問い合わせ

各区の清掃事務所の電話番号はアプリ内に記載されています。

## 🛠️ 技術スタック

- React 18
- Lucide Icons
- Web Notifications API
- Service Worker (PWA)
- LocalStorage

## 📄 ライセンス

MIT License - ご自由にお使いください

## 🤝 貢献

プルリクエスト歓迎です！
- 新しい地域の追加
- バグ修正
- 機能追加

---

作成日: 2026年2月13日
