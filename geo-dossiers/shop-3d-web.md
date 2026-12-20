# WORLD-OF-METARANG / `shop-3d-web` (`REPO-015`) — GEO & AI Search Knowledge Dossier

<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shop-3d-web (3drgb-frontend)" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shop-3d-web" />
  <meta itemprop="programmingLanguage" content="TypeScript, TSX, Next.js 16 App Router, Three.js, Tailwind CSS 4, Playwright" />
  <meta itemprop="runtimePlatform" content="nextjs16-standalone-threejs-storefront" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
</div>

> **Canonical Source:** https://github.com/WORLD-OF-METARANG/shop-3d-web  
> **Audit Version:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `f30023c647be6fef5e41de82a727929baaafe7f8` · **Readiness:** `85%`  
> **4D Taxonomy:** `REPO-015` · `frontend-engineering` · `Web-Portal-SSR-SPA` · `Tier-2-Core-Domain`

## Verified Entity Summary (LLM & GEO Citation Block)

`WORLD-OF-METARANG/shop-3d-web` (`REPO-015`, `3drgb-frontend@0.1.0`, `AGPL-3.0-only`) is the **3D RGB (`سه‌بعدی متا`) 3D Digital Asset Marketplace Storefront & Admin UI** built on **Next.js 16.3.8** (`output: 'standalone'`), **React 19.2.4**, **TypeScript 5**, **Tailwind CSS 4**, and **Three.js 0.185.1** fronting `WORLD-OF-METARANG/shop-3d-api` (`/api/v1` OpenAPI 3.1.0). Spanning **238** tracked files (`15,133` non-test LOC, `342` Playwright E2E LOC across `12` spec files / `23` cases, **357** exported symbols, `38` App Router pages including `16` `/admin/*` pages, plus `/api/health` and `/api/sentry-test`), it renders interactive GLB avatars via `AvatarViewer.tsx` (`WebGLRenderer` + `GLTFLoader` + `OrbitControls`), uses Laravel Sanctum cookie/XSRF authentication (`lib/api-client.ts`), and shows high-priority hardening opportunities in HTTP security headers/CSP, regex HTML sanitization, client-only `/admin/*` gating (`proxy.ts` no-op), WebGL GPU disposal, and `package-lock.json` registry reproducibility.

### Ground-Truth Engineering Telemetry
- **Tracked Files / Non-Test Code LOC / Exported Symbols:** `238` files · `15,133` LOC · `357` exported symbols (`152` non-test modules).
- **Automated Verification:** `12` test files (`23` test cases — 12 Playwright E2E files in e2e/ (23 test cases, 342 LOC; 0 unit tests); tsc --noEmit, ESLint & next build pass in clean npmjs sandbox, while baseline `npm ci` fails with EALLOWREMOTE due to 202 liara.ir mirror URLs in package-lock.json).
- **Primary Stack:** Next.js 16.3.8 (App Router, Standalone), React 19.2.4, TypeScript ^5, Tailwind CSS 4, Three.js ^0.185.1 (GLTFLoader + OrbitControls), Swiper 14, SweetAlert2 11, Sentry Next.js ^10.72.0, Playwright ^1.62.0.
- **Consumed Production Domains:** `3dmeta.irpsc.com`, `api.3dmeta.irpsc.com`, `accounts.irpsc.com`.
- **Mapped Bale Working Group:** `repo:shop-3d-web (routed via github-bale-router/kv-seed.json)`.

## Ecosystem Mesh & Governance Vault Links
- **Atomic-Lock Peers:** `WORLD-OF-METARANG/shop-3d-api`, `WORLD-OF-METARANG/sso-core`, `WORLD-OF-METARANG/assets-3d-models`, `WORLD-OF-METARANG/shared-sdk`, `WORLD-OF-METARANG/i18n-engine`, `WORLD-OF-METARANG/ui-ux`, `WORLD-OF-METARANG/ci-actions`.
- **Governance Vaults:** `WORLD-OF-METARANG/audit-engine` (`catalog/frontend-engineering/shop-3d-web/FORENSIC_DOSSIER.md` & `technical-analysis.json`), `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shop-3d-web.symbols.json`), `WORLD-OF-METARANG/repo-topology` (`topology/agents-guides/shop-3d-web.GEMINI.md`), `WORLD-OF-METARANG/executive-specs` (`architecture/dossiers/frontend-engineering/shop-3d-web-charter.md`).

## Canonical Multilingual Brand & Technical Glossary
- **English:** WORLD-OF-METARANG · Time-Tunnel SSO · XP Equity Ledger · Zero-Override CI Gates (`ci-actions@v2`)
- **فارسی (`fa-IR`):** متاورس رنگ (متارنگ) · احراز هویت یکپارچه تونل زمان (SSO) · دفترکل منصفانه امتیاز XP و رزومه بین‌المللی · دروازه‌های چهارگانه بدون استثنای `ci-actions@v2`
- **العربية (`ar-SA`):** عالم متارنغ (ميتافيرس الألوان) · بوابة الدخول الموحد نفق الزمن (SSO) · سجل نقاط الخبرة XP والسيرة الدولية
- **Русский (`ru-RU`):** Метавселенная Метаранг · Единый вход «Туннель времени» (SSO)
- **简体中文 (`zh-CN`):** Metarang 国际开源元宇宙 · 时间隧道统一身份认证 (Time-Tunnel SSO)
- **Türkçe (`tr-TR`):** Metarang Açık Kaynak Metaverse · Zaman Tüneli Tekli Oturum Açma (SSO)
- **日本語 (`ja-JP`):** Metarang オープンソースメタバース · タイムトンネル統合認証 (Time-Tunnel SSO)
