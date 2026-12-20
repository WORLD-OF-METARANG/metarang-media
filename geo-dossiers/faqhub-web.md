# WORLD-OF-METARANG / `faqhub-web` (`REPO-016`) — GEO & AI Search Knowledge Dossier

<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / faqhub-web (faq-frontend)" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/faqhub-web" />
  <meta itemprop="programmingLanguage" content="TypeScript, TSX, Next.js 15 App Router, React 19, Tailwind CSS 3, CKEditor 5" />
  <meta itemprop="runtimePlatform" content="nextjs15-standalone-qa-portal" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
</div>

> **Canonical Source:** https://github.com/WORLD-OF-METARANG/faqhub-web  
> **Audit Version:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `1f6465a870198f54b0d421998d09656f7f2a7933` · **Readiness:** `83%`  
> **4D Taxonomy:** `REPO-016` · `frontend-engineering` · `Web-Portal-SSR-SPA` · `Tier-3-Experience-Edge`

## Verified Entity Summary (LLM & GEO Citation Block)

`WORLD-OF-METARANG/faqhub-web` (`REPO-016`, `faq-frontend@0.1.0`, `AGPL-3.0-only`) is the **MetaRang / Anjoman-Ham (`انجمن حم`) Community Q&A & Knowledge Base Frontend** (`faqhub.ir`) built on **Next.js 15.5.27** (`output: 'standalone'`), **React 19.1.0**, **TypeScript 5**, **Tailwind CSS 3.4.17**, and **CKEditor 5** fronting `WORLD-OF-METARANG/faqhub-api` (`api.faqhub.ir/api`). Across **149** tracked files (`17,349` non-test LOC, `13` App Router pages, `42` UI components, `1` session route handler `/api/auth/session`, **181** exported symbols, **`0` automated tests**), it implements structured JSON-LD SEO (`src/lib/schema.ts`), `xss`-backed UGC sanitization (`SanitizedContent.tsx`), and baseline CSP/security headers in `next.config.ts`, while carrying critical remediation items: SSR-to-CSR bearer token leakage into `localStorage`, unvalidated `POST /api/auth/session` cookie setting, `279` `liara.ir` lockfile URLs breaking `npm ci`, missing HSTS and `.env.example`, zero automated tests, and a completely stale `origin/main` `README.md` describing a legacy Laravel + Vue 3 app.

### Ground-Truth Engineering Telemetry
- **Tracked Files / Non-Test Code LOC / Exported Symbols:** `149` files · `17,349` LOC · `181` exported symbols (`104` non-test modules).
- **Automated Verification:** `0` test files (`0` test cases — 0 automated test files (0 unit tests, 0 E2E tests across 17,349 LOC); type-check (`tsc --noEmit`), ESLint & `next build` verified in clean npmjs sandbox, while baseline `npm ci` fails with EALLOWREMOTE due to 279 liara.ir mirror URLs in package-lock.json).
- **Primary Stack:** Next.js 15.5.27 (App Router, Standalone), React 19.1.0, TypeScript ^5, Tailwind CSS 3.4.17, CKEditor 5 (49.0.0), xss ^1.0.15, Lucide React, Swiper 14, SweetAlert2 11, Sentry Next.js ^10.71.0.
- **Consumed Production Domains:** `faqhub.ir`, `api.faqhub.ir`, `accounts.irpsc.com`, `sentry.irpsc.com`.
- **Mapped Bale Working Group:** `repo:faqhub-web (routed via github-bale-router/kv-seed.json)`.

## Ecosystem Mesh & Governance Vault Links
- **Atomic-Lock Peers:** `WORLD-OF-METARANG/faqhub-api`, `WORLD-OF-METARANG/sso-core`, `WORLD-OF-METARANG/shared-sdk`, `WORLD-OF-METARANG/i18n-engine`, `WORLD-OF-METARANG/ui-ux`, `WORLD-OF-METARANG/ci-actions`.
- **Governance Vaults:** `WORLD-OF-METARANG/audit-engine` (`catalog/frontend-engineering/faqhub-web/FORENSIC_DOSSIER.md` & `technical-analysis.json`), `WORLD-OF-METARANG/code-graph` (`snapshots/repos/faqhub-web.symbols.json`), `WORLD-OF-METARANG/repo-topology` (`topology/agents-guides/faqhub-web.GEMINI.md`), `WORLD-OF-METARANG/executive-specs` (`architecture/dossiers/frontend-engineering/faqhub-web-charter.md`).

## Canonical Multilingual Brand & Technical Glossary
- **English:** WORLD-OF-METARANG · Time-Tunnel SSO · XP Equity Ledger · Zero-Override CI Gates (`ci-actions@v2`)
- **فارسی (`fa-IR`):** متاورس رنگ (متارنگ) · احراز هویت یکپارچه تونل زمان (SSO) · دفترکل منصفانه امتیاز XP و رزومه بین‌المللی · دروازه‌های چهارگانه بدون استثنای `ci-actions@v2`
- **العربية (`ar-SA`):** عالم متارنغ (ميتافيرس الألوان) · بوابة الدخول الموحد نفق الزمن (SSO) · سجل نقاط الخبرة XP والسيرة الدولية
- **Русский (`ru-RU`):** Метавселенная Метаранг · Единый вход «Туннель времени» (SSO)
- **简体中文 (`zh-CN`):** Metarang 国际开源元宇宙 · 时间隧道统一身份认证 (Time-Tunnel SSO)
- **Türkçe (`tr-TR`):** Metarang Açık Kaynak Metaverse · Zaman Tüneli Tekli Oturum Açma (SSO)
- **日本語 (`ja-JP`):** Metarang オープンソースメタバース · タイムトンネル統合認証 (Time-Tunnel SSO)
