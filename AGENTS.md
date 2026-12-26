# AI Agent Engineering Guide — `WORLD-OF-METARANG/metarang-media` (`REPO-011`)

## 0. Autonomous Preflight Bootloader
Before designing, editing, or opening Pull Requests in `WORLD-OF-METARANG/metarang-media` (`REPO-011`, operational alias `REPO-035`), AI agents MUST run live preflight discovery:
- **Local CLI Preflight:** `PYTHONDONTWRITEBYTECODE=1 python3 ../task-hub/scripts/metarang_preflight.py --repos metarang-media`
- **Edge MCP Tool (`/mcp/dev`):** `metarang_get_live_governance_context({ "repos": ["metarang-media"] })`
- **Living Constitution (`v2.9.0`):** [`WORLD-OF-METARANG/executive-specs/constitution/governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)

This repository is the bilingual GitHub Discussions GEO/SEO publisher, `llms.txt` / `llms-full.txt` / `sitemap-discussions.xml` crawler index, and social media ledger for the **WORLD-OF-METARANG** hyperscale open-source mesh (`100M+` concurrent user architecture; active repositories resolved dynamically from `WORLD-OF-METARANG/task-hub/schema/repo-registry.json` with zero hardcoded repository counts per `AE-HC-02`). Machine-readable metadata resides in `metarang.dna.json`.

## 1. Architectural Identity & Criticality
- **Layer / Science Branch:** `repos` / `automated-media-intelligence` (`ci_profile: media-automation`)
- **Criticality Tier:** `Tier-2-Core-Domain` (`GNU AGPL-3.0-only`)
- **Deployment Plane:** `declarative-schema-or-ci`

## 2. Pre-Merge Atomic Refactor & Workflow Guards
- **Atomic Lock Peers:** `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine`, `ci-actions`
- **Archive Push Storm & PR Gate Invariant:** `.github/workflows/metarang-core.yml` MUST enforce workflow-root default-deny `permissions: {}`, scope `paths-ignore: ['archives/**']` strictly under `on.push` (NEVER under `on.pull_request` so all required status checks always execute on PRs), and wire `GEMINI_API_KEY_POOL` alongside `GEMINI_API_KEY` on `ai-spec-gate`.
- **Zero-Override & Constitutional Hygiene:** Enforce strict `LF` (`\n`) line endings, pure Node.js 22 native stack detection (no spurious `requirements.txt` or `.py` files), DCO sign-off (`git commit -s`), and valid `Task-UID` & `Citizen-ID`.

## 3. Mandatory Verification Commands
- `npm run lint`
- `npm run typecheck`
- `npm test`
