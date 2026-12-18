import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function buildBilingualSeoGeoRecord(item) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": item.eventType === "TASK_DELIVERY" ? ["TechArticle", "CreativeWork"] : "TechArticle",
    headline: `${item.titleEn} | ${item.titleFa}`,
    inLanguage: ["en", "fa"],
    datePublished: item.publishedAt,
    url: item.discussionUrl || "https://github.com/WORLD-OF-METARANG/metarang-media/discussions",
    isPartOf: {
      "@type": "SoftwareSourceCode",
      name: `WORLD-OF-METARANG/${item.targetRepo}`,
      codeRepository: `https://github.com/WORLD-OF-METARANG/${item.targetRepo}`,
    },
    publisher: {
      "@type": "Organization",
      name: "WORLD-OF-METARANG (Metaverse Rang)",
      url: "https://metarang.com",
      sameAs: [
        "https://github.com/WORLD-OF-METARANG",
        "https://www.linkedin.com/company/metaverse-rang",
        "https://medium.com/@metarang.iran",
      ],
    },
    ...(item.specialistGithub
      ? {
          author: {
            "@type": "Person",
            name: item.specialistGithub,
            identifier: item.citizenId || "WORLD-OF-METARANG-CONTRIBUTOR",
            url: `https://github.com/${item.specialistGithub}`,
          },
        }
      : {}),
  };

  const microdataHtml = [
    `<article itemscope itemtype="https://schema.org/TechArticle" lang="en" data-task-uid="${item.uid}">`,
    `  <h1 itemprop="headline">${item.titleEn} | ${item.titleFa}</h1>`,
    `  <meta itemprop="inLanguage" content="en" />`,
    `  <meta itemprop="inLanguage" content="fa" />`,
    `  <time itemprop="datePublished" datetime="${item.publishedAt}">${item.publishedAt}</time>`,
    `  <link itemprop="url" href="${jsonLd.url}" />`,
    item.specialistGithub
      ? `  <div itemprop="author" itemscope itemtype="https://schema.org/Person"><span itemprop="name">${item.specialistGithub}</span> (<meta itemprop="identifier" content="${item.citizenId || ""}" />${item.citizenId || ""}) — <data itemprop="award" value="${item.finalXp || 0}">${item.finalXp || 0} XP (${item.slaStatus || "ON_TIME"})</data></div>`
      : "",
    `  <section itemprop="articleBody">${item.summaryEn} — ${item.summaryFa}</section>`,
    `</article>`,
  ].filter(Boolean).join("\n");

  return { jsonLd, microdataHtml };
}

function main() {
  const catCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config/discussion-categories.json"), "utf8"));
  const channelsCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config/media-channels.json"), "utf8"));
  if (Object.keys(catCfg.categories || {}).length < 16) {
    throw new Error("Expected >=16 canonical discussion categories");
  }

  const llmsTxt = [
    "# WORLD-OF-METARANG (Metaverse Rang | متارنگ) — Official AI & Search Crawler Index",
    "",
    "> Canonical open-source engineering ecosystem, verified international specialist credit ledger, and 16-category bilingual (EN/FA) technical discussions across 39 repositories.",
    "",
    "## Core Governance & Media Endpoints",
    "- Organization Hub: https://github.com/WORLD-OF-METARANG",
    "- Organization Discussions: https://github.com/orgs/WORLD-OF-METARANG/discussions",
    "- Media & Discussions Repository: https://github.com/WORLD-OF-METARANG/metarang-media/discussions",
    "- Central Task & Specialist Credit Ledger: https://github.com/WORLD-OF-METARANG/task-hub",
    "- Official Portal (7 Locales: en, fa, ar, ru, zh, tr, ja): https://metarang.com",
    "",
    "## 16 Standardized Discussion Categories",
    ...Object.keys(catCfg.categories).sort().map(
      (slug) => `- [${slug}](https://github.com/WORLD-OF-METARANG/metarang-media/discussions/categories/${slug})`
    ),
    "",
    "## Official Distribution Channels",
    ...(channelsCfg.channels || []).map((c) => `- ${c.id} (${c.platform}): ${c.url}`),
    "",
  ].join("\n");

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <url><loc>https://github.com/orgs/WORLD-OF-METARANG/discussions</loc><changefreq>hourly</changefreq><priority>1.0</priority></url>",
    ...Object.keys(catCfg.categories).sort().map(
      (slug) => `  <url><loc>https://github.com/WORLD-OF-METARANG/metarang-media/discussions/categories/${slug}</loc><changefreq>daily</changefreq><priority>0.8</priority></url>`
    ),
    "</urlset>",
    "",
  ].join("\n");

  if (process.argv.includes("--check")) {
    for (const reqFile of ["llms.txt", "llms-full.txt", "sitemap-discussions.xml"]) {
      if (!fs.existsSync(path.join(ROOT, reqFile))) {
        process.exit(1);
      }
    }
    process.exit(0);
  }

  fs.writeFileSync(path.join(ROOT, "llms.txt"), llmsTxt, "utf8");
  fs.writeFileSync(
    path.join(ROOT, "llms-full.txt"),
    llmsTxt + "\n## Structured Crawler Schema Policy\nAll published discussions embed bilingual EN/FA prose, Schema.org TechArticle/SoftwareSourceCode/Person JSON-LD, specialist SLA delivery status (On-Time / Delayed), XP awards, and bidirectional repository back-links.\n",
    "utf8"
  );
  fs.writeFileSync(path.join(ROOT, "sitemap-discussions.xml"), sitemapXml, "utf8");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
