import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildBilingualSeoGeoRecord } from "../scripts/build-seo-geo-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("metarang-media registers all 16 discussion categories and generates llms.txt & sitemap", () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config/discussion-categories.json"), "utf8"));
  assert.equal(Object.keys(cfg.categories).length, 16);
  assert.ok(cfg.categories["task-deliveries"]);
  assert.ok(cfg.categories["stability-bottlenecks"]);
  assert.ok(fs.existsSync(path.join(ROOT, "llms.txt")));
  assert.ok(fs.existsSync(path.join(ROOT, "sitemap-discussions.xml")));
});

test("buildBilingualSeoGeoRecord emits valid Schema.org JSON-LD & HTML5 Microdata", () => {
  const rec = buildBilingualSeoGeoRecord({
    uid: "MR-INFRA-07-CONTRACTS",
    eventType: "TASK_DELIVERY",
    titleEn: "Canonical 11-Contract ABI & 7-Language Sync Pipeline Completed",
    titleFa: "تکمیل پایپ‌لاین ۱۱ قرارداد ABI و موتور ۷ زبانه",
    publishedAt: "2026-12-18T09:00:00Z",
    targetRepo: "shared-contracts",
    specialistGithub: "hosseinqadiri",
    citizenId: "HM-2000001",
    finalXp: 4106.6,
    slaStatus: "ON_TIME",
    summaryEn: "All 4 reference repositories merged.",
    summaryFa: "هر ۴ مخزن مرجع ادغام شدند.",
  });
  assert.equal(rec.jsonLd["@context"], "https://schema.org");
  assert.ok(rec.microdataHtml.includes('itemtype="https://schema.org/TechArticle"'));
});
