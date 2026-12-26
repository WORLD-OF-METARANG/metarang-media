# Task Handoff — `MR-RCA-METARANG-MEDIA-5` (`WORLD-OF-METARANG/metarang-media` · `REPO-011`)

- **Task-UID:** `MR-RCA-METARANG-MEDIA-5`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Issue Linkage:** `Refs WORLD-OF-METARANG/metarang-media#5`, `Refs WORLD-OF-METARANG/task-hub#171`

## 🇬🇧 English Technical Summary & Root-Cause Remediation

1. **`[CI-ALERT]` Workflow Hardening & Bot Archive Storm Suppression (`#5` / `task-hub#171`):**
   - Hardened `.github/workflows/metarang-core.yml` with workflow-root default-deny `permissions: {}` while preserving explicit job-level least-privilege `permissions:` aligned with `.github/templates/metarang-core.yml` (`ci-actions@v2` `v2.5.0`), including `issues: types: [opened, reopened]` and `issue-guard`.
   - Scoped `paths-ignore: ['archives/**']` exclusively under `on.push` (`branches: [main]`) so 30-minute automated media archive commits stop triggering ~144 redundant `push` workflow runs per day, while keeping `on.pull_request` completely unfiltered so all required PR status gates always execute.
   - Wired `GEMINI_API_KEY_POOL: ${{ secrets.GEMINI_API_KEY_POOL }}` alongside `GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}` on `ai-spec-gate` (`needs: [governance, security-gate]`).
2. **Constitutional Metadata & Pure Node.js Hygiene (`M0.5` Baseline):**
   - Added `metarang.dna.json` (`dna_schema_version: "2.1.0"`), `AGENTS.md` (`v2.9.0` Autonomous Preflight Bootloader), LF-enforcing `.gitattributes`, and hardened `.gitignore` without introducing `requirements.txt` or `.py` files (preserving pure Node.js stack detection and touching zero `archives/**` files).
3. **Deterministic Native Node.js Regression Test (`AUD-04` + `AE-MOD-01`):**
   - Added `tests/metarang-core-workflow.test.mjs` (`node:test`) verifying root `permissions: {}`, `on.push` `paths-ignore: ['archives/**']`, unfiltered `on.pull_request`, `ai-spec-gate` key-pool & `needs` invariants, `metarang.dna.json` (`2.1.0`), `AGENTS.md`, `GEMINI.md`, and `0` CRLF bytes.

### Local Verification Commands
```bash
node --test tests/metarang-core-workflow.test.mjs
npm run lint
npm run typecheck
npm test
```

---

<div dir="rtl" lang="fa-IR">

## 🇮🇷 خلاصه فنی و رفع ریشه‌ای خطا (فارسی)

۱. **پایدارسازی ورک‌فلو `metarang-core.yml` و مهار طوفان اجراهای آرشیو ربات (`#5` و `task-hub#171`):**
   - سیاست پیش‌فرض `permissions: {}` در ریشه `.github/workflows/metarang-core.yml` به همراه مجوزهای حداقل‌سطح در تمام Jobها، فیلتر `paths-ignore: ['archives/**']` صرفاً در بخش `on.push` (بدون اعمال روی `on.pull_request` جهت تضمین اجرای ۱۰۰٪ گیت‌های الزامی PR) و اتصال `GEMINI_API_KEY_POOL` در کنار `GEMINI_API_KEY` روی `ai-spec-gate` اعمال شد.
۲. **فراداده قانون اساسی و تست رگرسیون بومی Node.js (`AUD-04` / `M0.5`):**
   - فایل‌های `metarang.dna.json` (`v2.1.0`)، راهنمای `AGENTS.md` (`v2.9.0`)، فایل `.gitattributes` (اجبار `LF`)، سخت‌سازی `.gitignore` و تست رگرسیون بدون وابستگی `tests/metarang-core-workflow.test.mjs` بدون هیچ تغییری در `archives/**` یا افزودن فایل‌های پایتون پیاده‌سازی و راستی‌آزمایی شدند.

</div>
