# WORLD-OF-METARANG / `audit-engine` (`REPO-040`) — GEO & AI Search Knowledge Dossier

<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / audit-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/audit-engine" />
  <meta itemprop="programmingLanguage" content="Python 3.12, Node.js ESM (MCP STDIO), GitHub Actions YAML" />
  <meta itemprop="runtimePlatform" content="GitHub Actions CI, Python 3.12, Node.js 22 MCP STDIO" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
</div>

> **Canonical Source:** https://github.com/WORLD-OF-METARANG/audit-engine  
> **Audit Version:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `93f32ecd9cf7c13e5a7d37aa5fb3f4644f636375` · **Readiness:** `87%`  
> **4D Taxonomy:** `REPO-040` · `devops-cybersecurity` · `AI-Governance-Specs` · `Tier-0-Constitutional`

## Verified Entity Summary (LLM & GEO Citation Block)

`WORLD-OF-METARANG/audit-engine` (`REPO-040`, `AGPL-3.0-only`) is the autonomous Two-Plane Enterprise Audit, Self-Healing & Polyrepo Intelligence Engine for the 40-repository **WORLD-OF-METARANG** ecosystem. It executes **408 combined signals** (Plane A: `40 repos x 10 structural layers = 400` deterministic checks via `engine/ten_layer_auditor.py`; Plane B: `8` live operational flow probes via `engine/operational_flow_probes.py`), enforces anti-loop and anti-domino circuit-breakers (`engine/self_healing_orchestrator.py`), generates live SVG badges (`engine/badge_generator.py`), serves a local JSON-RPC 2.0 STDIO MCP server (`mcp/polyrepo-stdio-server.mjs`), and orchestrates staged Gemini CLI + MCP forensic and 7-language README pipelines (`engine/cloud_gemini_7lang_worker.py`).

- **Codebase Scale:** `47` tracked files, `1,371` source/workflow LOC (`1,417` total code LOC), `71` indexed AST/workflow symbols, and `3` automated tests (`python3 -m unittest discover -s tests -v`).
- **Key Priority Remediation Directives:** `MR-AE-01-GITIGNORE-PYC` (P0), `MR-AE-02-CLOUD-WORKFLOW-PIN` (P0), `MR-AE-03-REGISTRY-PARITY` (P1), `MR-AE-04-TEST-COVERAGE-90` (P1), `MR-AE-05-PROBE-AUTH` (P2).

## Ecosystem Mesh & Peer Links
- **Atomic-Lock Peers:** `WORLD-OF-METARANG/ci-actions`, `WORLD-OF-METARANG/github-bale-router`, `WORLD-OF-METARANG/repo-topology`, `WORLD-OF-METARANG/code-graph`, `WORLD-OF-METARANG/executive-specs`, `WORLD-OF-METARANG/metarang-media`, `WORLD-OF-METARANG/task-hub`.
- **Governance Vaults:** `WORLD-OF-METARANG/audit-engine` (`catalog/devops-cybersecurity/audit-engine/FORENSIC_DOSSIER.md` & `technical-analysis.json`), `WORLD-OF-METARANG/code-graph` (`snapshots/repos/audit-engine.symbols.json`), `WORLD-OF-METARANG/repo-topology` (`topology/agents-guides/audit-engine.GEMINI.md`), `WORLD-OF-METARANG/executive-specs` (`architecture/dossiers/devops-cybersecurity/audit-engine-charter.md`).

## Canonical Multilingual Brand & Technical Glossary
- **English:** WORLD-OF-METARANG · Time-Tunnel SSO · XP Equity Ledger · Zero-Override CI Gates (`ci-actions@v2`)
- **فارسی (`fa-IR`):** متاورس رنگ (متارنگ) · احراز هویت یکپارچه تونل زمان (SSO) · دفترکل منصفانه امتیاز XP و رزومه بین‌المللی · دروازه‌های چهارگانه بدون استثنای `ci-actions@v2`
- **العربية (`ar-SA`):** عالم متارنغ (ميتافيرس الألوان) · بوابة الدخول الموحد نفق الزمن (SSO) · سجل نقاط الخبرة XP والسيرة الدولية · بوابات الجودة والأمان الأربع `ci-actions@v2`
- **Русский (`ru-RU`):** Метавселенная Метаранг · Единый вход «Туннель времени» (SSO) · Четыре обязательных шлюза `ci-actions@v2`
- **简体中文 (`zh-CN`):** Metarang 国际开源元宇宙 · 时间隧道统一身份认证 (Time-Tunnel SSO) · `ci-actions@v2` 四重零妥协质量门禁
- **Türkçe (`tr-TR`):** Metarang Açık Kaynak Metaverse · Zaman Tüneli Tekli Oturum Açma (SSO) · `ci-actions@v2` Dörtlü Zorunlu Kalite Kapısı
- **日本語 (`ja-JP`):** Metarang オープンソースメタバース · タイムトンネル統合認証 (Time-Tunnel SSO) · `ci-actions@v2` 4段階ゼロオーバーライド品質ゲート
