import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const VERIFIED_FILES = [
  ".github/workflows/metarang-core.yml",
  ".gitattributes",
  ".gitignore",
  "metarang.dna.json",
  "AGENTS.md",
  "GEMINI.md",
  "package.json",
  "docs/tasks/MR-RCA-METARANG-MEDIA-5/README.md",
  "tests/metarang-core-workflow.test.mjs",
];

function extractTopLevelSection(yamlText, sectionName) {
  const lines = yamlText.split("\n");
  const startIdx = lines.findIndex((ln) => new RegExp(`^${sectionName}:\\s*(?:#.*)?$`).test(ln));
  assert.notEqual(startIdx, -1, `Missing top-level '${sectionName}:' block`);
  const body = [];
  for (let i = startIdx + 1; i < lines.length; i += 1) {
    const ln = lines[i];
    if (/^[A-Za-z0-9_-]+:\s*/.test(ln)) break;
    body.push(ln);
  }
  return body;
}

function extractIndentedChildBlock(sectionLines, childKey, indent = 2) {
  const prefix = " ".repeat(indent);
  const startRe = new RegExp(`^${prefix}${childKey}:\\s*(?:#.*)?$`);
  const siblingRe = new RegExp(`^${prefix}[A-Za-z0-9_-]+:\\s*`);
  const startIdx = sectionLines.findIndex((ln) => startRe.test(ln));
  assert.notEqual(startIdx, -1, `Missing '${childKey}:' block at indent ${indent}`);
  const block = [];
  for (let i = startIdx + 1; i < sectionLines.length; i += 1) {
    const ln = sectionLines[i];
    if (siblingRe.test(ln)) break;
    block.push(ln);
  }
  return block.join("\n");
}

test("metarang-core.yml enforces root permissions: {}, push-only archives/** paths-ignore, and AI key pool", () => {
  const wfPath = path.join(ROOT, ".github/workflows/metarang-core.yml");
  const wf = fs.readFileSync(wfPath, "utf8");

  const beforeJobs = wf.split(/^jobs:\s*$/m)[0];
  assert.match(beforeJobs, /^permissions:\s*\{\}\s*$/m, "Workflow root must enforce default-deny permissions: {}");

  const onLines = extractTopLevelSection(wf, "on");
  const prBlock = extractIndentedChildBlock(onLines, "pull_request", 2);
  const pushBlock = extractIndentedChildBlock(onLines, "push", 2);
  const issuesBlock = extractIndentedChildBlock(onLines, "issues", 2);

  assert.doesNotMatch(prBlock, /paths-ignore\s*:/, "on.pull_request must NEVER define paths-ignore");
  assert.doesNotMatch(prBlock, /^\s*paths\s*:/m, "on.pull_request must NEVER filter paths");
  assert.match(pushBlock, /branches:\s*\[\s*main\s*\]/, "on.push must target main");
  assert.match(pushBlock, /paths-ignore\s*:/, "on.push must define paths-ignore");
  assert.match(pushBlock, /['"]?archives\/\*\*['"]?/, "on.push paths-ignore must include 'archives/**'");
  assert.match(issuesBlock, /types:\s*\[\s*opened\s*,\s*reopened\s*\]/, "on.issues must handle opened and reopened");

  const jobsLines = extractTopLevelSection(wf, "jobs");
  const aiSpecBlock = extractIndentedChildBlock(jobsLines, "ai-spec-gate", 2);
  assert.match(aiSpecBlock, /needs:\s*\[[^\]]*\bgovernance\b[^\]]*\]/, "ai-spec-gate must depend on governance");
  assert.match(aiSpecBlock, /needs:\s*\[[^\]]*\bsecurity-gate\b[^\]]*\]/, "ai-spec-gate must depend on security-gate");
  assert.match(
    aiSpecBlock,
    /GEMINI_API_KEY:\s*\$\{\{\s*secrets\.GEMINI_API_KEY\s*\}\}/,
    "ai-spec-gate must pass GEMINI_API_KEY"
  );
  assert.match(
    aiSpecBlock,
    /GEMINI_API_KEY_POOL:\s*\$\{\{\s*secrets\.GEMINI_API_KEY_POOL\s*\}\}/,
    "ai-spec-gate must pass GEMINI_API_KEY_POOL"
  );

  const issueGuardBlock = extractIndentedChildBlock(jobsLines, "issue-guard", 2);
  assert.match(issueGuardBlock, /reusable-issue-guard\.yml@v2/, "issue-guard must call reusable-issue-guard.yml@v2");
});

test("metarang.dna.json v2.1.0, AGENTS.md, GEMINI.md, and touched files parse cleanly with 0 CRLF bytes", () => {
  for (const rel of VERIFIED_FILES) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `Expected file to exist: ${rel}`);
    const raw = fs.readFileSync(abs);
    assert.equal(raw.includes(0x0d), false, `File must contain 0 CRLF (\\r) bytes: ${rel}`);
  }

  const dna = JSON.parse(fs.readFileSync(path.join(ROOT, "metarang.dna.json"), "utf8"));
  assert.equal(dna.dna_schema_version, "2.1.0");
  assert.equal(dna.organization, "WORLD-OF-METARANG");
  assert.equal(dna.repo_slug, "metarang-media");
  assert.equal(dna.science_branch, "automated-media-intelligence");
  assert.equal(dna.ci_profile, "media-automation");

  const agentsMd = fs.readFileSync(path.join(ROOT, "AGENTS.md"), "utf8");
  assert.match(agentsMd, /^## 0\. Autonomous Preflight Bootloader$/m);
  assert.match(agentsMd, /metarang_preflight\.py --repos metarang-media/);
  assert.match(agentsMd, /metarang_get_live_governance_context/);
  assert.match(agentsMd, /governance-constitution\.json/);

  const geminiMd = fs.readFileSync(path.join(ROOT, "GEMINI.md"), "utf8");
  assert.match(geminiMd, /WORLD-OF-METARANG\/metarang-media/);
  assert.equal(fs.existsSync(path.join(ROOT, "requirements.txt")), false, "Must keep pure Node.js stack without requirements.txt");
});
