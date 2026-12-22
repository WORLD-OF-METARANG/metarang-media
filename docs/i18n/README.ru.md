<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | da860af7d8ab -->
<div dir="ltr" lang="ru-RU" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / metarang-media" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/metarang-media" />
  <meta itemprop="programmingLanguage" content="JavaScript (Node.js 22 ESM), JSON, XML, Markdown" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ru-RU" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0.en.html" />

# Метавселенная Метаранг (`WORLD-OF-METARANG`) / `metarang-media` (`REPO-011`)

[![Версия аудита](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md)
[![Готовность 40 репозиториев](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json)
[![Операционные потоки](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**Языки (канонический 7-язычный паритет):**
[**English (`en-US`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/README.md) ·
[**فارسی (`fa-IR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.fa.md) ·
[**العربية (`ar-SA`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ar.md) ·
[**Русский (`ru-RU`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ru.md) ·
[**简体中文 (`zh-CN`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.zh.md) ·
[**Türkçe (`tr-TR`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.tr.md) ·
[**日本語 (`ja-JP`)**](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/docs/i18n/README.ja.md)

<!-- METARANG-7LANG-HEADER-END -->

> **Официальный двуязычный центр знаний SEO/GEO, индекс для ИИ-краулеров (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), реестр 16 категорий GitHub Discussions, древовидный аналитический архив и Хранилище управления № 5 (`geo-dossiers/`) для экосистемы Метавселенная Метаранг из 40 репозиториев (целевой масштаб — `100M+` одновременных пользователей).**

---

## 1. Архитектурная роль и 4D-таксономия управления

Репозиторий **`WORLD-OF-METARANG/metarang-media`** (`REPO-011`, операционный псевдоним `REPO-035`) служит централизованным двуязычным узлом SEO/GEO, генератором индексов для ИИ-краулеров, реестром 16 категорий GitHub Discussions и Хранилищем управления № 5 экосистемы **Метавселенная Метаранг**. Его движок на базе **Node.js 22 ESM** без внешних зависимостей (`scripts/build-seo-geo-index.mjs`, `160` LOC) обеспечивает соблюдение неограниченного сверху порога глубины `>350` чистых прозаических слов на каждый язык (`MIN_PROSE_WORDS_PER_LANG = 351`), формирует записи `Schema.org TechArticle` в форматах JSON-LD и HTML5 Microdata и работает в связке с ежедневными древовидными архивами `media-status.json` и `specialist-rankings.json` (`archives/2026/MM/Wxx/DD/`).

| Измерение управления | Подтверждённое значение (`AUDIT-v2026.12.19-R3`) | Источник доказательств |
| :--- | :--- | :--- |
| **ID и слаг репозитория** | `REPO-011` (псевдоним `REPO-035`) · `WORLD-OF-METARANG/metarang-media` | `audit-engine/catalog/index-40-repos.json` |
| **Научная ветвь и этап** | `ai-mcp-graph` · `stage3-ai-mcp` | `technical-analysis.json` (`schema_version: 2.3.0`) |
| **Плоскость исполнения / развёртывания** | `AI-Governance-Specs` · `declarative-schema-or-ci` | GitHub Discussions + индексатор Node.js 22 + Cron `task-hub` |
| **Уровень критичности и готовность** | `Tier-2-Core-Domain` · **`86%`** (целевой масштаб `100M+`) | `AUDIT-v2026.12.19-R3` |
| **Базовый коммит SHA (`main`)** | `5e358511c219b2df9dbf875371a435de7d4ebe87` | `git rev-parse origin/main` |
| **Лицензия и владение кодом** | `AGPL-3.0-only` *(дрейф: в `package.json:6` указана `MIT`)* · `@hosseinqadiri` (`HM-2000001`) | `.github/CODEOWNERS`, `package.json:6` |
| **Объём кодовой базы** | `42` отслеживаемых файла · `0` `.pyc` · `220` LOC кода/workflow (`263` LOC всего) | Скан дерева Git + AST (`.json(28), .md(3), .mjs(2), .yml(1)`) |
| **Символы и тесты** | `6` индексированных AST/workflow-символов · `1` тест-файл (`1` тест, `43` LOC, `node:test`) | `scripts/build-seo-geo-index.mjs`, `tests/media-seo-geo.test.mjs` |
| **Реестры и архивы** | `16` категорий дискуссий · `6` медиаканалов · `9` весов оценки · `24` ежедневных снимка + `archives/state.json` | `config/*.json`, `archives/2026/12/W50..W51/*` |
| **Атомарно связанные узлы** | `task-hub`, `github-bale-router`, `audit-engine`, `repo-topology`, `i18n-engine` | Аудит границ RPC, конфигураций и workflow |

---

## 2. Межрепозиторная архитектура и диаграммы потоков данных

`metarang-media` объединяет декларативное управление контентом (`config/*.json`), индексацию для ИИ-краулеров на Node.js 22 (`llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`), поэтапную двуязычную очередь публикаций `task-hub` (интервал `10` минут в `16` категориях GitHub Discussions) и синдикацию 22-колоночных медиа-сводок в реальном времени через `github-bale-router`, а также 30-минутные сводки доступности каналов и рейтинга XP в `archives/`.

### 2.1 Блок-схема системной топологии

```mermaid
flowchart LR
  subgraph Config["Декларативные JSON-реестры (config/)"]
    DC["discussion-categories.json (16 категорий, >=351 слов)"]
    MC["media-channels.json (6 каналов, цикл 30 мин)"]
    SW["scoring-weights.json (9 весов XP)"]
  end

  subgraph Engine["SEO/GEO-индексатор Node.js 22 ESM"]
    B["scripts/build-seo-geo-index.mjs (160 LOC)"]
    G["validateLongFormDepth + buildBilingualSeoGeoRecord"]
  end

  subgraph Crawler["Артефакты обнаружения для ИИ и поиска"]
    L1["llms.txt"]
    L2["llms-full.txt"]
    SM["sitemap-discussions.xml"]
  end

  subgraph Peers["Экосистема атомарно связанных узлов"]
    TH["task-hub (Очередь публикаций и Реестр XP)"]
    BR["github-bale-router (22-колоночные сводки и отказоустойчивость 3 ботов)"]
    GD["GitHub Discussions (R_kgDOWLHJMA / 16 категорий)"]
    AR["archives/2026/MM/Wxx/DD + state.json (24 снимка)"]
    AE["audit-engine и repo-topology (Сеть из 40 репозиториев)"]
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

### 2.2 Диаграмма последовательности публикаций, индексации и медиа-сводок

```mermaid
sequenceDiagram
  autonumber
  participant TH as task-hub (Очередь публикаций)
  participant IDX as build-seo-geo-index.mjs
  participant GH as GitHub Discussions (16 категорий)
  participant BR as github-bale-router (22-колоночные сводки)
  participant ARC as archives/ (state.json + Ежедневный JSON)

  TH->>IDX: validateLongFormDepth(en, fa) и buildBilingualSeoGeoRecord(item)
  IDX->>IDX: Очистка кода/комментариев/таблиц/URL и проверка >=351 слов/язык (maxCap=null)
  IDX-->>TH: Возврат Schema.org TechArticle JSON-LD + HTML5 Microdata + PTnM
  TH->>GH: Публикация двуязычной дискуссии в ID узла категории (цикл 10 мин)
  GH-->>BR: Отправка вебхука GitHub Discussion
  BR->>BR: Разбор метрик и отправка 22-колоночной сводки (отказоустойчивость 3 ботов Bale)
  Note over TH,BR: Дрейф контракта: worker.js:982 ждёт "pure prose words", а staged-publication-queue.js:166 шлёт иное
  loop Каждые 30 минут (Здоровье каналов и агрегация XP)
    TH->>ARC: Проверка 6 медиаканалов и агрегация 9 весов оценки
    ARC-->>GH: Обновление живых веток (D_kwDOWLHJMM4Ar339 и D_kwDOWLHJMM4Ar33-)
  end
  IDX->>IDX: npm run build -> запись llms.txt, llms-full.txt, sitemap-discussions.xml
```

---

## 3. Анатомия кодовой базы и полная таблица экспортируемых символов

На базовом коммите `5e358511c219b2df9dbf875371a435de7d4ebe87` репозиторий `metarang-media` содержит `42` отслеживаемых файла (`220` LOC исходного кода/workflow, `43` LOC тестов, всего `263` LOC) при полном отсутствии внешних npm-зависимостей.

### 3.1 Карта модулей и активов репозитория

| Путь | Тип | Масштаб | Подтверждённая зона ответственности |
| :--- | :--- | :---: | :--- |
| `scripts/build-seo-geo-index.mjs` | ESM JavaScript | `160` LOC | Подсчёт чистой прозы, двуязычный шлюз `>=351` слов, генератор JSON-LD/Microdata и CLI-запись `llms.txt`, `llms-full.txt` и `sitemap-discussions.xml`. |
| `.github/workflows/metarang-core.yml` | Actions YAML | `60` LOC | Единый вызывающий файл `ci-actions@v2` (`governance`, `auto-ci`, `domain-pr-gates`, `ai-spec-gate`, `semantic-release`, `security-gate`, `issue-guard`). |
| `tests/media-seo-geo.test.mjs` | `node:test` | `43` LOC | Проверяет `min_prose_words_per_language === 351`, `max_prose_words_cap === null`, отклонение короткого текста и генерацию JSON-LD/Microdata (`1` тест). |
| `config/*.json` | JSON-реестры | `3` файла | `discussion-categories.json` (`16` категорий), `media-channels.json` (`6` каналов), `scoring-weights.json` (`9` весов XP). |
| `archives/2026/12/W50..W51/**` | JSON-снимки | `24` файла | Ежедневные `media-status.json` + `specialist-rankings.json` (`2026-12-08` – `2026-12-19`) и `archives/state.json` (`61` строка). |
| `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml` | Фиды краулеров | `3` файла | Индексы для ИИ-краулеров (`37` / `40` строк) и XML-карта сайта (`21` строка). |

### 3.2 Полный перечень индексированных символов AST и workflow (`6` символов)

| # | Символ | Файл и строки | Тип | Точная сигнатура и поведение |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `MIN_PROSE_WORDS_PER_LANG` | `scripts/build-seo-geo-index.mjs:6` | `export const` | Значение `351` — строго требует `>350` чистых слов на язык (`en` и `fa`) без верхнего лимита. |
| 2 | `countPureProseWords` | `scripts/build-seo-geo-index.mjs:8-16` | `export function` | `(markdownText) => number` — Удаляет блоки кода, HTML-комментарии, таблицы Markdown, URL `http(s)` и знаки разметки; считает токены длиной `> 1`. |
| 3 | `validateLongFormDepth` | `scripts/build-seo-geo-index.mjs:18-34` | `export function` | `(proseEn, proseFa, minWords = 351) => Depth` — Вычисляет `{ valid, wordsEn, wordsFa, totalWords, maxCap: null, readMinutesPerLang, readMinutesTotal, isoDuration }` при скорости `190` слов/мин. |
| 4 | `buildBilingualSeoGeoRecord` | `scripts/build-seo-geo-index.mjs:36-98` | `export function` | `(item) => { jsonLd, microdataHtml, depth }` — Применяет порог глубины при `item.enforceDepthGate`; формирует `TechArticle` (или `["TechArticle","CreativeWork"]` для `TASK_DELIVERY`) JSON-LD и HTML5 Microdata. |
| 5 | `main` | `scripts/build-seo-geo-index.mjs:100-156` | CLI-функция | Точка входа (`L158-160`): проверяет `>=16` категорий, обслуживает режим `--check` (`L140-147`) или записывает `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`. |
| 6 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | Workflow | Вызывает переиспользуемые workflow `WORLD-OF-METARANG/ci-actions@v2` для управления, CI, безопасности, релизов и контроля задач. |

### 3.3 Полный реестр 16 категорий дискуссий (`config/discussion-categories.json`)

ID репозитория: `R_kgDOWLHJMA` · Интервал: `10` мин · Политика: `min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`.

| # | Слаг категории | GraphQL Node ID | Поток управления | # | Слаг категории | GraphQL Node ID | Поток управления |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| 1 | `active-media-status` | `DIC_kwDOWLHJMM4DM8qA` | Статус каналов каждые 30м (`D_kwDOWLHJMM4Ar33-`) | 9 | `news` | `DIC_kwDOWLHJMM4DM-Ph` | Релизы экосистемы и глобальные анонсы |
| 2 | `algorithms` | `DIC_kwDOWLHJMM4DM8pf` | ИИ, токеномика и пространственные алгоритмы (`+35` XP) | 10 | `service-announcements` | `DIC_kwDOWLHJMM4DM-QH` | Обновления шлюзов и операционные уведомления |
| 3 | `articles` | `DIC_kwDOWLHJMM4DM8nf` | Глубокие двуязычные технические статьи (`+35` XP) | 11 | `specialist-rankings` | `DIC_kwDOWLHJMM4DM8pt` | Живой рейтинг XP каждые 30м (`D_kwDOWLHJMM4Ar339`) |
| 4 | `bugs` | `DIC_kwDOWLHJMM4DM8pY` | Подтверждённые отчёты об ошибках и патчах (`+15` XP) | 12 | `stability-bottlenecks` | `DIC_kwDOWLHJMM4DNw-z` | Нагрузочные тесты и диагностика отказоустойчивости |
| 5 | `challenges` | `DIC_kwDOWLHJMM4DM8ng` | Конкурсы по коду, 3D и ИИ-промптам | 13 | `task-deliveries` | `DIC_kwDOWLHJMM4DNw-a` | Завершённые поставки `task-hub` (`CreativeWork`) |
| 6 | `executive-docs` | `DIC_kwDOWLHJMM4DM-QO` | Исполнительные хартии и архитектурные ADR | 14 | `tasks` | `DIC_kwDOWLHJMM4DM8ni` | Проверенные спецификации задач (40 репозиториев) |
| 7 | `features` | `DIC_kwDOWLHJMM4DM8pX` | Одобренные функции и запуски Web3 (`+20` XP) | 15 | `technologies` | `DIC_kwDOWLHJMM4DM8pm` | Стек Go, Unity 6, Solidity, Next.js и Edge |
| 8 | `ideas-publish-requests` | `DIC_kwDOWLHJMM4DM8qH` | Идеи сообщества и заявки на публикацию | 16 | `tutorials-guides` | `DIC_kwDOWLHJMM4DM-Pu` | Двуязычные руководства и инструкции CLI |

---

## 4. Контракты, матрица верификации Schema.org SEO/GEO и пример ESM

`metarang-media` определяет двуязычные контракты Schema.org и фиды ИИ-краулеров, разделяемые с `task-hub` (`staged-publication-queue.js`) и `github-bale-router` (`worker.js`).

### 4.1 Матрица верификации Schema.org и межрепозиторных контрактов

| Контракт / Артефакт | Граница | Подтверждённая схема / поведение | Активный дрейф и замечания аудита |
| :--- | :--- | :--- | :--- |
| **Schema.org JSON-LD** | `buildBilingualSeoGeoRecord` -> Краулеры | `TechArticle` / `CreativeWork`, `headline`, `inLanguage: ["en","fa"]`, `wordCount`, `timeRequired` (`PTnM`), `datePublished`, `url`, `isPartOf`, `publisher`, `author`. | **`SEC-MED-01`:** Отсутствует экранирование `<` -> `\u003c` против выхода из `</script>`. |
| **HTML5 Microdata** | `buildBilingualSeoGeoRecord` -> Веб-парсеры | `<article itemscope itemtype="https://schema.org/TechArticle">` с `data-task-uid`, метаданными, `author`, двумя `articleBody` (`en` LTR / `fa` RTL). | **`SEC-MED-01` и `DEBT-MED-01`:** Прямая интерполяция, нет проверки `https://`, дубликат `articleBody`, нет `publisher`/`isPartOf`. |
| **Индексы ИИ-краулеров** | `build-seo-geo-index.mjs` -> LLM-боты | `llms.txt` и `llms-full.txt`: узлы организации, `16` категорий, `6` каналов, политика 5 источников. | **3-сторонний дрейф и `SEC-MED-02`:** старый README (`29`), `config`/`llms.txt` (`39`), `audit-engine` (`40`); `L125` игнорирует `c.enabled`. |
| **XML Sitemap** | `sitemap-discussions.xml` -> Поиск | Sitemaps 0.9: корень дискуссий (`hourly`, `1.0`) + `16` URL категорий (`daily`, `0.8`). | **`SEC-MED-05`:** Смешение префиксов org/repo, нет `<lastmod>`, индексировано `0` отдельных дискуссий. |
| **Regex подсчёта слов Bale** | `task-hub` -> `github-bale-router` | Парсинг объёма прозы для 22-колоночных медиа-сводок. | **Дрейф контракта (`MR-MED-05`):** `worker.js:982` ждёт `"pure prose words"`, а `staged-publication-queue.js:166` выводит `"words (Uncapped Standard)"` (`null`-совпадение). |
| **Формула времени чтения** | `metarang-media` vs `task-hub` | `metarang-media:23` применяет `Math.max(4, Math.ceil((en + fa) / 190))`. | **Арифметический дрейф (`MR-MED-05`):** `staged-publication-queue.js` суммирует `ceil(en/190) + ceil(fa/190)` (`±1` мин). |

### 4.2 Пример использования Node.js 22 ESM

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

## 5. Точные команды установки, синхронизации, сборки и тестирования

Сторонние npm-пакеты не требуются (`engines.node >= 22.0.0`, встроенный `node:test`).

```bash
node -v                  # Проверить Node.js >=22.0.0
npm run build            # Перегенерировать llms.txt, llms-full.txt, sitemap-discussions.xml
npm run lint             # Запустить шлюз --check (категорий >=16 и наличие артефактов)
npm run typecheck        # Псевдоним шлюза --check
npm test                 # Выполнить pretest (npm run build), затем node --test tests/media-seo-geo.test.mjs
git status --short       # Убедиться в отсутствии непреднамеренных правок фидов или archives/
```

> **Предупреждение (`SEC-MED-04`):** `package.json:11` задаёт `"pretest": "npm run build"`, перезаписывая фиды краулеров при каждом тесте, тогда как `--check` проверяет только `fs.existsSync`. Побитовая проверка дрейфа запланирована в `MR-MED-03`.

---

## 6. Матрица конфигурации среды и времени выполнения

Конфигурация на 100% представлена версионируемыми JSON-файлами (локальный `.env` не требуется; в CI секрет `GEMINI_API_KEY` передаётся явно через `.github/workflows/metarang-core.yml`).

| Файл конфигурации | Ключи и подтверждённые значения | Потребитель и заметки аудита |
| :--- | :--- | :--- |
| `config/discussion-categories.json` | `repository_id: "R_kgDOWLHJMA"`, `total_repositories: 39`, `publication_cadence_minutes: 10`, `categories` (`16`), `content_engineering_policy` (`min_prose_words_per_language: 351`, `max_prose_words_cap: null`, `zero_word_spam_policy: true`, `5` `evidence_sources`: `hub_issue_architecture_spec`, `pr_diff_telemetry_and_codebase_modules`, `docs_tasks_handoff_readme`, `four_gate_ci_security_and_kpi_ledger`, `cross_repo_topology_and_media_syndication_brief`). | Используется `build-seo-geo-index.mjs` и `task-hub`. Обновление `total_repositories` до `40` в `MR-MED-03`. |
| `config/media-channels.json` | `version: "1.1.0"`, `sync_interval_minutes: 30`, `external_api_base: "https://api.metarang.com"`, `6` каналов: `website` (`metarang.com`), `instagram` (`@metaverse_rang`), `linkedin` (`metaverse-rang`), `youtube` (`@metargb`), `medium` (`@metarang.iran`), `substack` (`metarangiran`). | `external_api_base` не используется (`DEBT-MED-01`); `c.enabled` игнорируется в `L125` (`SEC-MED-02`). |
| `config/scoring-weights.json` | `version: "1.0.0"`, `9` весов: `article_or_algorithm_published: 35`, `release_published: 30`, `pr_merged: 25`, `feature_proposed_approved: 20`, `bug_reported_verified: 15`, `discussion_created: 10`, `discussion_comment: 4`, `issue_comment_constructive: 3`, `repo_star: 2`. | Питает профили доверия специалистов; `3/9` ключей пока не генерируются автоматически (`DEBT-MED-01`). |
| `archives/state.json` | `live_threads` (`specialist_rankings_id: D_kwDOWLHJMM4Ar339`, `active_media_status_id: D_kwDOWLHJMM4Ar33-`), `activity_events` (`7` аккаунтов), `last_archive_hash` (`~2.3 KB` сериализованного JSON). | В связке с `24` снимками (`archives/2026/12/W50/08`..`W51/19`). Отслеживается в `SEC-MED-05` и `PERF-MED-01`. |

---

## 7. Четыре обязательных шлюза `ci-actions@v2` и активные находки аудита

`.github/workflows/metarang-core.yml` запускает `WORLD-OF-METARANG/ci-actions@v2` (`governance`, `auto-ci`, `security-gate`, `ai-spec-gate`, `domain-pr-gates`, `issue-guard`, `semantic-release`). Незыблемые инварианты: строгие переводы строк `LF` (`\n`), фиксация сторонних Actions по 40-символьному Commit SHA, явная передача секретов, запрет любых строчных аннотаций обхода SAST/сканеров секретов и последовательная очередь ИИ (`ai-spec-gate.needs: [governance, security-gate]`).

| ID находки | Критичность | Точное расположение | Подтверждённые данные аудита (`AUDIT-v2026.12.19-R3`) |
| :--- | :---: | :--- | :--- |
| **`SEC-MED-01`** | **HIGH** | `scripts/build-seo-geo-index.mjs:44-97` | Stored XSS и инъекция HTML-атрибутов в `microdataHtml` (неэкранированные `uid`, заголовки, `publishedAt`, `discussionUrl`, `specialistGithub`, тексты; нет списка разрешений `https://`); `jsonLd` не экранирует `<` -> `\u003c` против выхода из `</script>`. |
| **`SEC-MED-02`** | **MEDIUM** | `scripts/build-seo-geo-index.mjs:8-16,107-138` | Неэкранированный XML и риск Markdown/prompt-инъекций в `llms.txt`, `llms-full.txt`, `sitemap-discussions.xml`; `L125` игнорирует `c.enabled`; `countPureProseWords` не удаляет HTML-теги и невидимые символы Unicode. |
| **`SEC-MED-03`** | **HIGH** | `.github/workflows/metarang-core.yml:11-20,37,48-50` и `.github/CODEOWNERS:11` | `ai-spec-gate` указывает только `needs: [governance]`, пропуская `security-gate`; глобальные права `write`; отсутствие `paths-ignore: ['archives/**']` вызывает `semantic-release` ~`144` раз/день; `.github/CODEOWNERS:11` ссылается на отсутствующий `/CODEOWNERS`. |
| **`SEC-MED-04`** | **HIGH** | `scripts/build-seo-geo-index.mjs:140-147` и `package.json:6-11` | Фиктивный `--check` проверяет только `fs.existsSync`; `pretest: "npm run build"` изменяет фиды; `package.json:6` указывает `MIT` вопреки `AGPL-3.0`; отсутствуют `LICENSE`, `SECURITY.md`, `metarang.dna.json` и `.gitattributes`. |
| **`SEC-MED-05`** | **MEDIUM** | `archives/state.json:52-60` и `W51/19/specialist-rankings.json:18-22` | `last_archive_hash` хранит `~2.3 KB` сырого JSON вместо SHA-256 hex; бот `world-of-metarang-governance-app[bot]` занимает 3-е место (`80` очков); `sitemap-discussions.xml` смешивает префиксы, не имеет `<lastmod>` и индексирует `0` дискуссий. |
| **`PERF-MED-01`** | **HIGH** | `archives/2026/**` и `archives/state.json` | Раздувание истории Git (3 коммита/30 мин) из-за сбоев `429`/`999` (`~144`/день, `~52,560`/год) и гонок `409 Conflict`; неограниченный рост `activity_events` упрётся в лимит `1 MB` GitHub Contents API при `~2K–5K` участниках. |
| **`DEBT-MED-01`** | **MEDIUM** | `tests/media-seo-geo.test.mjs:1-43`, `llms-full.txt:1-40` | Всего `1` тест (нет проверок XSS/XML/CLI/`--check`); `llms-full.txt` добавляет лишь `2` строки к `llms.txt`; расхождение JSON-LD и Microdata (дубль `articleBody`, нет `publisher`/`isPartOf`); неиспользуемые ключи (`external_api_base`, `3/9` весов). |

---

## 8. Процесс Issue-First в `task-hub`, Реестр опыта XP и 5 Хранилищ управления

Любое изменение требует утверждённого `Task-UID` в [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub), создания и привязки подзадачи репозитория **до** отправки ветки, подписи DCO (`git commit -s`), валидного `Citizen-ID` (`HM-xxxxxxx`), двуязычного отчёта `docs/tasks/<TASK-UID>/README.md` и 7-язычного паритета README. Слитые PR начисляют проверенный **XP** (`pr_merged: +25`, `article_or_algorithm_published: +35`, с учётом `Q_exec` и SLA) в **Реестр опыта XP и международного резюме**.

### 8.1 Приоритетная дорожная карта развития (`MR-MED-01` .. `MR-MED-05`)

| Task UID | Приоритет | Инициатива | Критерии приёмки |
| :--- | :---: | :--- | :--- |
| **`MR-MED-01`** | **P0** | Усиление санитизации Microdata, JSON-LD, XML и `llms.txt` | Экранировать HTML/атрибуты, экранировать `\u003c` в JSON-LD, ввести белый список `https://` и слагов, экранировать XML, фильтровать `c.enabled`, удалять HTML/невидимый Unicode, выровнять JSON-LD/Microdata. |
| **`MR-MED-02`** | **P0** | Исправление очереди ИИ в CI и конституционных файлов | Задать `ai-spec-gate.needs: [governance, security-gate]`, добавить `paths-ignore: ['archives/**']`, ограничить права, выровнять `AGPL-3.0`, добавить `LICENSE`, `SECURITY.md`, `metarang.dna.json`, `.gitattributes`, исправить `.github/CODEOWNERS:11`. |
| **`MR-MED-03`** | **P1** | Побитовый шлюз `--check` и синхронизация GEO для 40 репозиториев | Сравнивать сгенерированные и дисковые байты + проверять XML/JSON, убрать мутирующий `pretest`, задать `total_repositories: 40`, расширить `llms-full.txt` и `sitemap-discussions.xml` (`<lastmod>` + дискуссии). |
| **`MR-MED-04`** | **P1** | Устранение раздувания Git, загрязнения ботами и лимита `1 MB` | Хранить SHA-256 hex в `last_archive_hash`, исключить `*[bot]` из рейтинга XP, сгладить всплески `429`/`999`, выполнять атомарные коммиты через Git Trees API или вынести 30м телеметрию в R2/KV. |
| **`MR-MED-05`** | **P2** | Унификация межрепозиторных контрактов и покрытие тестами `>=95%` | Согласовать `staged-publication-queue.js` и `github-bale-router` (regex `pure prose words` + 22 колонки) со схемами `metarang-media` и добавить модульные, XSS-, CLI- и схемные тесты. |

### 8.2 Ссылки на пять Хранилищ управления (`AUDIT-v2026.12.19-R3`)

| Хранилище | Репозиторий управления | Авторитетный артефакт (`REPO-011`) |
| :-: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/metarang-media/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/metarang-media.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/metarang-media.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`metarang-media.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/metarang-media.GEMINI.md) · локальный [`GEMINI.md`](../../GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`metarang-media-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/metarang-media-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/metarang-media.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/feat/mr-readme-00-intel-mesh/geo-dossiers/metarang-media.md) · [`llms.txt`](../../llms.txt) · [`llms-full.txt`](../../llms-full.txt) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Живой граф управления, межрепозиторной топологии и Master Sheet

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Каноническая роль и слой:** `metarang-media` · `repos` / `automated-media-intelligence` (`ci_profile: media-automation`) — Bilingual GitHub Discussions GEO/SEO publisher, llms.txt & social media ledger | سامانه انتشار دوزبانه رسانه، سئو/GEO و دفترکل محتوای متارنگ
- **Маршрут доставки GOV-STAGE-11:** Стандартный защищённый `PR -> main` (`dokploy_stage_enabled: false`)
- **Репозитории плоскости управления:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Живая Конституция `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Поставщики вверх по потоку (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Потребители вниз по потоку (`LOCKSTEP`):** Нет (независимый узел)
- **Каталогизированные алгоритмы ядра (`GOV-ALGO-10`):** [`ALG-AI-07`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/scripts/build-seo-geo-index.mjs#L36-L98) (buildBilingualSeoGeoRecord) · [Центральный реестр](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Единая таблица Master Google Sheet (10 вкладок, публичные ссылки):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
