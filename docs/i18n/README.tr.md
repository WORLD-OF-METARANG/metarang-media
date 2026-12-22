<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | da860af7d8ab -->
<div dir="ltr" lang="tr-TR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / metarang-media" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/metarang-media" />
  <meta itemprop="programmingLanguage" content="JavaScript (Node.js 22 ESM), JSON, XML, Markdown" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="tr-TR" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />

# Metarang Açık Kaynak Metaverse (`WORLD-OF-METARANG`) / `metarang-media` (`REPO-011`)

[![Denetim Sürümü](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md)
[![40 Depo Hazırlık Durumu](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json)
[![Operasyonel Akışlar](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**Diller (7 Dilde Standart Eşitlik):**
[**English (`en-US`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/README.md) ·
[**فارسی (`fa-IR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.fa.md) ·
[**العربية (`ar-SA`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ar.md) ·
[**Русский (`ru-RU`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ru.md) ·
[**简体中文 (`zh-CN`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.zh.md) ·
[**Türkçe (`tr-TR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.tr.md) ·
[**日本語 (`ja-JP`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ja.md)

<!-- METARANG-7LANG-HEADER-END -->

> **40 depolu Metarang Açık Kaynak Metaverse (`100M+` eşzamanlı kullanıcı hedefi) için resmi çift dilli SEO/GEO bilgi merkezi, yapay zekâ tarayıcı dizini (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), 16 kategorili GitHub Discussions kayıt defteri, ağaç yapılı analitik arşivi ve 5 Numaralı Yönetişim Kasası (`geo-dossiers/`).**

---

## 1. Mimari Rol ve 4 Boyutlu (4D) Yönetişim Taksonomisi

**`WORLD-OF-METARANG/metarang-media`** (`REPO-011`, operasyonel takma ad `REPO-035`), **Metarang Açık Kaynak Metaverse** ekosisteminin merkezi çift dilli SEO/GEO bilgi üssü, yapay zekâ tarayıcı dizin üreticisi, 16 kategorili GitHub Discussions kayıt defteri ve 5 Numaralı Yönetişim Kasasıdır. Sıfır harici bağımlılıklı **Node.js 22 ESM** oluşturucusu (`scripts/build-seo-geo-index.mjs`, `160` LOC), üst sınırı olmayan dil başına `>350` saf düzyazı kelime derinlik kapısını (`MIN_PROSE_WORDS_PER_LANG = 351`) uygular, `Schema.org TechArticle` JSON-LD ve HTML5 Microdata kayıtları üretir ve günlük ağaç yapılı `media-status.json` ile `specialist-rankings.json` arşivleriyle (`archives/2026/MM/Wxx/DD/`) birlikte çalışır.

| Yönetişim Boyutu | Doğrulanmış Temel Değer (`AUDIT-v2026.12.19-R3`) | Kanıt Kaynağı |
| :--- | :--- | :--- |
| **Depo Kimliği ve Adı** | `REPO-011` (takma ad `REPO-035`) · `WORLD-OF-METARANG/metarang-media` | `audit-engine/catalog/index-40-repos.json` |
| **Bilim Dalı ve Aşama** | `ai-mcp-graph` · `stage3-ai-mcp` | `technical-analysis.json` (`schema_version: 2.3.0`) |
| **Yürütme / Dağıtım Düzlemi** | `AI-Governance-Specs` · `declarative-schema-or-ci` | GitHub Discussions + Node.js 22 Dizinleyici + `task-hub` Cron |
| **Kritiklik Katmanı ve Hazırlık** | `Tier-2-Core-Domain` · **`86%`** (`100M+` hedef ölçek) | `AUDIT-v2026.12.19-R3` |
| **Temel Commit SHA (`main`)** | `5e358511c219b2df9dbf875371a435de7d4ebe87` | `git rev-parse origin/main` |
| **Lisans ve Kod Sahipliği** | `AGPL-3.0-only` *(sapma: `package.json:6` `MIT` bildiriyor)* · `@hosseinqadiri` (`HM-2000001`) | `.github/CODEOWNERS`, `package.json:6` |
| **Kod Tabanı Ayak İzi** | `42` izlenen dosya · `0` `.pyc` · `220` kaynak/iş akışı LOC (`263` toplam LOC) | Git ağacı + AST taraması (`.json(28), .md(3), .mjs(2), .yml(1)`) |
| **Semboller ve Testler** | `6` dizinlenmiş AST/iş akışı sembolü · `1` test dosyası (`1` test, `43` LOC, `node:test`) | `scripts/build-seo-geo-index.mjs`, `tests/media-seo-geo.test.mjs` |
| **Kayıtlar ve Arşivler** | `16` tartışma kategorisi · `6` medya kanalı · `9` puanlama ağırlığı · `24` günlük arşiv anlık görüntüsü + `archives/state.json` | `config/*.json`, `archives/2026/12/W50..W51/*` |
| **Atomik Kilit Eşleri** | `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine` | Depolar arası RPC, yapılandırma ve iş akışı denetimi |

---

## 2. Depolar Arası Mimari ve Veri Akış Diyagramları

`metarang-media`, bildirimsel içerik yönetişimini (`config/*.json`), Node.js 22 tarayıcı dizinlemeyi (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), `task-hub` aşamalı çift dilli yayın kuyruğunu (`16` GitHub Discussions kategorisinde `10` dakikalık tempo) ve `github-bale-router` gerçek zamanlı 22 sütunlu Medya Özetleri dağıtımı ile `archives/` içine `30` dakikalık kanal sağlığı ve XP liderlik tablosu özetlerini birbirine bağlar.

### 2.1 Sistem Topolojisi Akış Şeması

```mermaid
flowchart LR
  subgraph Config["Bildirimsel JSON Kayıtları (config/)"]
    DC["discussion-categories.json (16 Kategori, >=351 Kelime)"]
    MC["media-channels.json (6 Kanal, 30dk Senkron)"]
    SW["scoring-weights.json (9 XP Ağırlığı)"]
  end

  subgraph Engine["Node.js 22 ESM SEO/GEO Dizinleyici"]
    B["scripts/build-seo-geo-index.mjs (160 LOC)"]
    G["validateLongFormDepth + buildBilingualSeoGeoRecord"]
  end

  subgraph Crawler["Yapay Zekâ ve Arama Keşif Çıktıları"]
    L1["llms.txt"]
    L2["llms-full.txt"]
    SM["sitemap-discussions.xml"]
  end

  subgraph Peers["Atomik Kilit Eş Ekosistemi"]
    TH["task-hub (Aşamalı Yayın Kuyruğu ve XP Defteri)"]
    BR["github-bale-router (22 Sütunlu Özetler ve 3 Bot Yedekleme)"]
    GD["GitHub Discussions (R_kgDOWLHJMA / 16 Kategori)"]
    AR["archives/2026/MM/Wxx/DD + state.json (24 Günlük Anlık Görüntü)"]
    AE["audit-engine ve repo-topology (40 Depo Ağı)"]
  end

  DC --> B
  MC --> B
  B --> L1
  B --> L2
  B --> SM
  DC --> TH
  TH --> G
  G --> GD
  GD --> BR
  MC --> AR
  SW --> AR
  TH --> AR
  AE --> DC
```

### 2.2 Yayınlama, Dizinleme ve Medya Özeti Sıra Diyagramı

```mermaid
sequenceDiagram
  autonumber
  participant TH as task-hub (Aşamalı Kuyruk)
  participant IDX as build-seo-geo-index.mjs
  participant GH as GitHub Discussions (16 Kategori)
  participant BR as github-bale-router (22 Sütunlu Özetler)
  participant ARC as archives/ (state.json + Günlük JSON)

  TH->>IDX: validateLongFormDepth(en, fa) ve buildBilingualSeoGeoRecord(item)
  IDX->>IDX: Kod blokları/yorumlar/tablolar/URL'leri temizle ve dil başına >=351 kelime zorunlu kıl (maxCap=null)
  IDX-->>TH: Schema.org TechArticle JSON-LD + HTML5 Microdata + PTnM döndür
  TH->>GH: Çift dilli tartışmayı kategori düğüm kimliğine yayınla (10dk tempo)
  GH-->>BR: GitHub Discussion webhook olayını tetikle
  BR->>BR: Metrikleri ayrıştır ve 22 sütunlu Medya Özeti gönder (3 bot Bale yedekleme)
  Note over TH,BR: Sözleşme Sapması: worker.js:982 "pure prose words" beklerken staged-publication-queue.js:166 farklı biçim üretir
  loop Her 30 Dakikada (Kanal Sağlığı ve XP Toplama)
    TH->>ARC: 6 medya kanalını yokla ve 9 puanlama ağırlığını topla
    ARC-->>GH: Canlı Başlıkları Güncelle (D_kwDOWLHJMM4Ar339 ve D_kwDOWLHJMM4Ar33-)
  end
  IDX->>IDX: npm run build -> llms.txt, llms-full.txt, sitemap-discussions.xml yaz
```

---

## 3. Kod Tabanı Anatomisi ve Eksiksiz Dışa Aktarılan Semboller

`5e358511c219b2df9dbf875371a435de7d4ebe87` temelinde `metarang-media`, sıfır harici npm bağımlılığıyla `42` izlenen dosya (`220` kaynak/iş akışı LOC, `43` test LOC, toplam `263` LOC) barındırır.

### 3.1 Depo Modül ve Varlık Haritası

| Yol | Tür | Ölçek | Doğrulanmış Sorumluluk |
| :--- | :--- | :---: | :--- |
| `scripts/build-seo-geo-index.mjs` | ESM JavaScript | `160` LOC | Kelime sayacı, `>=351` kelimelik çift dilli kapı, JSON-LD/Microdata oluşturucu ve `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` CLI yazıcısı. |
| `.github/workflows/metarang-core.yml` | Actions YAML | `60` LOC | Birleşik `ci-actions@v2` çağırıcısı (`governance`, `auto-ci`, `domain-pr-gates`, `ai-spec-gate`, `semantic-release`, `security-gate`, `issue-guard`). |
| `tests/media-seo-geo.test.mjs` | `node:test` | `43` LOC | `min_prose_words_per_language === 351`, `max_prose_words_cap === null`, kısa metin reddi ve JSON-LD/Microdata üretimini doğrular (`1` test). |
| `config/*.json` | JSON Kayıtları | `3` dosya | `discussion-categories.json` (`16` kategori), `media-channels.json` (`6` kanal), `scoring-weights.json` (`9` XP ağırlığı). |
| `archives/2026/12/W50..W51/**` | JSON Anlık Görüntüleri | `24` dosya | Günlük `media-status.json` + `specialist-rankings.json` (`2026-12-08` – `2026-12-19`) ve `archives/state.json` (`61` satır). |
| `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` | Tarayıcı Beslemeleri | `3` dosya | Yapay zekâ tarayıcı keşif dizinleri (`37` / `40` satır) ve XML site haritası (`21` satır). |

### 3.2 Eksiksiz Dizinlenmiş AST ve İş Akışı Sembolleri (`6` Sembol)

| # | Sembol | Dosya ve Satır | Tür | Kesin İmza / Davranış |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `MIN_PROSE_WORDS_PER_LANG` | `scripts/build-seo-geo-index.mjs:6` | `export const` | Değer `351` — her dilde (`en` ve `fa`) üst sınırsız olarak kesinlikle `>350` saf düzyazı kelimesi zorunlu kılar. |
| 2 | `countPureProseWords` | `scripts/build-seo-geo-index.mjs:8-16` | `export function` | `(markdownText) => number` — Kod bloklarını, HTML yorumlarını, Markdown tablolarını, `http(s)` URL'lerini ve Markdown işaretlerini temizler; `length > 1` belirteçlerini sayar. |
| 3 | `validateLongFormDepth` | `scripts/build-seo-geo-index.mjs:18-34` | `export function` | `(proseEn, proseFa, minWords = 351) => Depth` — `190` kelime/dk hızında `{ valid, wordsEn, wordsFa, totalWords, maxCap: null, readMinutesPerLang, readMinutesTotal, isoDuration }` hesaplar. |
| 4 | `buildBilingualSeoGeoRecord` | `scripts/build-seo-geo-index.mjs:36-98` | `export function` | `(item) => { jsonLd, microdataHtml, depth }` — `item.enforceDepthGate` etkinse derinlik kapısını uygular; `TechArticle` (`TASK_DELIVERY` için `["TechArticle","CreativeWork"]`) JSON-LD ve HTML5 Microdata üretir. |
| 5 | `main` | `scripts/build-seo-geo-index.mjs:100-156` | CLI `function` | Korumalı giriş noktası (`L158-160`): `>=16` kategori olduğunu doğrular, `--check` varlık kontrolünü (`L140-147`) çalıştırır veya `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` dosyalarını yazar. |
| 6 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | Workflow | Yönetişim, CI, güvenlik, sürüm ve sorun koruyucu için yeniden kullanılabilir `WORLD-OF-METARANG/ci-actions@v2` iş akışlarını çağırır. |

### 3.3 Eksiksiz 16 Kategorili Tartışma Kayıt Defteri (`config/discussion-categories.json`)

Depo Kimliği: `R_kgDOWLHJMA` · Tempo: `10` dk · Politika: `min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`.

| # | Kategori Slug | GraphQL Düğüm Kimliği | Yönetişim Akışı | # | Kategori Slug | GraphQL Düğüm Kimliği | Yönetişim Akışı |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | `active-media-status` | `DIC_kwDOWLHJMM4DM8qA` | Canlı `30dk` kanal sağlığı (`D_kwDOWLHJMM4Ar33-`) | 9 | `news` | `DIC_kwDOWLHJMM4DM-Ph` | Ekosistem sürümleri ve küresel duyurular |
| 2 | `algorithms` | `DIC_kwDOWLHJMM4DM8pf` | Yapay zekâ, tokenomik ve mekânsal algoritmalar (`+35` XP) | 10 | `service-announcements` | `DIC_kwDOWLHJMM4DM-QH` | Ağ geçidi yükseltmeleri ve operasyonel duyurular |
| 3 | `articles` | `DIC_kwDOWLHJMM4DM8nf` | Uzun biçimli çift dilli teknik araştırmalar (`+35` XP) | 11 | `specialist-rankings` | `DIC_kwDOWLHJMM4DM8pt` | Canlı `30dk` XP liderlik tablosu (`D_kwDOWLHJMM4Ar339`) |
| 4 | `bugs` | `DIC_kwDOWLHJMM4DM8pY` | Doğrulanmış hata ve güvenlik yaması özetleri (`+15` XP) | 12 | `stability-bottlenecks` | `DIC_kwDOWLHJMM4DNw-z` | Yük testleri ve dayanıklılık tanıları |
| 5 | `challenges` | `DIC_kwDOWLHJMM4DM8ng` | Kodlama, 3D ve yapay zekâ istemi ödülleri | 13 | `task-deliveries` | `DIC_kwDOWLHJMM4DNw-a` | Tamamlanan `task-hub` teslimatları (`CreativeWork`) |
| 6 | `executive-docs` | `DIC_kwDOWLHJMM4DM-QO` | Yönetici tüzükleri ve anayasal ADR'ler | 14 | `tasks` | `DIC_kwDOWLHJMM4DM8ni` | Doğrulanmış mühendislik görev şartnameleri (40 depo) |
| 7 | `features` | `DIC_kwDOWLHJMM4DM8pX` | Onaylanmış özellik ve Web3 lansmanları (`+20` XP) | 15 | `technologies` | `DIC_kwDOWLHJMM4DM8pm` | Go, Unity 6, Solidity, Next.js ve Edge yığını |
| 8 | `ideas-publish-requests` | `DIC_kwDOWLHJMM4DM8qH` | Topluluk fikirleri ve taslak yayın talepleri | 16 | `tutorials-guides` | `DIC_kwDOWLHJMM4DM-Pu` | Çift dilli başlangıç ve CLI kılavuzları |

---

## 4. Sözleşmeler, SEO/GEO Schema.org Doğrulama Matrisi ve ESM Kullanımı

`metarang-media`, `task-hub` (`staged-publication-queue.js`) ve `github-bale-router` (`worker.js`) ile paylaşılan çift dilli Schema.org ve yapay zekâ tarayıcı sözleşmelerini tanımlar.

### 4.1 Schema.org ve Depolar Arası Sözleşme Doğrulama Matrisi

| Sözleşme / Çıktı | Sınır | Doğrulanmış Şema / Davranış | Aktif Sapma ve Denetim Bulguları |
| :--- | :--- | :--- | :--- |
| **Schema.org JSON-LD** | `buildBilingualSeoGeoRecord` -> Tarayıcılar | `TechArticle` / `CreativeWork`, `headline`, `inLanguage: ["en","fa"]`, `wordCount`, `timeRequired` (`PTnM`), `datePublished`, `url`, `isPartOf`, `publisher`, `author`. | **`SEC-MED-01`:** `</script>` kaçışına karşı `<` -> `\u003c` kaçışlaması eksik. |
| **HTML5 Microdata** | `buildBilingualSeoGeoRecord` -> Web Ayrıştırıcıları | `data-task-uid`, meta etiketleri, `author`, çift `articleBody` (`en` LTR / `fa` RTL) içeren `<article itemscope itemtype="https://schema.org/TechArticle">`. | **`SEC-MED-01` ve `DEBT-MED-01`:** Ham ekleme, `https://` protokol kontrolü yok, yinelenen `articleBody`, eksik `publisher`/`isPartOf`. |
| **Yapay Zekâ Tarayıcı Dizinleri** | `build-seo-geo-index.mjs` -> LLM Botları | `llms.txt` ve `llms-full.txt`: kuruluş uç noktaları, `16` kategori, `6` kanal, 5 kaynaklı içerik politikası. | **3 Yönlü Depo Sapması ve `SEC-MED-02`:** Eski README (`29`), `config`/`llms.txt` (`39`), `audit-engine` (`40`); `L125` `c.enabled` alanını yok sayar. |
| **XML Site Haritası** | `sitemap-discussions.xml` -> Arama | Sitemaps 0.9: kuruluş tartışma kökü (`hourly`, `1.0`) + `16` kategori URL'si (`daily`, `0.8`). | **`SEC-MED-05`:** Kuruluş/depo ön eklerini karıştırır, `<lastmod>` içermez, `0` tekil tartışma dizinler. |
| **Bale Kelime Sayısı Regex** | `task-hub` -> `github-bale-router` | 22 sütunlu Medya Özetleri için düzyazı derinliğini ayrıştırır. | **Sözleşme Sapması (`MR-MED-05`):** `worker.js:982` `"pure prose words"` beklerken `staged-publication-queue.js:166` `"words (Uncapped Standard)"` üretir (`null` eşleşme). |
| **Okuma Süresi Formülü** | `metarang-media` vs `task-hub` | `metarang-media:23`, `Math.max(4, Math.ceil((en + fa) / 190))` kullanır. | **Aritmetik Sapma (`MR-MED-05`):** `staged-publication-queue.js` `ceil(en/190) + ceil(fa/190)` toplar (`±1` dk fark). |

### 4.2 Node.js 22 ESM Kullanım Örneği

```js
import {
  MIN_PROSE_WORDS_PER_LANG,
  validateLongFormDepth,
  buildBilingualSeoGeoRecord,
} from "./scripts/build-seo-geo-index.mjs";

const depth = validateLongFormDepth(englishProse, persianProse, MIN_PROSE_WORDS_PER_LANG);
if (!depth.valid) {
  throw new Error(`Depth gate failed: EN=${depth.wordsEn}w, FA=${depth.wordsFa}w (min=${MIN_PROSE_WORDS_PER_LANG})`);
}

const { jsonLd, microdataHtml } = buildBilingualSeoGeoRecord({
  uid: "MR-INFRA-12-DEEP-DISC",
  eventType: "TASK_DELIVERY",
  titleEn: "Evidence-Driven Long-Form Discussion Engine",
  titleFa: "موتور سنتز مستندمحور دیسکاشن‌های عمیق دوزبانه",
  publishedAt: "2026-12-19T12:00:00Z",
  targetRepo: "metarang-media",
  discussionUrl: "https://github.com/WORLD-OF-METARANG/metarang-media/discussions",
  specialistGithub: "hosseinqadiri",
  citizenId: "HM-2000001",
  finalXp: 2437.5,
  slaStatus: "ON_TIME",
  summaryEn: englishProse,
  summaryFa: persianProse,
  enforceDepthGate: true,
});
```

---

## 5. Kesin Kurulum, Senkronizasyon, Derleme ve Test Komutları

Hiçbir üçüncü taraf npm paketi gerekmez (`engines.node >= 22.0.0`, yerleşik `node:test`).

```bash
node -v                  # Node.js >=22.0.0 doğrulaması
npm run build            # llms.txt, llms-full.txt ve sitemap-discussions.xml dosyalarını yeniden üret
npm run lint             # --check kapısını çalıştır (kategori >=16 ve çıktı varlığı)
npm run typecheck        # --check kapısı takma adı
npm test                 # pretest (npm run build) ardından node --test tests/media-seo-geo.test.mjs çalıştırır
git status --short       # Tarayıcı beslemeleri veya archives/ içinde istenmeyen değişiklik olmadığını doğrula
```

> **Uyarı (`SEC-MED-04`):** `package.json:11` `"pretest": "npm run build"` tanımlar ve her testte tarayıcı dosyalarını yeniden yazar; `--check` yalnızca `fs.existsSync` kontrolü yapar. Bayt düzeyinde sapma denetimi `MR-MED-03` için planlanmıştır.

---

## 6. Ortam ve Çalışma Zamanı Yapılandırma Matrisi

Çalışma zamanı yapılandırması %100 bildirimsel JSON dosyalarına dayanır (yerelde `.env` gerekmez; CI, `GEMINI_API_KEY` gizli anahtarını `.github/workflows/metarang-core.yml` içinde açıkça iletir).

| Yapılandırma Dosyası | Anahtarlar ve Doğrulanmış Değerler | Tüketici ve Denetim Notları |
| :--- | :--- | :--- |
| `config/discussion-categories.json` | `repository_id: "R_kgDOWLHJMA"`, `total_repositories: 39`, `publication_cadence_minutes: 10`, `categories` (`16`), `content_engineering_policy` (`min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`, `5` `evidence_sources`: `hub_issue_architecture_spec`, `pr_diff_telemetry_and_codebase_modules`, `docs_tasks_handoff_readme`, `four_gate_ci_security_and_kpi_ledger`, `cross_repo_topology_and_media_syndication_brief`). | `build-seo-geo-index.mjs` ve `task-hub` tarafından tüketilir. `MR-MED-03` ile `total_repositories` `40` yapılacaktır. |
| `config/media-channels.json` | `version: "1.1.0"`, `sync_interval_minutes: 30`, `external_api_base: "https://api.metarang.com"`, `6` kanal: `website` (`metarang.com`), `instagram` (`@metaverse_rang`), `linkedin` (`metaverse-rang`), `youtube` (`@metargb`), `medium` (`@metarang.iran`), `substack` (`metarangiran`). | `external_api_base` kullanılmıyor (`DEBT-MED-01`); `L125` `c.enabled` alanını yok sayar (`SEC-MED-02`). |
| `config/scoring-weights.json` | `version: "1.0.0"`, `9` ağırlık: `article_or_algorithm_published: 35`, `release_published: 30`, `pr_merged: 25`, `feature_proposed_approved: 20`, `bug_reported_verified: 15`, `discussion_created: 10`, `discussion_comment: 4`, `issue_comment_constructive: 3`, `repo_star: 2`. | Canlı Uzman Kredi Profillerini besler; `3/9` anahtar henüz otomatik üretilmiyor (`DEBT-MED-01`). |
| `archives/state.json` | `live_threads` (`specialist_rankings_id: D_kwDOWLHJMM4Ar339`, `active_media_status_id: D_kwDOWLHJMM4Ar33-`), `activity_events` (`7` hesap), `last_archive_hash` (`~2.3 KB` ham JSON dizesi). | `24` günlük anlık görüntüyle eşleşir (`archives/2026/12/W50/08`..`W51/19`). `SEC-MED-05` ve `PERF-MED-01` altında izlenir. |

---

## 7. `ci-actions@v2` Dörtlü Zorunlu Kalite Kapısı ve Aktif Denetim Bulguları

`.github/workflows/metarang-core.yml`, `governance`, `auto-ci`, `security-gate`, `ai-spec-gate`, `domain-pr-gates`, `issue-guard` ve `semantic-release` kapsamında `WORLD-OF-METARANG/ci-actions@v2` kapılarını zorunlu kılar. Anayasal değişmezler arasında kesin `LF` (`\n`) satır sonları, üçüncü taraf GitHub Actions için 40 karakterlik Commit SHA sabitleme, açık gizli anahtar aktarımı, satır içi güvenlik tarayıcısı atlama ek açıklamalarının yasaklanması ve sıralı yapay zekâ kuyruklaması (`ai-spec-gate.needs: [governance, security-gate]`) yer alır.

| Bulgu Kimliği | Önem | Kesin Konum | Doğrulanmış Adli Kanıt (`AUDIT-v2026.12.19-R3`) |
| :--- | :---: | :--- | :--- |
| **`SEC-MED-01`** | **HIGH** | `scripts/build-seo-geo-index.mjs:44-97` | `microdataHtml` içinde Stored XSS ve HTML öznitelik enjeksiyonu (kaçışlanmamış `uid`, başlıklar, `publishedAt`, `discussionUrl`, `specialistGithub`, özetler; `https://` izin listesi yok); `jsonLd` `</script>` kırılmasına karşı `<` -> `\u003c` kaçışını atlar. |
| **`SEC-MED-02`** | **MEDIUM** | `scripts/build-seo-geo-index.mjs:8-16,107-138` | `llms.txt`, `llms-full.txt` ve `sitemap-discussions.xml` dosyalarında kaçışlanmamış XML ve Markdown/istem enjeksiyonu; `L125` `c.enabled` alanını yok sayar; `countPureProseWords` HTML etiketlerini ve görünmez Unicode karakterlerini temizlemez. |
| **`SEC-MED-03`** | **HIGH** | `.github/workflows/metarang-core.yml:11-20,37,48-50` ve `.github/CODEOWNERS:11` | `ai-spec-gate` yalnızca `needs: [governance]` tanımlar ve `security-gate` kapısını atlar; küresel `write` izinleri; `paths-ignore: ['archives/**']` eksikliği günde ~`144` kez `semantic-release` tetikler; `.github/CODEOWNERS:11` mevcut olmayan `/CODEOWNERS` yoluna işaret eder. |
| **`SEC-MED-04`** | **HIGH** | `scripts/build-seo-geo-index.mjs:140-147` ve `package.json:6-11` | Etkisiz `--check` yalnızca `fs.existsSync` denetler; `pretest: "npm run build"` tarayıcı dosyalarını değiştirir; `package.json:6` `AGPL-3.0` ile çelişen `MIT` bildirir; `LICENSE`, `SECURITY.md`, `metarang.dna.json` ve `.gitattributes` eksiktir. |
| **`SEC-MED-05`** | **MEDIUM** | `archives/state.json:52-60` ve `W51/19/specialist-rankings.json:18-22` | `last_archive_hash` SHA-256 hex yerine `~2.3 KB` ham JSON saklar; `world-of-metarang-governance-app[bot]` 3. sırada (`80` puan) yer alır; `sitemap-discussions.xml` URL ön eklerini karıştırır, `<lastmod>` içermez ve `0` tartışma dizinler. |
| **`PERF-MED-01`** | **HIGH** | `archives/2026/**` ve `archives/state.json` | Geçici `429`/`999` kanal dalgalanmalarından kaynaklanan 30 dk/3 commit Git şişmesi (`~144`/gün, `~52,560`/yıl) ve `409 Conflict` yarışları; sınırsız `activity_events`, `~2K–5K` katılımcıda GitHub'ın `1 MB` Contents API sınırına çarpar. |
| **`DEBT-MED-01`** | **MEDIUM** | `tests/media-seo-geo.test.mjs:1-43`, `llms-full.txt:1-40` | Yalnızca `1` test (XSS/XML/CLI/`--check` testleri yok); `llms-full.txt` yalnızca `2` satır ekler; JSON-LD ve Microdata uyumsuzluğu (çift `articleBody`, eksik `publisher`/`isPartOf`); kullanılmayan yapılandırma anahtarları (`external_api_base`, `3/9` ağırlık). |

---

## 8. `task-hub` Issue-First İş Akışı, XP Katkı Defteri ve 5 Yönetişim Kasası

Her değişiklik, [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) içinde onaylı bir `Task-UID`, dal gönderilmeden **önce** oluşturulup atanmış bir depo alt sorunu, DCO imzası (`git commit -s`), geçerli `Citizen-ID` (`HM-xxxxxxx`), çift dilli `docs/tasks/<TASK-UID>/README.md` ve 7 dilli README eşitliği gerektirir. Birleştirilen PR'lar doğrulanmış **XP** puanlarını (`pr_merged: +25`, `article_or_algorithm_published: +35`, `Q_exec` ve SLA ile ölçekli) doğrudan **XP Katkı Defteri ve Uluslararası Özgeçmiş** profiline işler.

### 8.1 Önceliklendirilmiş Mühendislik Yol Haritası (`MR-MED-01` .. `MR-MED-05`)

| Görev UID | Öncelik | Girişim | Kabul Kriterleri |
| :--- | :---: | :--- | :--- |
| **`MR-MED-01`** | **P0** | Microdata, JSON-LD, XML ve `llms.txt` Temizliğini Güçlendir | HTML/öznitelikleri kaçışla, JSON-LD için `\u003c` kaçışla, `https://` ve slug izin listesi ekle, site haritasını XML-kaçışla, `c.enabled` filtrele, HTML/görünmez Unicode temizle, JSON-LD/Microdata hizala. |
| **`MR-MED-02`** | **P0** | CI Sıralı AI Kapısını ve Anayasal Dosyaları Düzelt | `ai-spec-gate.needs: [governance, security-gate]` ayarla, `paths-ignore: ['archives/**']` ekle, izinleri daralt, `AGPL-3.0` hizala, `LICENSE`, `SECURITY.md`, `metarang.dna.json`, `.gitattributes` ekle ve `.github/CODEOWNERS:11` satırını düzelt. |
| **`MR-MED-03`** | **P1** | Bayt Düzeyinde `--check` Kapısı ve 40 Depo GEO Senkronizasyonu | Üretilen ile diskteki baytları karşılaştır + XML/JSON doğrula, değiştirici `pretest` adımını kaldır, `total_repositories: 40` yap, `llms-full.txt` ve `sitemap-discussions.xml` dosyalarını (`<lastmod>` + tartışmalar) genişlet. |
| **`MR-MED-04`** | **P1** | Git Şişmesini, Bot Kirliliğini ve `1 MB` Sınırını Ortadan Kaldır | `last_archive_hash` içine SHA-256 hex yaz, `*[bot]` hesaplarını XP sıralamasından çıkar, `429`/`999` dalgalanmalarını sönümle, Git Trees API ile atomik commit at veya 30dk telemetriyi R2/KV'ye taşı. |
| **`MR-MED-05`** | **P2** | Depolar Arası Sözleşmeleri Birleştir ve `>=95%` Test Kapsamına Ulaş | `staged-publication-queue.js` ve `github-bale-router` (`pure prose words` regex + 22 sütun eşlemesi) yapılarını `metarang-media` şemalarına hizala; birim, XSS, CLI sapması ve şema testleri ekle. |

### 8.2 Beş Yönetişim Kasası Bağlantıları (`AUDIT-v2026.12.19-R3`)

| Kasa | Yönetişim Deposu | `metarang-media` (`REPO-011`) Yetkili Belgesi |
| :-: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/metarang-media.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/metarang-media.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`metarang-media.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/metarang-media.GEMINI.md) · yerel [`GEMINI.md`](../../GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`metarang-media-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/metarang-media-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/metarang-media.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/feat/mr-readme-00-intel-mesh/geo-dossiers/metarang-media.md) · [`llms.txt`](../../llms.txt) · [`llms-full.txt`](../../llms-full.txt) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Canlı Yönetişim, Çapraz Depo Topolojisi ve Master Sheet Grafiği

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Resmî Rol ve Mimari Katman:** `metarang-media` · `repos` / `automated-media-intelligence` (`ci_profile: media-automation`) — Bilingual GitHub Discussions GEO/SEO publisher, llms.txt & social media ledger | سامانه انتشار دوزبانه رسانه، سئو/GEO و دفترکل محتوای متارنگ
- **GOV-STAGE-11 Teslimat Hattı:** Standart yönetişim kapılı `PR -> main` (`dokploy_stage_enabled: false`)
- **Yönetişim Kontrol Düzlemi Depoları:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Yaşayan Anayasa `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Üst Akış Sağlayıcılar:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Alt Akış Tüketiciler (`LOCKSTEP` Eşleri):** Yok (bağımsız düğüm)
- **Kataloglanmış Çekirdek Algoritmalar (`GOV-ALGO-10`):** [`ALG-AI-07`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/scripts/build-seo-geo-index.mjs#L36-L98) (buildBilingualSeoGeoRecord) · [Merkezî Kayıt Defteri](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Canlı 10 Sekmeli Master Google Sheet (Herkese Açık Yorumcu Bağlantıları):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
