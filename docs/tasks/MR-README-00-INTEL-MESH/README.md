# MR-README-00-INTEL-MESH — GEO & AI Search Knowledge Vault (`40/40 COMPLETE` Repositories · Stages 0–6)

## English Architecture & Handoff Summary

- **Task-UID:** `MR-README-00-INTEL-MESH`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Parent Hub Issue:** `WORLD-OF-METARANG/task-hub#100`
- **Linked Sub-Issue:** `WORLD-OF-METARANG/metarang-media#108`
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Schema Version:** `2.3.0`

### Verified Deliverables in PR #109 (`feat/mr-readme-00-intel-mesh`)
1. **Organization-Wide AI Crawler Index (`llms.txt`):** Preserved and synchronized 40-repository `llms.txt` index grounded in `audit-engine/catalog/index-40-repos.json`.
2. **Staged GEO & Schema.org Knowledge Dossiers (`40/40 COMPLETE` repositories under `geo-dossiers/<slug>.md`):**
   - `stage0-pilot` (1): `shared-sdk.md`
   - `stage1-devops` (5): `audit-engine.md`, `ci-actions.md`, `github-bale-router.md`, `security-http3-api.md`, `.github.md`
   - `stage2-arch` (5): `task-hub.md`, `repo-topology.md`, `core-algorithms.md`, `shared-contracts.md`, `executive-specs.md`
   - `stage3-ai-mcp` (4): `code-graph.md`, `metarang-media.md`, `ai-mcp-server.md`, `ai-npc-engine.md`
   - `stage4-ui-i18n` (2): `i18n-engine.md`, `ui-ux.md`
   - `stage5a-portals` (3): `web-nextjs.md`, `app-reactjs.md`, `sso-web.md`
   - `stage5b-portals` (3): `admin-panel.md`, `shop-3d-web.md`, `faqhub-web.md`
   - `stage6-backend` (4): `sso-core.md`, `core-microservices.md`, `shop-3d-api.md`, `faqhub-api.md`

### Local Verification Commands
```bash
test -s llms.txt
find geo-dossiers -name '*.md' | wc -l
npm test
```

---

<div dir="rtl" lang="fa-IR">

## خلاصه معماری و تحویل تسک (فارسی)

- **شناسه تسک (`Task-UID`):** `MR-README-00-INTEL-MESH`
- **شناسه شهروندی (`Citizen-ID`):** `HM-2000001` (`@hosseinqadiri`)
- **ایشوی والد:** `WORLD-OF-METARANG/task-hub#100`
- **زیر‌ایشوی مخزن:** `WORLD-OF-METARANG/metarang-media#108`

### اقلام تحویلی راستی‌آزمایی‌شده در PR #109
1. شاخص رسمی خزنده‌های هوش مصنوعی برای ۴۰ مخزن در `llms.txt` حفظ و تایید شده است.
2. بایگانی مرحله‌ای **۴۰ پرونده دانش GEO و میکرودیتای Schema.org (`40/40 COMPLETE`)** در `geo-dossiers/*.md` شامل مراحل صفر تا ۶ (`stage6-backend`: `sso-core`، `core-microservices`، `shop-3d-api` و `faqhub-api`).

</div>

### Stage `stage7a-spatial` Append (`40/40 COMPLETE`)
- Preserved `llms.txt` and added `geo-dossiers/{world-3d-client,world-3d-server,assets-3d-models}.md` with `Schema.org/SoftwareSourceCode` microdata.

### Stage `stage7b-gis` Append (`40/40 COMPLETE`)
- Preserved `llms.txt` and added `geo-dossiers/{map-web,map-api,geo-maps}.md` with `Schema.org/SoftwareSourceCode` microdata.

### Stage `stage8a-web3` Append (`40/40 COMPLETE`)
- Preserved `llms.txt` and added `geo-dossiers/{token-psc,token-psd,defi-uniswap-liquidity,blockchain-abi}.md` with `Schema.org/SoftwareSourceCode` microdata.

### Stage `stage8b-web3` Final Append (`40/40 COMPLETE`)
- Preserved `llms.txt` intact and added `geo-dossiers/{contracts-citizen-levels,contracts-sovereign-assets,dao-governance}.md` with `Schema.org/SoftwareSourceCode` microdata — completing **40/40** GEO dossiers.
