<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | da860af7d8ab -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / metarang-media" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/metarang-media" />
  <meta itemprop="programmingLanguage" content="JavaScript (Node.js 22 ESM), JSON, XML, Markdown" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />

# Metarang オープンソースメタバース (`WORLD-OF-METARANG`) / `metarang-media` (`REPO-011`)

[![監査バージョン](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md)
[![40リポジトリ準備度](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json)
[![運用フロー](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**言語切替（7言語標準パリティ）：**
[**English (`en-US`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/README.md) ·
[**فارسی (`fa-IR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.fa.md) ·
[**العربية (`ar-SA`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ar.md) ·
[**Русский (`ru-RU`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ru.md) ·
[**简体中文 (`zh-CN`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.zh.md) ·
[**Türkçe (`tr-TR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.tr.md) ·
[**日本語 (`ja-JP`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ja.md)

<!-- METARANG-7LANG-HEADER-END -->

> **40リポジトリ構成の Metarang オープンソースメタバース（`100M+` 同時接続目標）における、公式バイリンガル SEO/GEO ナレッジハブ、AI クローラーインデックス（`llms.txt`・`llms-full.txt`・`sitemap-discussions.xml`）、16カテゴリ GitHub Discussions レジストリ、ツリー構造分析アーカイブ、および第5ガバナンスボールト（`geo-dossiers/`）。**

---

## 1. アーキテクチャ上の役割と4次元（4D）ガバナンス分類

**`WORLD-OF-METARANG/metarang-media`**（`REPO-011`、運用エイリアス `REPO-035`）は、**Metarang オープンソースメタバース**の中央バイリンガル SEO/GEO ナレッジハブ、AI クローラーインデックス生成器、16カテゴリ GitHub Discussions レジストリ、および第5ガバナンスボールトです。外部依存ゼロの **Node.js 22 ESM** ビルダー（`scripts/build-seo-geo-index.mjs`、`160` LOC）が上限なしの言語別 `>350` 純粋散文語数深度ゲート（`MIN_PROSE_WORDS_PER_LANG = 351`）を強制し、`Schema.org TechArticle` JSON-LD と HTML5 Microdata レコードを生成するとともに、日次ツリー構造アーカイブ `media-status.json` および `specialist-rankings.json`（`archives/2026/MM/Wxx/DD/`）と連携します。

| ガバナンス次元 | 検証済み基準値 (`AUDIT-v2026.12.19-R3`) | 根拠ソース |
| :--- | :--- | :--- |
| **リポジトリID・スラッグ** | `REPO-011`（別名 `REPO-035`）· `WORLD-OF-METARANG/metarang-media` | `audit-engine/catalog/index-40-repos.json` |
| **科学ブランチ・ステージ** | `ai-mcp-graph` · `stage3-ai-mcp` | `technical-analysis.json` (`schema_version: 2.3.0`) |
| **実行 / デプロイ層** | `AI-Governance-Specs` · `declarative-schema-or-ci` | GitHub Discussions + Node.js 22 インデクサ + `task-hub` Cron |
| **重要度階層・準備度** | `Tier-2-Core-Domain` · **`86%`**（目標規模 `100M+`） | `AUDIT-v2026.12.19-R3` |
| **ベースライン SHA (`main`)** | `5e358511c219b2df9dbf875371a435de7d4ebe87` | `git rev-parse origin/main` |
| **ライセンス・コード所有権** | `AGPL-3.0-only` *（ドリフト：`package.json:6` は `MIT` を宣言）* · `@hosseinqadiri` (`HM-2000001`) | `.github/CODEOWNERS`, `package.json:6` |
| **コードベース規模** | 追跡ファイル `42` 件 · `.pyc` `0` 件 · ソース/ワークフロー `220` LOC（総コード `263` LOC） | Git ツリー + AST スキャン（`.json(28), .md(3), .mjs(2), .yml(1)`） |
| **シンボル・テスト** | 索引済み AST/ワークフローシンボル `6` 件 · テスト `1` ファイル（`1` ケース、`43` LOC、`node:test`） | `scripts/build-seo-geo-index.mjs`, `tests/media-seo-geo.test.mjs` |
| **レジストリ・アーカイブ** | 議論カテゴリ `16` 件 · メディアチャネル `6` 件 · スコア重み `9` 件 · 日次スナップショット `24` 件 + `archives/state.json` | `config/*.json`, `archives/2026/12/W50..W51/*` |
| **アトミックロック連携先** | `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine` | クロスリポジトリ RPC・設定・ワークフロー監査 |

---

## 2. クロスリポジトリ構成とデータフロー図

`metarang-media` は、宣言的コンテンツガバナンス（`config/*.json`）、Node.js 22 クローラーインデックス生成（`llms.txt`・`llms-full.txt`・`sitemap-discussions.xml`）、`task-hub` の段階的バイリンガル公開キュー（`16` カテゴリの GitHub Discussions へ `10` 分間隔で配信）、および `github-bale-router` のリアルタイム22列メディアブリーフ配信と `archives/` への `30` 分間隔チャネル死活監視・XP ランキング集計を統合します。

### 2.1 システムトポロジ・フローチャート

```mermaid
flowchart LR
  subgraph Config["宣言的 JSON レジストリ (config/)"]
    DC["discussion-categories.json (16カテゴリ, >=351語)"]
    MC["media-channels.json (6チャネル, 30分同期)"]
    SW["scoring-weights.json (9 XP重み)"]
  end

  subgraph Engine["Node.js 22 ESM SEO/GEO インデクサ"]
    B["scripts/build-seo-geo-index.mjs (160 LOC)"]
    G["validateLongFormDepth + buildBilingualSeoGeoRecord"]
  end

  subgraph Crawler["AI・検索エンジン向け発見アーティファクト"]
    L1["llms.txt"]
    L2["llms-full.txt"]
    SM["sitemap-discussions.xml"]
  end

  subgraph Peers["アトミックロック連携エコシステム"]
    TH["task-hub (段階的公開キュー & XP貢献台帳)"]
    BR["github-bale-router (22列ブリーフ & 3ボットフェイルオーバー)"]
    GD["GitHub Discussions (R_kgDOWLHJMA / 16カテゴリ)"]
    AR["archives/2026/MM/Wxx/DD + state.json (24日次スナップショット)"]
    AE["audit-engine & repo-topology (40リポジトリメッシュ)"]
  end

  DC --> B
  MC --> B
  B --> L1
  B --> L2
  B --> SM
  DC --> TH
  TH --> G
  G --> GD
  GD --> BR
  MC --> AR
  SW --> AR
  TH --> AR
  AE --> DC
```

### 2.2 公開・インデックス生成・メディアブリーフ シーケンス図

```mermaid
sequenceDiagram
  autonumber
  participant TH as task-hub (段階的公開キュー)
  participant IDX as build-seo-geo-index.mjs
  participant GH as GitHub Discussions (16カテゴリ)
  participant BR as github-bale-router (22列ブリーフ)
  participant ARC as archives/ (state.json + 日次JSON)

  TH->>IDX: validateLongFormDepth(en, fa) & buildBilingualSeoGeoRecord(item)
  IDX->>IDX: コードブロック/コメント/表/URLを除去し各言語>=351語を検証 (maxCap=null)
  IDX-->>TH: Schema.org TechArticle JSON-LD + HTML5 Microdata + PTnM を返却
  TH->>GH: カテゴリノードIDへバイリンガル議論を公開（10分間隔）
  GH-->>BR: GitHub Discussion Webhook イベントを発火
  BR->>BR: バイリンガル指標を解析し22列メディアブリーフを配信（3ボットBale冗長化）
  Note over TH,BR: 契約ドリフト: worker.js:982 は "pure prose words" を期待、staged-publication-queue.js:166 は別書式
  loop 30分ごと（チャネル死活監視とXP集計）
    TH->>ARC: 6メディアチャネルを監視し9スコア重みを集計
    ARC-->>GH: ライブスレッド更新 (D_kwDOWLHJMM4Ar339 & D_kwDOWLHJMM4Ar33-)
  end
  IDX->>IDX: npm run build -> llms.txt, llms-full.txt, sitemap-discussions.xml を出力
```

---

## 3. コードベース構造と全エクスポートシンボル一覧

ベースライン `5e358511c219b2df9dbf875371a435de7d4ebe87` 時点で、`metarang-media` は外部 npm 依存ゼロの `42` 追跡ファイル（ソース/ワークフロー `220` LOC、テスト `43` LOC、合計 `263` LOC）で構成されます。

### 3.1 リポジトリモジュール・アセット構成

| パス | 種別 | 規模 | 検証済み責務 |
| :--- | :--- | :---: | :--- |
| `scripts/build-seo-geo-index.mjs` | ESM JavaScript | `160` LOC | 純粋散文語数カウント、`>=351` 語バイリンガルゲート、JSON-LD/Microdata 生成、`llms.txt`/`llms-full.txt`/`sitemap-discussions.xml` CLI 出力。 |
| `.github/workflows/metarang-core.yml` | Actions YAML | `60` LOC | 統一 `ci-actions@v2` 呼び出し（`governance`、`auto-ci`、`domain-pr-gates`、`ai-spec-gate`、`semantic-release`、`security-gate`、`issue-guard`）。 |
| `tests/media-seo-geo.test.mjs` | `node:test` | `43` LOC | `min_prose_words_per_language === 351`、`max_prose_words_cap === null`、短文拒否、JSON-LD/Microdata 生成を検証（`1` テスト）。 |
| `config/*.json` | JSON レジストリ | `3` ファイル | `discussion-categories.json`（`16` カテゴリ）、`media-channels.json`（`6` チャネル）、`scoring-weights.json`（`9` XP 重み）。 |
| `archives/2026/12/W50..W51/**` | JSON スナップショット | `24` ファイル | 日次 `media-status.json` + `specialist-rankings.json`（`2026-12-08`～`2026-12-19`）および `archives/state.json`（`61` 行）。 |
| `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` | クローラーフィード | `3` ファイル | AI クローラー発見インデックス（`37` / `40` 行）および XML サイトマップ（`21` 行）。 |

### 3.2 全索引済み AST・ワークフローシンボル（`6` シンボル）

| # | シンボル | ファイル・行番号 | 種別 | 正確なシグネチャ・挙動 |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `MIN_PROSE_WORDS_PER_LANG` | `scripts/build-seo-geo-index.mjs:6` | `export const` | 値 `351` — 各言語（`en`・`fa`）で上限なしの `>350` 純粋散文語数を厳格に要求。 |
| 2 | `countPureProseWords` | `scripts/build-seo-geo-index.mjs:8-16` | `export function` | `(markdownText) => number` — コードブロック、HTML コメント、Markdown 表、`http(s)` URL、記号を除去し、`length > 1` のトークンを集計。 |
| 3 | `validateLongFormDepth` | `scripts/build-seo-geo-index.mjs:18-34` | `export function` | `(proseEn, proseFa, minWords = 351) => Depth` — `190` WPM で `{ valid, wordsEn, wordsFa, totalWords, maxCap: null, readMinutesPerLang, readMinutesTotal, isoDuration }` を算出。 |
| 4 | `buildBilingualSeoGeoRecord` | `scripts/build-seo-geo-index.mjs:36-98` | `export function` | `(item) => { jsonLd, microdataHtml, depth }` — `item.enforceDepthGate` 有効時に深度ゲートを適用し、`TechArticle`（`TASK_DELIVERY` では `["TechArticle","CreativeWork"]`）JSON-LD と HTML5 Microdata を出力。 |
| 5 | `main` | `scripts/build-seo-geo-index.mjs:100-156` | CLI `function` | 保護付きエントリポイント（`L158-160`）：`>=16` カテゴリを検証し、`--check` 存在確認（`L140-147`）または `llms.txt`・`llms-full.txt`・`sitemap-discussions.xml` を書き出し。 |
| 6 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | Workflow | ガバナンス・CI・セキュリティ・リリース・Issue ガード用に `WORLD-OF-METARANG/ci-actions@v2` 再利用ワークフローを呼び出し。 |

### 3.3 全16カテゴリ GitHub Discussions レジストリ（`config/discussion-categories.json`）

リポジトリID: `R_kgDOWLHJMA` · 公開周期: `10` 分 · ポリシー: `min_prose_words_per_language: 351`、`max_prose_words_cap: null`、`zero_word_spam_policy: true`。

| # | カテゴリスラッグ | GraphQL ノード ID | ガバナンスストリーム | # | カテゴリスラッグ | GraphQL ノード ID | ガバナンスストリーム |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | `active-media-status` | `DIC_kwDOWLHJMM4DM8qA` | 30分間隔チャネル死活監視（`D_kwDOWLHJMM4Ar33-`） | 9 | `news` | `DIC_kwDOWLHJMM4DM-Ph` | エコシステムリリース・国際発表 |
| 2 | `algorithms` | `DIC_kwDOWLHJMM4DM8pf` | AI・トークノミクス・空間アルゴリズム（`+35` XP） | 10 | `service-announcements` | `DIC_kwDOWLHJMM4DM-QH` | ゲートウェイ更新・運用通知 |
| 3 | `articles` | `DIC_kwDOWLHJMM4DM8nf` | 長文バイリンガル技術研究記事（`+35` XP） | 11 | `specialist-rankings` | `DIC_kwDOWLHJMM4DM8pt` | 30分間隔ライブ XP ランキング（`D_kwDOWLHJMM4Ar339`） |
| 4 | `bugs` | `DIC_kwDOWLHJMM4DM8pY` | 検証済みバグ報告・セキュリティパッチ（`+15` XP） | 12 | `stability-bottlenecks` | `DIC_kwDOWLHJMM4DNw-z` | 負荷試験・レジリエンス診断 |
| 5 | `challenges` | `DIC_kwDOWLHJMM4DM8ng` | コーディング・3D・AI プロンプト懸賞 | 13 | `task-deliveries` | `DIC_kwDOWLHJMM4DNw-a` | 完了済み `task-hub` 納品（`CreativeWork`） |
| 6 | `executive-docs` | `DIC_kwDOWLHJMM4DM-QO` | エグゼクティブ憲章・アーキテクチャ ADR | 14 | `tasks` | `DIC_kwDOWLHJMM4DM8ni` | 40リポジトリ横断の検証済みタスク仕様 |
| 7 | `features` | `DIC_kwDOWLHJMM4DM8pX` | 承認済み機能・Web3 モジュール公開（`+20` XP） | 15 | `technologies` | `DIC_kwDOWLHJMM4DM8pm` | Go・Unity 6・Solidity・Next.js・Edge スタック |
| 8 | `ideas-publish-requests` | `DIC_kwDOWLHJMM4DM8qH` | コミュニティ提案・下書き公開申請 | 16 | `tutorials-guides` | `DIC_kwDOWLHJMM4DM-Pu` | バイリンガル導入ガイド・CLI ランブック |

---

## 4. 契約・SEO/GEO Schema.org 検証マトリクスと ESM 利用例

`metarang-media` は、`task-hub`（`staged-publication-queue.js`）および `github-bale-router`（`worker.js`）と共有するバイリンガル Schema.org と AI クローラー契約を定義します。

### 4.1 Schema.org・クロスリポジトリ契約検証マトリクス

| 契約 / 生成物 | 境界 | 検証済みスキーマ / 挙動 | 現在のドリフト・監査所見 |
| :--- | :--- | :--- | :--- |
| **Schema.org JSON-LD** | `buildBilingualSeoGeoRecord` -> クローラー | `TechArticle` / `CreativeWork`、`headline`、`inLanguage: ["en","fa"]`、`wordCount`、`timeRequired`（`PTnM`）、`datePublished`、`url`、`isPartOf`、`publisher`、`author`。 | **`SEC-MED-01`：** `</script>` ブレイクアウト対策の `<` -> `\u003c` エスケープが欠落。 |
| **HTML5 Microdata** | `buildBilingualSeoGeoRecord` -> Web パーサ | `data-task-uid`、メタタグ、`author`、二重 `articleBody`（`en` LTR / `fa` RTL）を持つ `<article itemscope itemtype="https://schema.org/TechArticle">`。 | **`SEC-MED-01`・`DEBT-MED-01`：** 生補間、`https://` 許可リストなし、`articleBody` 重複、`publisher`/`isPartOf` 欠落。 |
| **AI クローラーインデックス** | `build-seo-geo-index.mjs` -> LLM ボット | `llms.txt`・`llms-full.txt`：組織エンドポイント、`16` カテゴリ、`6` チャネル、5ソース方針。 | **3方向リポジトリ数ドリフト・`SEC-MED-02`：** 旧 README（`29`）、`config`/`llms.txt`（`39`）、`audit-engine`（`40`）；`L125` が `c.enabled` を無視。 |
| **XML サイトマップ** | `sitemap-discussions.xml` -> 検索 | Sitemaps 0.9：組織議論ルート（`hourly`、`1.0`）+ `16` カテゴリ URL（`daily`、`0.8`）。 | **`SEC-MED-05`：** 組織/リポジトリ接頭辞混在、`<lastmod>` 欠落、個別議論 `0` 件索引。 |
| **Bale 語数正規表現** | `task-hub` -> `github-bale-router` | 22列メディアブリーフ用の散文語数解析。 | **契約ドリフト (`MR-MED-05`)：** `worker.js:982` は `"pure prose words"` を期待、一方 `staged-publication-queue.js:166` は `"words (Uncapped Standard)"` を出力（サイレント `null`）。 |
| **読了時間計算式** | `metarang-media` 対 `task-hub` | `metarang-media:23` は `Math.max(4, Math.ceil((en + fa) / 190))` を使用。 | **算術ドリフト (`MR-MED-05`)：** `staged-publication-queue.js` は `ceil(en/190) + ceil(fa/190)` を合算（`±1` 分差）。 |

### 4.2 Node.js 22 ESM 利用スニペット

```js
import {
  MIN_PROSE_WORDS_PER_LANG,
  validateLongFormDepth,
  buildBilingualSeoGeoRecord,
} from "./scripts/build-seo-geo-index.mjs";

const depth = validateLongFormDepth(englishProse, persianProse, MIN_PROSE_WORDS_PER_LANG);
if (!depth.valid) {
  throw new Error(`Depth gate failed: EN=${depth.wordsEn}w, FA=${depth.wordsFa}w (min=${MIN_PROSE_WORDS_PER_LANG})`);
}

const { jsonLd, microdataHtml } = buildBilingualSeoGeoRecord({
  uid: "MR-INFRA-12-DEEP-DISC",
  eventType: "TASK_DELIVERY",
  titleEn: "Evidence-Driven Long-Form Discussion Engine",
  titleFa: "موتور سنتز مستندمحور دیسکاشن‌های عمیق دوزبانه",
  publishedAt: "2026-12-19T12:00:00Z",
  targetRepo: "metarang-media",
  discussionUrl: "https://github.com/WORLD-OF-METARANG/metarang-media/discussions",
  specialistGithub: "hosseinqadiri",
  citizenId: "HM-2000001",
  finalXp: 2437.5,
  slaStatus: "ON_TIME",
  summaryEn: englishProse,
  summaryFa: persianProse,
  enforceDepthGate: true,
});
```

---

## 5. 正確なインストール・同期・ビルド・テストコマンド

サードパーティ npm パッケージは不要です（`engines.node >= 22.0.0`、標準 `node:test`）。

```bash
node -v                  # Node.js >=22.0.0 を確認
npm run build            # llms.txt, llms-full.txt, sitemap-discussions.xml を再生成
npm run lint             # --check ゲート実行（カテゴリ数 >=16 とファイル存在確認）
npm run typecheck        # --check ゲートのエイリアス
npm test                 # pretest (npm run build) 実行後に node --test tests/media-seo-geo.test.mjs を実行
git status --short       # クローラーフィードや archives/ に意図しない変更がないか確認
```

> **運用上の注意 (`SEC-MED-04`)：** `package.json:11` は `"pretest": "npm run build"` を定義しておりテスト実行ごとにクローラーファイルを上書きします。一方 `--check` は `fs.existsSync` のみを確認します。バイト単位のドリフト検証は `MR-MED-03` で実装予定です。

---

## 6. 環境およびランタイム設定マトリクス

ランタイム設定はすべてバージョン管理された JSON ファイルで構成されます（ローカル `.env` 不要。CI では `.github/workflows/metarang-core.yml` で `GEMINI_API_KEY` を明示的に渡します）。

| 設定ファイル | キーおよび検証済み値 | 利用元と監査メモ |
| :--- | :--- | :--- |
| `config/discussion-categories.json` | `repository_id: "R_kgDOWLHJMA"`、`total_repositories: 39`、`publication_cadence_minutes: 10`、`categories`（`16` 件）、`content_engineering_policy`（`min_prose_words_per_language: 351`、`max_prose_words_cap: null`、`zero_word_spam_policy: true`、`5` 種の `evidence_sources`：`hub_issue_architecture_spec`、`pr_diff_telemetry_and_codebase_modules`、`docs_tasks_handoff_readme`、`four_gate_ci_security_and_kpi_ledger`、`cross_repo_topology_and_media_syndication_brief`）。 | `build-seo-geo-index.mjs` と `task-hub` が参照。`MR-MED-03` で `total_repositories` を `40` に更新予定。 |
| `config/media-channels.json` | `version: "1.1.0"`、`sync_interval_minutes: 30`、`external_api_base: "https://api.metarang.com"`、`6` チャネル：`website`（`metarang.com`）、`instagram`（`@metaverse_rang`）、`linkedin`（`metaverse-rang`）、`youtube`（`@metargb`）、`medium`（`@metarang.iran`）、`substack`（`metarangiran`）。 | `external_api_base` 未使用（`DEBT-MED-01`）；`L125` が `c.enabled` を無視（`SEC-MED-02`）。 |
| `config/scoring-weights.json` | `version: "1.0.0"`、`9` 重み：`article_or_algorithm_published: 35`、`release_published: 30`、`pr_merged: 25`、`feature_proposed_approved: 20`、`bug_reported_verified: 15`、`discussion_created: 10`、`discussion_comment: 4`、`issue_comment_constructive: 3`、`repo_star: 2`。 | ライブクレジットプロファイルを駆動；`3/9` キーは現在自動発行なし（`DEBT-MED-01`）。 |
| `archives/state.json` | `live_threads`（`specialist_rankings_id: D_kwDOWLHJMM4Ar339`、`active_media_status_id: D_kwDOWLHJMM4Ar33-`）、`activity_events`（`7` ハンドル）、`last_archive_hash`（約 `2.3 KB` の生 JSON 文字列）。 | `24` 件の日次スナップショット（`archives/2026/12/W50/08`..`W51/19`）と連動。`SEC-MED-05`・`PERF-MED-01` で追跡中。 |

---

## 7. `ci-actions@v2` 4段階ゼロオーバーライド品質ゲートと現行監査所見

`.github/workflows/metarang-core.yml` は `governance`、`auto-ci`、`security-gate`、`ai-spec-gate`、`domain-pr-gates`、`issue-guard`、`semantic-release` に対して `WORLD-OF-METARANG/ci-actions@v2` を強制します。憲法的不変条件は、厳格な `LF`（`\n`）改行、サードパーティ Actions の 40 文字 Commit SHA ピン留め、シークレットの明示的受け渡し、インライン SAST/シークレットスキャナ回避注釈の全面禁止、および直列 AI キュー（`ai-spec-gate.needs: [governance, security-gate]`）です。

| 所見ID | 重要度 | 正確な箇所 | 検証済みフォレンジック根拠 (`AUDIT-v2026.12.19-R3`) |
| :--- | :---: | :--- | :--- |
| **`SEC-MED-01`** | **HIGH** | `scripts/build-seo-geo-index.mjs:44-97` | `microdataHtml` に格納型 XSS と HTML 属性インジェクション（未エスケープの `uid`・タイトル・`publishedAt`・`discussionUrl`・`specialistGithub`・要約、`https://` 許可リストなし）；`jsonLd` に `</script>` 対策の `<` -> `\u003c` エスケープ欠落。 |
| **`SEC-MED-02`** | **MEDIUM** | `scripts/build-seo-geo-index.mjs:8-16,107-138` | `llms.txt`・`llms-full.txt`・`sitemap-discussions.xml` の未エスケープ XML と Markdown/プロンプトインジェクション；`L125` が `c.enabled` を無視；`countPureProseWords` が HTML タグおよび不可視 Unicode を除去しない。 |
| **`SEC-MED-03`** | **HIGH** | `.github/workflows/metarang-core.yml:11-20,37,48-50`・`.github/CODEOWNERS:11` | `ai-spec-gate` が `needs: [governance]` のみで `security-gate` を欠落；グローバル `write` 権限；`paths-ignore: ['archives/**']` 欠落により `semantic-release` が日次 ~`144` 回発火；`.github/CODEOWNERS:11` が存在しない `/CODEOWNERS` を参照。 |
| **`SEC-MED-04`** | **HIGH** | `scripts/build-seo-geo-index.mjs:140-147`・`package.json:6-11` | 空処理 `--check` は `fs.existsSync` のみ検査；`pretest: "npm run build"` がクローラーファイルを改変；`package.json:6` の `MIT` が `AGPL-3.0` と矛盾；`LICENSE`・`SECURITY.md`・`metarang.dna.json`・`.gitattributes` が欠落。 |
| **`SEC-MED-05`** | **MEDIUM** | `archives/state.json:52-60`・`W51/19/specialist-rankings.json:18-22` | `last_archive_hash` が SHA-256 hex ではなく約 `2.3 KB` の生 JSON を保存；`world-of-metarang-governance-app[bot]` が3位（`80` 点）に混入；`sitemap-discussions.xml` の接頭辞混在・`<lastmod>` 欠落・個別議論 `0` 件。 |
| **`PERF-MED-01`** | **HIGH** | `archives/2026/**`・`archives/state.json` | 一過性 `429`/`999` 応答による30分毎3コミットの Git 肥大化（~`144`/日、~`52,560`/年）と `409 Conflict` 競合；無制限の `activity_events` が ~`2K–5K` コントリビュータで GitHub Contents API `1 MB` 上限に到達。 |
| **`DEBT-MED-01`** | **MEDIUM** | `tests/media-seo-geo.test.mjs:1-43`, `llms-full.txt:1-40` | テストは `1` 件のみ（XSS/XML/CLI/`--check` テスト欠落）；`llms-full.txt` は `llms.txt` に `2` 行追加のみ；JSON-LD と Microdata の不整合（`articleBody` 重複、`publisher`/`isPartOf` 欠落）；未使用設定キー（`external_api_base`、`3/9` 重み）。 |

---

## 8. `task-hub` Issue-First ワークフロー・XP貢献台帳および5ガバナンスボールト

すべての変更には、[`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) の承認済み `Task-UID`、プッシュ**前**のリポジトリサブ Issue 作成・割当・紐付け、DCO 署名（`git commit -s`）、有効な `Citizen-ID`（`HM-xxxxxxx`）、バイリンガル `docs/tasks/<TASK-UID>/README.md`、および7言語 README パリティが必須です。マージ済み PR は `Q_exec` と SLA に応じた検証済み **XP**（`pr_merged: +25`、`article_or_algorithm_published: +35`）を **XP貢献台帳および国際エンジニア実績** に付与します。

### 8.1 優先度付きエンジニアリング・ロードマップ（`MR-MED-01` .. `MR-MED-05`）

| タスク UID | 優先度 | 施策 | 受入基準 |
| :--- | :---: | :--- | :--- |
| **`MR-MED-01`** | **P0** | Microdata・JSON-LD・XML・`llms.txt` のサニタイズ強化 | 全 HTML/属性エスケープ、JSON-LD の `\u003c` エスケープ、`https://`・スラッグ許可リスト、サイトマップ XML エスケープ、`c.enabled` フィルタ、HTML/不可視 Unicode 除去、JSON-LD/Microdata 整合。 |
| **`MR-MED-02`** | **P0** | CI 直列 AI ゲート修正と憲法ファイル整備 | `ai-spec-gate.needs: [governance, security-gate]` 設定、`paths-ignore: ['archives/**']` 追加、権限最小化、`AGPL-3.0` 統一、`LICENSE`/`SECURITY.md`/`metarang.dna.json`/`.gitattributes` 追加、`.github/CODEOWNERS:11` 修正。 |
| **`MR-MED-03`** | **P1** | バイト厳密 `--check` ゲートと40リポジトリ GEO 同期 | 生成物とディスクのバイト一致検証 + XML/JSON 検証、改変 `pretest` 削除、`total_repositories: 40` 更新、`llms-full.txt` と `sitemap-discussions.xml`（`<lastmod>` + 個別議論）拡張。 |
| **`MR-MED-04`** | **P1** | Git 肥大化・ボット混入・`1 MB` 上限の解消 | `last_archive_hash` へ SHA-256 hex 保存、`*[bot]` の XP ランキング除外、`429`/`999` 揺らぎのデバウンス、Git Trees API によるアトミックコミットまたは30分テレメトリの R2/KV 移行。 |
| **`MR-MED-05`** | **P2** | クロスリポジトリ契約統一とテスト網羅率 `>=95%` 達成 | `staged-publication-queue.js` と `github-bale-router`（`pure prose words` 正規表現 + 22列マッピング）を `metarang-media` スキーマへ統一し、単体・XSS・CLI ドリフト・スキーマテストを拡充。 |

### 8.2 5ガバナンスボールト参照リンク（`AUDIT-v2026.12.19-R3`）

| ボールト | ガバナンスリポジトリ | `metarang-media` (`REPO-011`) 公式アーティファクト |
| :-: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/metarang-media.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/metarang-media.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`metarang-media.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/metarang-media.GEMINI.md) · ローカル [`GEMINI.md`](../../GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`metarang-media-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/metarang-media-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/metarang-media.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/feat/mr-readme-00-intel-mesh/geo-dossiers/metarang-media.md) · [`llms.txt`](../../llms.txt) · [`llms-full.txt`](../../llms-full.txt) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **標準ロールとアーキテクチャ層:** `metarang-media` · `repos` / `automated-media-intelligence` (`ci_profile: media-automation`) — Bilingual GitHub Discussions GEO/SEO publisher, llms.txt & social media ledger | سامانه انتشار دوزبانه رسانه، سئو/GEO و دفترکل محتوای متارنگ
- **GOV-STAGE-11 デリバリー経路:** 標準ガバナンス保護 `PR -> main` (`dokploy_stage_enabled: false`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **下流コンシューマー（`LOCKSTEP` ピア）:** なし（独立ノード）
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-AI-07`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/scripts/build-seo-geo-index.mjs#L36-L98) (buildBilingualSeoGeoRecord) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
