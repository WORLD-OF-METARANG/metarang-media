# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/metarang-media`)

> **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `5e358511c219b2df9dbf875371a435de7d4ebe87`  
> **4D Taxonomy:** `REPO-011` · `ai-mcp-graph` · `AI-Governance-Specs` · `Tier-2-Core-Domain` · Readiness `86%`

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/metarang-media` (`REPO-011`)
- **Primary Stack:** Node.js 22 ESM (`scripts/build-seo-geo-index.mjs`), JSON Ledger Schemas, XML Sitemap, Markdown GEO (`.json(28), .md(3), .mjs(2), .yml(1)`)
- **Runtime Platform:** GitHub Discussions + Node.js 22 GEO/SEO Indexer + `task-hub` Cron Publisher + `github-bale-router`
- **Codebase Scale:** `42` files (`0` committed `.pyc`), `220` source/workflow LOC (`263` total LOC), `6` indexed AST/workflow symbols, `1` automated tests.
- **Atomic-Lock Peers:** `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine`

## 2. Active Forensic Guardrails & High-Priority Security Invariants (`AUDIT-v2026.12.19-R3`)
Before editing code, contracts, or workflows in this repository, every autonomous agent MUST respect these verified findings from `audit-engine/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md`:

- **`SEC-MED-01` (HIGH) — `scripts/build-seo-geo-index.mjs:44-97`:** Stored XSS & HTML attribute injection in `buildBilingualSeoGeoRecord`: `microdataHtml` interpolates `uid`, `titleEn`, `titleFa`, `publishedAt`, `discussionUrl`, `specialistGithub`, `summaryEn`, and `summaryFa` completely unescaped with no `https://` protocol allowlist (`javascript:`/`data:` accepted), and `jsonLd` omits `<` -> `\u003c` escaping against `</script>` breakout.
- **`SEC-MED-02` (MEDIUM) — `scripts/build-seo-geo-index.mjs:8-16,107-138`:** Unescaped XML & Markdown/prompt-injection in `llms.txt`, `llms-full.txt`, and `sitemap-discussions.xml` (category slugs and channel URLs interpolated raw without XML entity escaping or slug regex); `L125` ignores `c.enabled` publishing disabled channels; `countPureProseWords` does not strip inline HTML tags or invisible Unicode tag/bidi characters.
- **`SEC-MED-03` (HIGH) — `.github/workflows/metarang-core.yml:11-20,37,48-50 & .github/CODEOWNERS:11`:** `ai-spec-gate` declares `needs: [governance]` omitting `security-gate` (violating `ci-actions` sequential AI queueing guardrail); workflow grants global `contents/pull-requests/issues/security-events: write`; missing `paths-ignore: ['archives/**']` triggers `semantic-release` up to ~144 times/day on bot archive pushes; `.github/CODEOWNERS:11` references non-existent `/CODEOWNERS`.
- **`SEC-MED-04` (HIGH) — `scripts/build-seo-geo-index.mjs:140-147 & package.json:6-11`:** No-op `--check` mode (`npm run lint` / `typecheck`) only tests `fs.existsSync` without verifying content parity or XML validity, while `pretest: 'npm run build'` silently mutates crawler files before tests; `package.json:6` declares `MIT` contradicting `AGPL-3.0`, and `LICENSE`, `SECURITY.md`, `metarang.dna.json`, `GEMINI.md`, and `.gitattributes` are missing.

## 3. Mandatory Verification & Governance Workflow
- **No Direct Main Commits:** Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, DCO sign-off (`git commit -s`), valid `Citizen-ID`, and `Closes WORLD-OF-METARANG/metarang-media#<issue>`.
- **Mandatory Local Verification Commands:**
  ```bash
  npm run lint
npm test
  ```
- **Zero-Override Invariants:** Enforce strict `LF` line endings, 40-char Commit SHA pinning for all third-party GitHub Actions, sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`), SHA-256 digests (`hashlib.sha256`), zero committed `.pyc` or runtime artifacts, and zero inline SAST or secret-scanner bypass annotations.
- **7-Language Parity & Task Handoff:** Keep root `README.md` synchronized with `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa`/`ar`) and document deliverables in bilingual `docs/tasks/<TASK-UID>/README.md`.

## 4. Autonomous Gemini CLI & MCP Tooling
- Inspect `code-graph/snapshots/repos/metarang-media.symbols.json` and call `get_repo_evidence_pack("metarang-media")` on `audit-engine/mcp/polyrepo-stdio-server.mjs` or `dev_get_repo_topology_impact` on `ai-mcp-server` (`/mcp/dev`) before changing any contract, RPC signature, schema, or workflow boundary.

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance Graph & Agent Preflight (`v2.3.0`)
- **Preflight CLI:** `python3 ../task-hub/scripts/metarang_preflight.py --repos metarang-media --format markdown --live-leases`
- **Edge MCP Tool:** `metarang_get_live_governance_context({ "repos": ["metarang-media"] })`
- **Living Constitution:** [`governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json) (`v2.3.0` · `AE-MOD-01`, `AE-HC-02`, `GOV-STAGE-11`, `GOV-RCA-12`)
- **GOV-STAGE-11 Branch Rule:** Non-Dokploy repository (`dokploy_stage_enabled: false`): open DCO-signed PRs directly against `main` with `ci-actions@v2` gates.
- **Upstream Providers:** `ci-actions` · **Downstream `LOCKSTEP` Consumers:** None
- **Cataloged `ALG-*` Guards (`CG-ALGO-01`):** `ALG-AI-07` ([registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json))
- **Local Verification Commands:** `npm run typecheck` && `npm run lint` && `npm test`
- **Master Google Sheet (10 Live Commenter Tabs):** [Discussions_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [Repo_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [Issues_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [Dashboard_Summary](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [Repo_Readmes_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [Org_Audit_Snapshots](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [Contributors_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [Forensic_Bugs_Tracker](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [Historical_Tasks_Catalog](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [Core_Algorithms_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
