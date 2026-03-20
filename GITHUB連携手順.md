# GitHub 連携手順

## ステップ1: Git のインストール

現在、PC に Git がインストールされていないか、PATH が通っていない可能性があります。

1. **Git for Windows をダウンロード**
   - https://git-scm.com/download/win にアクセス
   - インストーラーをダウンロードして実行

2. **インストール時**
   - 基本的には既定の設定のままで問題ありません
   - 「Git from the command line and also from 3rd-party software」を選ぶと、どのターミナルからも `git` コマンドが使えます

3. **インストール後**
   - **Cursor / ターミナルを一度閉じて開き直す**と、`git` が認識されます

---

## ステップ2: GitHub アカウントの準備

- まだの場合は https://github.com でアカウントを作成
- ログインしておく

---

## ステップ3: リポジトリの初期化と初回コミット

**Cursor のターミナル**（または PowerShell）で、プロジェクトフォルダに移動してから実行します。

```powershell
cd "c:\Users\濱島春太\OneDrive\デスクトップ\portfolio0"

# Git リポジトリを初期化
git init

# ユーザー名・メール（初回のみ。GitHub の情報と合わせるとよい）
git config user.name "あなたの名前"
git config user.email "your-email@example.com"

# 全ファイルをステージ
git add .

# 初回コミット
git commit -m "Initial commit"
```

---

## ステップ4: GitHub にリポジトリを作成

1. https://github.com/new を開く
2. **Repository name**: 例）`portfolio0`
3. **Public** を選択（Private でも可）
4. **「Add a README file」などはチェックしない**（ローカルに既にコードがあるため）
5. **Create repository** をクリック

---

## ステップ5: リモートを追加してプッシュ

GitHub の作成後、表示される「…or push an existing repository from the command line」のコマンドを使います。

**GitHub のユーザー名を `YOUR_USERNAME`、リポジトリ名を `portfolio0` とした例：**

```powershell
git remote add origin https://github.com/YOUR_USERNAME/portfolio0.git
git branch -M main
git push -u origin main
```

- `YOUR_USERNAME` は実際の GitHub ユーザー名に置き換えてください
- プッシュ時に **GitHub のユーザー名とパスワード**（または **Personal Access Token**）の入力が求められます  
  - パスワード認証は廃止されているため、**Personal Access Token** を使う必要があります  
  - 作成: GitHub → Settings → Developer settings → Personal access tokens → Generate new token

---

## まとめチェックリスト

- [ ] Git for Windows をインストール
- [ ] Cursor / ターミナルを再起動
- [ ] `git init` と初回 `git commit` を実行
- [ ] GitHub で新しいリポジトリを作成
- [ ] `git remote add origin` と `git push` を実行
- [ ] 必要に応じて Personal Access Token を作成・使用

ここまで完了すると、このフォルダと GitHub のリポジトリが連携した状態になります。
