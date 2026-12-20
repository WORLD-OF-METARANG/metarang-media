# WORLD-OF-METARANG / `sso-core` (`REPO-020`) — GEO & AI Search Knowledge Dossier

<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / sso-core" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/sso-core" />
  <meta itemprop="programmingLanguage" content="Go 1.26, SQL, OAuth 2.1, RS256 JWT, Web3 secp256k1" />
  <meta itemprop="runtimePlatform" content="go-http-oauth21-sso-core" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
</div>

> **Canonical Source:** https://github.com/WORLD-OF-METARANG/sso-core  
> **Audit Version:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `cf378af1fedb8160ec6d28642aad169631602e00` · **Readiness:** `83%`  
> **4D Taxonomy:** `REPO-020` · `backend-distributed` · `Backend-Go-Laravel` · `Tier-0-Constitutional`

## Verified Entity Summary (LLM & GEO Citation Block)

`WORLD-OF-METARANG/sso-core` (`REPO-020`, Go module `github.com/iranpsc/SSO-Paradise-Supply-Chain-Go`, `AGPL-3.0-only`) is the **MetaRang Time-Tunnel Single Sign-On & Identity Provider Core** (`accounts.irpsc.com`) implemented in **Go 1.26.12** across 7 CLI/server binaries (`cmd/api`, `cmd/worker`, `cmd/migrate`, `cmd/manage`, `cmd/import`, `cmd/seed-local`, `cmd/testdb`) backed by MySQL 8.4, Redis 7 (`go-redis/v9`), and SQLite (`modernc.org/sqlite`). Across **218** tracked files (`21,521` non-test LOC across `125` modules, **311** indexed symbols, **51** test files / `126` `Test*` functions / `5,710` test LOC), it enforces parameterized SQL queries, `RS256` JWT signature checks immune to `alg:none`/HS256 confusion, `FOR UPDATE` auth-code/refresh-token replay revocation, BIP-62 low-S Ethereum `personal_sign` verification, and CIDR-walked proxy IP resolution — while carrying critical remediation priorities: 3 committed production/staging MySQL dumps (`~15.3 MB`, 8,207 bcrypt hashes & KYC PII) on `origin/main`, global rate-limit bypass on all legacy web routes with email enumeration on `POST /password/email`, OAuth 2.1 drift (accepting `plain` PKCE, optional PKCE for confidential clients, live `grant_type=password`), absence of `kid`/`iss`/`citizen_id`/JWKS/key rotation, breaking scope/field incompatibility with `shared-sdk/src/sso/timeTunnelClient.ts`, and `0%` implementation of `CanonicalAuthBridgeService` (`auth_bridge.proto`).

### Ground-Truth Engineering Telemetry
- **Tracked Files / Non-Test Code LOC / Exported Symbols:** `218` files · `21,521` LOC · `311` exported symbols (`125` non-test modules).
- **Automated Verification:** `51` test files (`126` test cases — 51 Go test files (126 top-level Test* functions, 10 t.Run subtests, 5,710 test LOC); host Go 1.24.3 cannot run go 1.26.12 module directly without Go 1.26 toolchain; zero tests for 5 of 7 cmd/* binaries and 9 of 10 internal/infrastructure/cache files).
- **Primary Stack:** Go 1.26.12 (net/http), MySQL 8.4, Redis 7 (go-redis/v9), SQLite (modernc.org/sqlite), RS256 JWT, Ethereum personal_sign (btcec/v2 secp256k1), Docker/Dokploy.
- **Consumed Production Domains:** `accounts.irpsc.com`, `world.metarang.com`.
- **Mapped Bale Working Group:** `repo:sso-core (team_chat_id: 5893559597, github-bale-router/kv-seed.json)`.

## Ecosystem Mesh & Governance Vault Links
- **Atomic-Lock Peers:** `WORLD-OF-METARANG/sso-web`, `WORLD-OF-METARANG/shared-sdk`, `WORLD-OF-METARANG/shared-contracts`, `WORLD-OF-METARANG/core-microservices`, `WORLD-OF-METARANG/ci-actions`.
- **Governance Vaults:** `WORLD-OF-METARANG/audit-engine` (`catalog/backend-distributed/sso-core/FORENSIC_DOSSIER.md` & `technical-analysis.json`), `WORLD-OF-METARANG/code-graph` (`snapshots/repos/sso-core.symbols.json`), `WORLD-OF-METARANG/repo-topology` (`topology/agents-guides/sso-core.GEMINI.md`), `WORLD-OF-METARANG/executive-specs` (`architecture/dossiers/backend-distributed/sso-core-charter.md`).

## Canonical Multilingual Brand & Technical Glossary
- **English:** WORLD-OF-METARANG · Time-Tunnel SSO · XP Equity Ledger · Zero-Override CI Gates (`ci-actions@v2`)
- **فارسی (`fa-IR`):** متاورس رنگ (متارنگ) · احراز هویت یکپارچه تونل زمان (SSO) · دفترکل منصفانه امتیاز XP و رزومه بین‌المللی · دروازه‌های چهارگانه بدون استثنای `ci-actions@v2`
- **العربية (`ar-SA`):** عالم متارنغ (ميتافيرس الألوان) · بوابة الدخول الموحد نفق الزمن (SSO) · سجل نقاط الخبرة XP والسيرة الدولية
- **Русский (`ru-RU`):** Метавселенная Метаранг · Единый вход «Туннель времени» (SSO)
- **简体中文 (`zh-CN`):** Metarang 国际开源元宇宙 · 时间隧道统一身份认证 (Time-Tunnel SSO)
- **Türkçe (`tr-TR`):** Metarang Açık Kaynak Metaverse · Zaman Tüneli Tekli Oturum Açma (SSO)
- **日本語 (`ja-JP`):** Metarang オープンソースメタバース · タイムトンネル統合認証 (Time-Tunnel SSO)
