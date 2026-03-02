# 基礎代謝・消費カロリー計算ツール

Harris-Benedict式を使用して基礎代謝量（BMR）と1日の総消費カロリー（TDEE）を計算するWebアプリです。BMIや適正体重の計算も行い、Claude AIによる解説機能も搭載しています。

## 機能

- **基礎代謝量（BMR）計算** - Harris-Benedict式を使用
- **1日の総消費カロリー（TDEE）計算** - 活動レベルに応じた係数を適用
- **BMI計算** - BMIカテゴリの表示
- **適正体重範囲** - BMI 18.5〜24.9の範囲で算出
- **AI解説** - Claude Haikuによる簡潔な解説
- **AI詳細解説** - Claude Sonnetによる詳細な解説とアドバイス
- **URLシェア機能** - 入力値をURLパラメータに含めてシェア

## 環境変数の設定

### 1. `.env.local` ファイルを作成

```bash
cp .env.example .env.local
```

### 2. Anthropic API Keyを設定

[Anthropic Console](https://console.anthropic.com/) にアクセスしてAPI Keyを取得し、`.env.local` に設定します。

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> **重要**: API Keyは絶対にGitにコミットしないでください。`.env.local` はすでに`.gitignore`に含まれています。

## ローカル開発

### 前提条件

- Node.js 18以上
- npm または yarn

### セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## Vercelへのデプロイ

### 1. GitHubリポジトリにプッシュ

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Vercelでプロジェクトをインポート

1. [Vercel](https://vercel.com) にログイン
2. 「New Project」をクリック
3. GitHubリポジトリを選択
4. **Framework Preset**: `Next.js` を選択
5. **Environment Variables** に `ANTHROPIC_API_KEY` を追加
6. 「Deploy」をクリック

### 3. 環境変数の設定（Vercel）

Vercelのプロジェクト設定 → Environment Variables で以下を設定：

| 変数名 | 値 |
|--------|-----|
| `ANTHROPIC_API_KEY` | Anthropic ConsoleのAPI Key |

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **AI**: Anthropic Claude API
  - 簡潔解説: `claude-haiku-4-20250514`
  - 詳細解説: `claude-sonnet-4-20250514`

## ファイル構成

```
/
├── app/
│   ├── page.tsx          # メインページ
│   ├── layout.tsx        # レイアウト
│   ├── globals.css       # グローバルCSS
│   └── api/
│       └── explain/
│           └── route.ts  # Claude API呼び出しエンドポイント
├── components/
│   ├── CalculatorForm.tsx  # 入力フォーム
│   ├── Results.tsx         # 計算結果表示
│   └── ShareButton.tsx     # URLシェアボタン
├── lib/
│   └── calculations.ts   # 計算ロジック
├── .env.example          # 環境変数サンプル
└── README.md
```

## 計算式

### BMR（基礎代謝量）- Harris-Benedict式

**男性:**
```
BMR = 88.362 + (13.397 × 体重kg) + (4.799 × 身長cm) - (5.677 × 年齢)
```

**女性:**
```
BMR = 447.593 + (9.247 × 体重kg) + (3.098 × 身長cm) - (4.330 × 年齢)
```

### TDEE（1日の総消費カロリー）

| 活動レベル | 係数 |
|-----------|------|
| ほとんど運動しない | 1.2 |
| 軽い運動（週1〜3日） | 1.375 |
| 中程度の運動（週3〜5日） | 1.55 |
| 激しい運動（週6〜7日） | 1.725 |
| 非常に激しい運動（毎日激しく） | 1.9 |

## セキュリティ

- API Keyはサーバーサイド（API Routes）でのみ使用
- フロントエンドにAPI Keyは一切露出しない
- 入力値のバリデーションを実装
