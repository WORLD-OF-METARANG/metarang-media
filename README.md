<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | da860af7d8ab -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / metarang-media" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/metarang-media" />
  <meta itemprop="programmingLanguage" content="JavaScript (Node.js 22 ESM), JSON, XML, Markdown" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ja.md)

> **Architectural Role (`ai-agents-mcp` · `REPO-011`):** Tier-2-Core-Domain `AI-Governance-Specs` repository in the 40-repository `WORLD-OF-METARANG` open-source metaverse mesh.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `metarang-media` (`REPO-011`)

> **Official Bilingual SEO/GEO Knowledge Hub, AI-Crawler Index (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), 16-Category GitHub Discussions Registry, Tree-Structured Analytics Archive, and Governance Vault #5 (`geo-dossiers/`) for the 40-repository WORLD-OF-METARANG metaverse (`100M+` concurrent ecosystem target).**

---

## 1. Architectural Role & 4D Governance Taxonomy

`WORLD-OF-METARANG/metarang-media` (`REPO-011`, operational alias `REPO-035`) is the centralized bilingual SEO/GEO knowledge hub, AI-crawler index generator, 16-category GitHub Discussions registry, and Governance Vault #5 for **WORLD-OF-METARANG**. Its zero-dependency **Node.js 22 ESM** builder (`scripts/build-seo-geo-index.mjs`, `160` LOC) enforces the uncapped `>350` pure-prose-word bilingual depth gate (`MIN_PROSE_WORDS_PER_LANG = 351`), emits `Schema.org TechArticle` JSON-LD and HTML5 Microdata records, and pairs with daily tree-structured `media-status.json` and `specialist-rankings.json` archives (`archives/2026/MM/Wxx/DD/`).

| Governance Dimension | Verified Ground-Truth Value (`AUDIT-v2026.12.19-R3`) | Evidence Source |
| :--- | :--- | :--- |
| **Repository ID & Slug** | `REPO-011` (alias `REPO-035`) · `WORLD-OF-METARANG/metarang-media` | `audit-engine/catalog/index-40-repos.json` |
| **Science Branch & Stage** | `ai-mcp-graph` · `stage3-ai-mcp` | `technical-analysis.json` (`schema_version: 2.3.0`) |
| **Execution / Deployment Plane** | `AI-Governance-Specs` · `declarative-schema-or-ci` | GitHub Discussions + Node.js 22 Indexer + `task-hub` Cron |
| **Criticality Tier & Readiness** | `Tier-2-Core-Domain` · **`86%`** (`100M+` target scale) | `AUDIT-v2026.12.19-R3` |
| **Baseline Commit SHA (`main`)** | `5e358511c219b2df9dbf875371a435de7d4ebe87` | `git rev-parse origin/main` |
| **License & Ownership** | `AGPL-3.0-only` *(drift: `package.json:6` declares `MIT`)* · `@hosseinqadiri` (`HM-2000001`) | `.github/CODEOWNERS`, `package.json:6` |
| **Codebase Footprint** | `42` tracked files · `0` `.pyc` · `220` source/workflow LOC (`263` total LOC) | Git tree + AST scan (`.json(28), .md(3), .mjs(2), .yml(1)`) |
| **Symbols & Tests** | `6` indexed AST/workflow symbols · `1` test file (`1` test, `43` LOC, `node:test`) | `scripts/build-seo-geo-index.mjs`, `tests/media-seo-geo.test.mjs` |
| **Registries & Archives** | `16` discussion categories · `6` media channels · `9` scoring weights · `24` daily archive snapshots + `archives/state.json` | `config/*.json`, `archives/2026/12/W50..W51/*` |
| **Atomic-Lock Peers** | `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine` | Cross-repo RPC, config & workflow audit |

---

## 2. Cross-Repository Architecture & Data-Flow Diagrams

`metarang-media` bridges declarative content governance (`config/*.json`), Node.js 22 crawler indexing (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), `task-hub` staged bilingual publication (`10`-minute cadence across `16` GitHub Discussions categories), and `github-bale-router` real-time 22-column Media Brief syndication plus `30`-minute health and XP leaderboard rollups into `archives/`.

### 2.1 System Topology Flowchart

```mermaid
flowchart LR
  subgraph Config["Declarative JSON Registries (config/)"]
    DC["discussion-categories.json (16 Categories, >=351w)"]
    MC["media-channels.json (6 Channels, 30m Sync)"]
    SW["scoring-weights.json (9 XP Weights)"]
  end

  subgraph Engine["Node.js 22 ESM SEO/GEO Indexer"]
    B["scripts/build-seo-geo-index.mjs (160 LOC)"]
    G["validateLongFormDepth + buildBilingualSeoGeoRecord"]
  end

  subgraph Crawler["AI & Search Discovery Artifacts"]
    L1["llms.txt"]
    L2["llms-full.txt"]
    SM["sitemap-discussions.xml"]
  end

  subgraph Peers["Atomic-Lock Peer Ecosystem"]
    TH["task-hub (Staged Publication Queue & XP Ledger)"]
    BR["github-bale-router (22-Col Media Briefs & 3-Bot Failover)"]
    GD["GitHub Discussions (R_kgDOWLHJMA / 16 Categories)"]
    AR["archives/2026/MM/Wxx/DD + state.json (24 Daily Snapshots)"]
    AE["audit-engine & repo-topology (40-Repo Mesh)"]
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

### 2.2 Publication, Indexing & Media Brief Sequence

```mermaid
sequenceDiagram
  autonumber
  participant TH as task-hub (Staged Queue)
  participant IDX as build-seo-geo-index.mjs
  participant GH as GitHub Discussions (16 Categories)
  participant BR as github-bale-router (22-Col Briefs)
  participant ARC as archives/ (state.json + Daily JSON)

  TH->>IDX: validateLongFormDepth(en, fa) & buildBilingualSeoGeoRecord(item)
  IDX->>IDX: Strip fences/comments/tables/URLs & enforce >=351w/lang (maxCap=null)
  IDX-->>TH: Return Schema.org TechArticle JSON-LD + HTML5 Microdata + PTnM
  TH->>GH: Publish bilingual discussion into category node ID (10m cadence)
  GH-->>BR: Trigger GitHub Discussion webhook
  BR->>BR: Parse metrics & dispatch 22-column Media Brief (3-bot Bale failover)
  Note over TH,BR: Drift: worker.js:982 expects "pure prose words" vs staged-publication-queue.js:166
  loop Every 30 Minutes (Channel Health & XP Rollup)
    TH->>ARC: Probe 6 channels & aggregate 9 scoring weights
    ARC-->>GH: Refresh Live Threads (D_kwDOWLHJMM4Ar339 & D_kwDOWLHJMM4Ar33-)
  end
  IDX->>IDX: npm run build -> write llms.txt, llms-full.txt, sitemap-discussions.xml
```

---

## 3. Codebase Anatomy & Complete Exported Symbols

At baseline `5e358511c219b2df9dbf875371a435de7d4ebe87`, `metarang-media` holds `42` tracked files (`220` source/workflow LOC, `43` test LOC, `263` total LOC) with zero external npm dependencies.

### 3.1 Repository Module & Asset Map

| Path | Kind | Scale | Verified Responsibility |
| :--- | :--- | :---: | :--- |
| `scripts/build-seo-geo-index.mjs` | ESM JavaScript | `160` LOC | Word counter, `>=351`-word bilingual gate, JSON-LD/Microdata builder, and CLI writer for `llms.txt`, `llms-full.txt`, and `sitemap-discussions.xml`. |
| `.github/workflows/metarang-core.yml` | Actions YAML | `60` LOC | Unified `ci-actions@v2` caller (`governance`, `auto-ci`, `domain-pr-gates`, `ai-spec-gate`, `semantic-release`, `security-gate`, `issue-guard`). |
| `tests/media-seo-geo.test.mjs` | `node:test` | `43` LOC | Verifies `min_prose_words_per_language === 351`, `max_prose_words_cap === null`, short-text rejection, and JSON-LD/Microdata generation (`1` test). |
| `config/*.json` | JSON Registries | `3` files | `discussion-categories.json` (`16` categories), `media-channels.json` (`6` channels), `scoring-weights.json` (`9` XP weights). |
| `archives/2026/12/W50..W51/**` | JSON Snapshots | `24` files | Daily `media-status.json` + `specialist-rankings.json` (`2026-12-08` to `2026-12-19`) plus `archives/state.json` (`61` lines). |
| `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` | Crawler Feeds | `3` files | AI-crawler discovery indexes (`37` / `40` lines) and XML sitemap (`21` lines). |

### 3.2 Complete Indexed AST & Workflow Symbols (`6` Symbols)

| # | Symbol | File & Line | Kind | Exact Signature / Behavior |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `MIN_PROSE_WORDS_PER_LANG` | `scripts/build-seo-geo-index.mjs:6` | `export const` | Value `351` — enforces strictly `>350` pure prose words per language (`en` & `fa`), uncapped above. |
| 2 | `countPureProseWords` | `scripts/build-seo-geo-index.mjs:8-16` | `export function` | `(markdownText) => number` — Strips code fences, HTML comments, Markdown tables, `http(s)` URLs, and Markdown punctuation; counts tokens with `length > 1`. |
| 3 | `validateLongFormDepth` | `scripts/build-seo-geo-index.mjs:18-34` | `export function` | `(proseEn, proseFa, minWords = 351) => Depth` — Computes `{ valid, wordsEn, wordsFa, totalWords, maxCap: null, readMinutesPerLang, readMinutesTotal, isoDuration }` at `190` WPM. |
| 4 | `buildBilingualSeoGeoRecord` | `scripts/build-seo-geo-index.mjs:36-98` | `export function` | `(item) => { jsonLd, microdataHtml, depth }` — Enforces depth gate when `item.enforceDepthGate` is true; emits `TechArticle` (or `["TechArticle","CreativeWork"]` on `TASK_DELIVERY`) JSON-LD & HTML5 Microdata. |
| 5 | `main` | `scripts/build-seo-geo-index.mjs:100-156` | CLI `function` | Entrypoint (`L158-160`): asserts `>=16` categories, serves `--check` existence check (`L140-147`), or writes `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`. |
| 6 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | Workflow | Invokes `WORLD-OF-METARANG/ci-actions@v2` reusable governance, CI, security, release, and issue-guard workflows. |

### 3.3 Complete 16-Category Discussions Registry (`config/discussion-categories.json`)

Repository ID: `R_kgDOWLHJMA` · Cadence: `10` min · Policy: `min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`.

| # | Category Slug | GraphQL Node ID | Governance Stream | # | Category Slug | GraphQL Node ID | Governance Stream |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | `active-media-status` | `DIC_kwDOWLHJMM4DM8qA` | Live `30m` channel health (`D_kwDOWLHJMM4Ar33-`) | 9 | `news` | `DIC_kwDOWLHJMM4DM-Ph` | Ecosystem releases & global announcements |
| 2 | `algorithms` | `DIC_kwDOWLHJMM4DM8pf` | AI, tokenomics & spatial algorithms (`+35` XP) | 10 | `service-announcements` | `DIC_kwDOWLHJMM4DM-QH` | Gateway upgrades & operational notices |
| 3 | `articles` | `DIC_kwDOWLHJMM4DM8nf` | Long-form bilingual technical research (`+35` XP) | 11 | `specialist-rankings` | `DIC_kwDOWLHJMM4DM8pt` | Live `30m` XP leaderboard (`D_kwDOWLHJMM4Ar339`) |
| 4 | `bugs` | `DIC_kwDOWLHJMM4DM8pY` | Verified bug & security patch briefs (`+15` XP) | 12 | `stability-bottlenecks` | `DIC_kwDOWLHJMM4DNw-z` | Load tests & resilience diagnostics |
| 5 | `challenges` | `DIC_kwDOWLHJMM4DM8ng` | Coding, 3D & AI prompt bounties | 13 | `task-deliveries` | `DIC_kwDOWLHJMM4DNw-a` | Completed `task-hub` deliveries (`CreativeWork`) |
| 6 | `executive-docs` | `DIC_kwDOWLHJMM4DM-QO` | Executive charters & constitutional ADRs | 14 | `tasks` | `DIC_kwDOWLHJMM4DM8ni` | Verified engineering task specs (40 repos) |
| 7 | `features` | `DIC_kwDOWLHJMM4DM8pX` | Approved feature & Web3 launches (`+20` XP) | 15 | `technologies` | `DIC_kwDOWLHJMM4DM8pm` | Go, Unity 6, Solidity, Next.js & Edge stack |
| 8 | `ideas-publish-requests` | `DIC_kwDOWLHJMM4DM8qH` | Community ideation & draft intake | 16 | `tutorials-guides` | `DIC_kwDOWLHJMM4DM-Pu` | Bilingual onboarding & CLI playbooks |

---

## 4. Contracts, SEO/GEO Schema.org Verification Matrix & ESM Usage

`metarang-media` defines the bilingual Schema.org and AI-crawler contracts shared with `task-hub` (`staged-publication-queue.js`) and `github-bale-router` (`worker.js`).

### 4.1 Schema.org & Cross-Repo Contract Verification Matrix

| Contract / Artifact | Boundary | Verified Schema / Behavior | Active Drift & Audit Findings |
| :--- | :--- | :--- | :--- |
| **Schema.org JSON-LD** | `buildBilingualSeoGeoRecord` -> Crawlers | `TechArticle` / `CreativeWork`, `headline`, `inLanguage: ["en","fa"]`, `wordCount`, `timeRequired` (`PTnM`), `datePublished`, `url`, `isPartOf`, `publisher`, `author`. | **`SEC-MED-01`:** Lacks `<` -> `\u003c` escape against `</script>` breakout. |
| **HTML5 Microdata** | `buildBilingualSeoGeoRecord` -> Web Parsers | `<article itemscope itemtype="https://schema.org/TechArticle">` with `data-task-uid`, metadata tags, `author`, dual `articleBody` (`en` LTR / `fa` RTL). | **`SEC-MED-01` & `DEBT-MED-01`:** Raw interpolation, no `https://` protocol check, duplicate `articleBody`, missing `publisher`/`isPartOf`. |
| **AI Crawler Indexes** | `build-seo-geo-index.mjs` -> LLM Bots | `llms.txt` & `llms-full.txt`: org endpoints, `16` categories, `6` channels, 5-source content policy. | **3-Way Repo Drift & `SEC-MED-02`:** Legacy README (`29`), `config`/`llms.txt` (`39`), `audit-engine` (`40`); `L125` ignores `c.enabled`. |
| **XML Sitemap** | `sitemap-discussions.xml` -> Search | Sitemaps 0.9: org discussions root (`hourly`, `1.0`) + `16` category URLs (`daily`, `0.8`). | **`SEC-MED-05`:** Mixes org/repo prefixes, omits `<lastmod>`, indexes `0` individual discussions. |
| **Bale Word-Count Regex** | `task-hub` -> `github-bale-router` | Parses prose depth for 22-column Media Briefs. | **Contract Drift (`MR-MED-05`):** `worker.js:982` expects `"pure prose words"`; `staged-publication-queue.js:166` emits `"words (Uncapped Standard)"` (`null` match). |
| **Reading-Time Formula** | `metarang-media` vs `task-hub` | `metarang-media:23` uses `Math.max(4, Math.ceil((en + fa) / 190))`. | **Arithmetic Drift (`MR-MED-05`):** `staged-publication-queue.js` sums `ceil(en/190) + ceil(fa/190)` (`±1` min). |

### 4.2 Node.js 22 ESM Usage Snippet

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

## 5. Exact Install, Sync, Build & Test Commands

Zero third-party npm packages are required (`engines.node >= 22.0.0`, built-in `node:test`).

```bash
node -v                  # Verify Node.js >=22.0.0
npm run build            # Regenerate llms.txt, llms-full.txt, sitemap-discussions.xml
npm run lint             # Execute --check gate (category count >=16 & artifact existence)
npm run typecheck        # Alias for --check gate
npm test                 # Runs pretest (npm run build) then node --test tests/media-seo-geo.test.mjs
git status --short       # Confirm no unintended mutations to crawler feeds or archives/
```

> **Caution (`SEC-MED-04`):** `package.json:11` sets `"pretest": "npm run build"`, rewriting crawler feeds on every test run while `--check` only verifies `fs.existsSync`. Byte-exact drift checking is scheduled in `MR-MED-03`.

---

## 6. Environment & Runtime Configuration Matrix

Runtime configuration is 100% declarative JSON (no `.env` file required locally; CI passes `GEMINI_API_KEY` explicitly in `.github/workflows/metarang-core.yml`).

| Configuration File | Keys & Verified Ground-Truth Values | Consumer & Audit Notes |
| :--- | :--- | :--- |
| `config/discussion-categories.json` | `repository_id: "R_kgDOWLHJMA"`, `total_repositories: 39`, `publication_cadence_minutes: 10`, `categories` (`16`), `content_engineering_policy` (`min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`, `5` `evidence_sources`: `hub_issue_architecture_spec`, `pr_diff_telemetry_and_codebase_modules`, `docs_tasks_handoff_readme`, `four_gate_ci_security_and_kpi_ledger`, `cross_repo_topology_and_media_syndication_brief`). | Used by `build-seo-geo-index.mjs` & `task-hub`. Update `total_repositories` to `40` in `MR-MED-03`. |
| `config/media-channels.json` | `version: "1.1.0"`, `sync_interval_minutes: 30`, `external_api_base: "https://api.metarang.com"`, `6` channels: `website` (`metarang.com`), `instagram` (`@metaverse_rang`), `linkedin` (`metaverse-rang`), `youtube` (`@metargb`), `medium` (`@metarang.iran`), `substack` (`metarangiran`). | `external_api_base` unused (`DEBT-MED-01`); `c.enabled` ignored at `L125` (`SEC-MED-02`). |
| `config/scoring-weights.json` | `version: "1.0.0"`, `9` weights: `article_or_algorithm_published: 35`, `release_published: 30`, `pr_merged: 25`, `feature_proposed_approved: 20`, `bug_reported_verified: 15`, `discussion_created: 10`, `discussion_comment: 4`, `issue_comment_constructive: 3`, `repo_star: 2`. | Drives Live Credit Profiles; `3/9` keys currently unemitted (`DEBT-MED-01`). |
| `archives/state.json` | `live_threads` (`specialist_rankings_id: D_kwDOWLHJMM4Ar339`, `active_media_status_id: D_kwDOWLHJMM4Ar33-`), `activity_events` (`7` handles), `last_archive_hash` (`~2.3 KB` stringified JSON). | Paired with `24` daily snapshots (`archives/2026/12/W50/08`..`W51/19`). Tracked under `SEC-MED-05` & `PERF-MED-01`. |

---

## 7. Zero-Override 4-Gate `ci-actions@v2` Governance & Active Forensic Findings

`.github/workflows/metarang-core.yml` enforces `WORLD-OF-METARANG/ci-actions@v2` across `governance`, `auto-ci`, `security-gate`, `ai-spec-gate`, `domain-pr-gates`, `issue-guard`, and `semantic-release`. Constitutional invariants require strict `LF` (`\n`) endings, 40-char Commit SHA action pinning, explicit secret passing, zero inline SAST or secret-scanner bypass annotations, and sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`).

| Finding ID | Severity | Exact Location | Verified Forensic Evidence (`AUDIT-v2026.12.19-R3`) |
| :--- | :---: | :--- | :--- |
| **`SEC-MED-01`** | **HIGH** | `scripts/build-seo-geo-index.mjs:44-97` | Stored XSS & HTML attribute injection in `microdataHtml` (unescaped `uid`, titles, `publishedAt`, `discussionUrl`, `specialistGithub`, summaries; no `https://` allowlist); `jsonLd` omits `<` -> `\u003c` escape against `</script>` breakout. |
| **`SEC-MED-02`** | **MEDIUM** | `scripts/build-seo-geo-index.mjs:8-16,107-138` | Unescaped XML & Markdown/prompt injection in `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`; `L125` ignores `c.enabled`; `countPureProseWords` omits HTML tag and invisible Unicode tag/bidi stripping. |
| **`SEC-MED-03`** | **HIGH** | `.github/workflows/metarang-core.yml:11-20,37,48-50` & `.github/CODEOWNERS:11` | `ai-spec-gate` sets `needs: [governance]` omitting `security-gate`; global `write` permissions; missing `paths-ignore: ['archives/**']` triggers `semantic-release` ~`144`x/day; `.github/CODEOWNERS:11` references missing `/CODEOWNERS`. |
| **`SEC-MED-04`** | **HIGH** | `scripts/build-seo-geo-index.mjs:140-147` & `package.json:6-11` | No-op `--check` only verifies `fs.existsSync`; `pretest: "npm run build"` mutates crawler files; `package.json:6` declares `MIT` vs `AGPL-3.0`; `LICENSE`, `SECURITY.md`, `metarang.dna.json`, and `.gitattributes` missing. |
| **`SEC-MED-05`** | **MEDIUM** | `archives/state.json:52-60` & `W51/19/specialist-rankings.json:18-22` | `last_archive_hash` stores `~2.3 KB` raw JSON instead of SHA-256 hex; `world-of-metarang-governance-app[bot]` ranks #3 (`80` pts); `sitemap-discussions.xml` mixes URL prefixes, omits `<lastmod>`, and indexes `0` discussions. |
| **`PERF-MED-01`** | **HIGH** | `archives/2026/**` & `archives/state.json` | 3-commit/30m Git bloat from transient `429`/`999` channel flaps (`~144`/day, `~52,560`/yr) racing webhooks (`409 Conflict`); unbounded `activity_events` hits GitHub's `1 MB` Contents API cap at `~2K–5K` contributors. |
| **`DEBT-MED-01`** | **MEDIUM** | `tests/media-seo-geo.test.mjs:1-43`, `llms-full.txt:1-40` | Only `1` test (no XSS/XML/CLI/`--check` tests); `llms-full.txt` adds only `2` lines over `llms.txt`; JSON-LD vs Microdata divergence (duplicate `articleBody`, missing `publisher`/`isPartOf`); unused config keys (`external_api_base`, `3/9` weights). |

---

## 8. `task-hub` Issue-First Workflow, XP Attribution & 5 Governance Vaults

Every modification requires an approved [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) `Task-UID`, a linked and assigned repository sub-issue created **before** pushing, DCO sign-off (`git commit -s`), a valid `Citizen-ID` (`HM-xxxxxxx`), bilingual `docs/tasks/<TASK-UID>/README.md`, and 7-language README parity. Merged PRs award verified **XP** (`pr_merged: +25`, `article_or_algorithm_published: +35`, scaled by `Q_exec` and SLA status) to the contributor's international open-source portfolio.

### 8.1 Prioritized Engineering Roadmap (`MR-MED-01` .. `MR-MED-05`)

| Task UID | Priority | Initiative | Acceptance Criteria |
| :--- | :---: | :--- | :--- |
| **`MR-MED-01`** | **P0** | Harden SEO/GEO Microdata, JSON-LD, XML & `llms.txt` | Escape HTML/attributes, `\u003c`-escape JSON-LD, allowlist `https://` & slugs, XML-escape sitemap, filter `c.enabled`, strip HTML/invisible Unicode, align JSON-LD/Microdata. |
| **`MR-MED-02`** | **P0** | Fix CI Sequential AI Gate & Constitutional Files | Set `ai-spec-gate.needs: [governance, security-gate]`, add `paths-ignore: ['archives/**']`, scope permissions, align `AGPL-3.0`, add `LICENSE`, `SECURITY.md`, `metarang.dna.json`, `.gitattributes`, fix `.github/CODEOWNERS:11`. |
| **`MR-MED-03`** | **P1** | Byte-Exact `--check` Gate & 40-Repo GEO Sync | Compare generated vs disk bytes + validate XML/JSON, remove mutating `pretest`, set `total_repositories: 40`, expand `llms-full.txt` & `sitemap-discussions.xml` (`<lastmod>` + discussions). |
| **`MR-MED-04`** | **P1** | Eliminate Git Bloat, Bot Pollution & `1 MB` Ceiling | Store SHA-256 hex in `last_archive_hash`, exclude `*[bot]` from XP rankings, debounce `429`/`999` flaps, commit atomically via Git Trees API or offload 30m telemetry to R2/KV. |
| **`MR-MED-05`** | **P2** | Unify Cross-Repo Contracts & Reach `>=95%` Test Coverage | Align `staged-publication-queue.js` & `github-bale-router` (`pure prose words` regex + 22-col mapping) on `metarang-media` schemas and add unit, XSS, CLI drift & schema tests. |

### 8.2 Five Governance Vault Links (`AUDIT-v2026.12.19-R3`)

| Vault | Governance Repository | Authoritative Artifact (`REPO-011`) |
| :-: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/metarang-media.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/metarang-media.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`metarang-media.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/metarang-media.GEMINI.md) · local [`GEMINI.md`](./GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`metarang-media-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/metarang-media-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/metarang-media.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/feat/mr-readme-00-intel-mesh/geo-dossiers/metarang-media.md) · [`llms.txt`](./llms.txt) · [`llms-full.txt`](./llms-full.txt) |

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance, Cross-Repo Topology & Master Sheet Graph

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Canonical Role & Layer:** `metarang-media` · `repos` / `automated-media-intelligence` (`ci_profile: media-automation`) — Bilingual GitHub Discussions GEO/SEO publisher, llms.txt & social media ledger | سامانه انتشار دوزبانه رسانه، سئو/GEO و دفترکل محتوای متارنگ
- **GOV-STAGE-11 Delivery Route:** Direct governance-gated `PR -> main` (`dokploy_stage_enabled: false`)
- **Governance Control Plane:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Living Constitution `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Upstream Providers:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Downstream Consumers (`LOCKSTEP` Peers):** None (independent leaf/control-plane node)
- **Cataloged Core Algorithms (`GOV-ALGO-10`):** [`ALG-AI-07`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/scripts/build-seo-geo-index.mjs#L36-L98) (buildBilingualSeoGeoRecord) · [Central Registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Live 10-Tab Master Google Sheet (Public Commenter Deep-Links):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
