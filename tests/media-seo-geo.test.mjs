import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  MIN_PROSE_WORDS_PER_LANG,
  buildBilingualSeoGeoRecord,
  validateLongFormDepth,
} from "../scripts/build-seo-geo-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("metarang-media enforces >350 pure prose words per language with uncapped max length", () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config/discussion-categories.json"), "utf8"));
  assert.equal(cfg.content_engineering_policy.min_prose_words_per_language, 351);
  assert.equal(cfg.content_engineering_policy.max_prose_words_cap, null);

  const shortCheck = validateLongFormDepth("Too short summary", "خلاصه کوتاه");
  assert.equal(shortCheck.valid, false);

  const longEn = Array.from({ length: 380 }, (_, i) => `architecture_module_${i}`).join(" ");
  const longFa = Array.from({ length: 380 }, (_, i) => `معماری_میکروسرویس_${i}`).join(" ");
  const rec = buildBilingualSeoGeoRecord({
    uid: "MR-INFRA-12-DEEP-DISC",
    eventType: "TASK_DELIVERY",
    titleEn: "Evidence-Driven Long-Form Discussion Engine",
    titleFa: "موتور سنتز مستندمحور دیسکاشن‌های عمیق دوزبانه",
    publishedAt: "2026-12-18T14:00:00Z",
    targetRepo: "metarang-media",
    specialistGithub: "hosseinqadiri",
    citizenId: "HM-2000001",
    finalXp: 2437.5,
    slaStatus: "ON_TIME",
    summaryEn: longEn,
    summaryFa: longFa,
    enforceDepthGate: true,
  });
  assert.ok(rec.depth.wordsEn >= MIN_PROSE_WORDS_PER_LANG);
  assert.ok(rec.depth.wordsFa >= MIN_PROSE_WORDS_PER_LANG);
  assert.ok(rec.jsonLd.wordCount >= 760);
  assert.ok(rec.microdataHtml.includes('itemprop="timeRequired"'));
});
