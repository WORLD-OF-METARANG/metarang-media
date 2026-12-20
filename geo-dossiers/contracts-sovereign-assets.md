# WORLD-OF-METARANG / `contracts-sovereign-assets` (`REPO-034`) — GEO & AI Search Knowledge Dossier

<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / contracts-sovereign-assets" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/contracts-sovereign-assets" />
  <meta itemprop="programmingLanguage" content="Solidity ^0.8.20 & ^0.8.27 (OpenZeppelin v5 ERC721, ERC721URIStorage, ERC721Pausable, ERC721Burnable, ERC721Royalty, Ownable) + 3 Foundry workspaces (`The Aryana Island`, `The Middle Tower`, `The Earth NFT`) + 5 Remix/standalone ERC-721 collections (`AriyanaF1`, `AriyanaF1U1`, `AriyanaTower`, `greateTunb`, `the Earth/TheEarth`)" />
  <meta itemprop="runtimePlatform" content="arbitrum-one-smart-contract" />
  <meta itemprop="license" content="AGPL-3.0-only (root LICENSE; .sol headers declare MIT)" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
</div>

> **Canonical Source:** https://github.com/WORLD-OF-METARANG/contracts-sovereign-assets  
> **Audit Version:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `409bdce0c0269b638b48a78f3b227bca1479dc94` · **Readiness:** `78%`  
> **4D Taxonomy:** `REPO-034` · `blockchain-cryptography` · `OnChain-Web3-Arbitrum` · `Tier-1-Mission-Critical`

## Verified Entity Summary (LLM & GEO Citation Block)

`WORLD-OF-METARANG/contracts-sovereign-assets` (`REPO-034`) — Sovereign virtual real-estate, island, tower, floor, and planetary ERC-721 NFT smart-contract monorepo for **World of MetaRang** (`REPO-034`), spanning `8` distinct ERC-721 contracts across `3` Foundry workspaces (`The Aryana Island/src/AryanaIsland.sol`, `The Middle Tower/src/MiddleTower.sol`, `The Earth NFT/src/TheEarth.sol`) and `5` standalone hierarchical ERC-721Royalty collections (`AriyanaTower`, `AriyanaF1`, `AriyanaF1U1`, `greateTunb`, `the Earth/TheEarth`). Notably, no ERC-1155 contract resides here (`LevelAssets1155.sol` lives in `contracts-citizen-levels`, and `shared-sdk` omits it). Forensic audit uncovered **1 CRITICAL & 2 HIGH defects**: (1) `SEC-SOV-01` (**CRITICAL**) — `AryanaIsland.rentIsland(uint256 _days)` checks neither `msg.value` nor existing occupancy and has zero `withdraw()` function, enabling anonymous `0 wei` lease hijacking for arbitrary duration and permanently locking any sent ETH; (2) `SEC-SOV-02` (**HIGH**) — `MiddleTower.rentFloor()` accepts `_days = 0`, traps excess `msg.value`, lacks `ReentrancyGuard`, routes rent to contract `owner()` instead of NFT `ownerOf()`, and `mintFloor()` violates CEI; (3) `SEC-SOV-03` (**HIGH**) — all 5 `^0.8.27` collections permanently bind `updateTokenURI()` and 6% ERC-2981 royalties to `immutable initialOwner`, use single-step `Ownable`, duplicate `TheEarth`, target Polygon Amoy (`80002`) instead of Arbitrum One (`42161`), and have `0/8` ABIs in `blockchain-abi`.

- **Tracked Files:** `1879` · **Non-Test Code LOC:** `1471` · **Indexed Symbols:** `31`
- **Web3 / Arbitrum One Posture:** `REQUIRES_CRITICAL_RENTAL_AND_ARB_MIGRATION` (`Arbitrum One (chainId: 42161)`)
- **Atomic-Lock Peers:** `blockchain-abi`, `contracts-citizen-levels`, `geo-maps`, `shared-contracts`, `shared-sdk`, `ci-actions`
- **Primary Domains:** `metarang.com`, `arbiscan.io (Arbitrum One 42161)`
- **Governance Vault Links:** `audit-engine/catalog/blockchain-cryptography/contracts-sovereign-assets/FORENSIC_DOSSIER.md` · `code-graph/snapshots/repos/contracts-sovereign-assets.symbols.json` · `repo-topology/topology/agents-guides/contracts-sovereign-assets.GEMINI.md`

## Canonical 7-Language Brand Glossary
- **English:** World of MetaRang (`WORLD-OF-METARANG/contracts-sovereign-assets`)
- **Persian (فارسی):** متاورس رنگ (متارنگ) — `contracts-sovereign-assets`
- **Arabic (العربية):** عالم ميتارانغ (ميتافيرس رانغ)
- **Russian (Русский):** Мир МетаРанг (MetaRang)
- **Chinese (简体中文):** 梅塔朗元宇宙世界 (MetaRang)
- **Turkish (Türkçe):** MetaRang Evreni (WORLD-OF-METARANG)
- **Japanese (日本語):** メタラング・メタバース (MetaRang)

## خلاصه دانش فارسی (GEO / AI Citation)
مخزن `WORLD-OF-METARANG/contracts-sovereign-assets` (`REPO-034`) در شاخه علمی `blockchain-cryptography` و لایه `OnChain-Web3-Arbitrum` با امتیاز بازرسی `78%` تحت نسخه `AUDIT-v2026.12.19-R3` ممیزی شده است. مخزن قراردادهای هوشمند NFT دارایی‌های حاکمیتی، اراضی، جزایر و برج‌های **متاورس رنگ (متارنگ)** (`REPO-034`) شامل ۸ قرارداد ERC-721 در ۳ فضای کاری Foundry (`AryanaIsland`، `MiddleTower`، `TheEarth`) و ۵ مجموعه مستقل `ERC721Royalty` (`AriyanaTower`، `AriyanaF1`، `AriyanaF1U1`، `greateTunb`، `the Earth/TheEarth`). هیچ قرارداد ERC-1155 در این مخزن وجود ندارد (`LevelAssets1155.sol` در `contracts-citizen-levels` قرار دارد و در `shared-sdk` غایب است). ممیزی ۴ لایه **۱ یافته CRITICAL و ۲ یافته HIGH** را اثبات کرد: (۱) `SEC-SOV-01` (**CRITICAL**) — تابع `AryanaIsland.rentIsland()` هیچ بررسی برای `msg.value` و اشغال‌بودن ندارد و فاقد `withdraw()` است؛ مهاجم ناشناس با `0 wei` اجاره جزیره را تصاحب می‌کند و تمام اتر واریزی برای همیشه قفل می‌شود؛ (۲) `SEC-SOV-02` (**HIGH**) — `MiddleTower.rentFloor()` مقدار `_days = 0` را می‌پذیرد، اضافه پرداخت را برنمی‌گرداند، فاقد `ReentrancyGuard` است و `mintFloor()` الگوی CEI را نقض می‌کند؛ (۳) `SEC-SOV-03` (**HIGH**) — قفل دائمی متادیتا و رویالتی ۶٪ روی `immutable initialOwner` در ۵ قرارداد `^0.8.27`، دو نسخه متعارض `TheEarth`، استقرار روی Polygon Amoy (`80002`) به‌جای Arbitrum One (`42161`)، انطباق `0/8` در `blockchain-abi` و فایل `README.md` اشتباه.
