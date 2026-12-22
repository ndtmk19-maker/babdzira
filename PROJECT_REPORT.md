# Bab Dzira & Coffee — Commercial Proposal & Technical Dossier

> **Creative Direction:** *Cinematic Web Experience × Algerian Heritage × Interactive Digital Menu*  
> **Location:** Boulevard Zighoud Youcef, Alger Centre 16000, Algeria (`36.7751995, 3.0617412` · Plus Code `Q3G6+3MH Alger`)  
> **Original Brand Identity Preserved:** Deep Algiers Harbor Navy (`#082B45`), Burnished Brass Gold (`#C9A84C`), Casbah Limestone Cream (`#F4EBDA`), and the official circular Bab Dzira medallion logo (`باب دزيرة كوفي`).

---

## 1. Authentic Business Findings vs. Owner Confirmation Checklist

### Verified Public Data Used
- **Official Logo & Visual System:** Retrieved from `https://babdzira.com/images/logo.jpg` (domed Casbah archway, coffee botanical stem, geometric zellij lattice, Mediterranean harbor waves, `theme-color="#082B45"`). Cropped cleanly to `public/images/babdzira-emblem.png` and preserved verbatim in `public/images/babdzira-logo.jpg`.
- **Complete Authentic Menu:** Extracted from `https://www.babdzira.net/menu` — **14 categories, 146 real products**, verified prices in Algerian Dinars (DA), **78 unique R2 product photographs**, and **29 real 3D `.glb` dessert scans** hosted on Cloudflare R2 with CORS enabled (`Access-Control-Allow-Origin: *`).
- **Address & Coordinates:** Boulevard Zighoud Youcef, Alger Centre 16000 — facing the Port of Algiers (`36.7751995, 3.0617412`). Note: the previous `babdzira.net/contact` map embed pointed to an offset latitude (`36.7372`); this build corrects it to the verified Google Maps pin (`36.7751995, 3.0617412`).
- **Delivery Platforms:** `Yassir` and `Temtem` (listed on `babdzira.net`).
- **Official Social Channels:**
  - Instagram: `@babdzira_coffee`
  - Facebook: `https://web.facebook.com/babdziracoffee/`
  - TikTok: `@babdzira_coffee_icecream`
  - YouTube: `@BabDziracoffeerestaurants`
- **Historical Context:** Bab Dzira (*Bab Al-Djazira*) was the fortified eastern maritime gate of the Casbah of Algiers opening onto the harbor before 1830. The modern waterfront promenade overlooking the port along Boulevard Zighoud Youcef carries that name today.

### Items Flagged for Owner Confirmation (Not Invented)
1. **Official Phone Number:** Listed as placeholder `+213 XXX XX XX XX` on `babdzira.net`.
2. **Official Email Address:** `babdzira.net/contact` encodes `babdziracoffealger@gmail.com` while the homepage encodes `contact@babdzira.dz`.
3. **Opening Hours Conflict Across Public Listings:**
   - `babdzira.net` (Home): `10:00 – 23:00`
   - `babdzira.net` (Contact): `09:00 – 01:00`
   - `babdzira.com` (public search snippet): `Sat–Thu 06:00 – 01:00 · Fri 15:30 – 01:00`
4. **Live Pricing & Savory Menu:** Verify current DA prices, confirm description copy on items like *Crêpe Chocolat Banane* (which repeats *"Crêpe nature classique."* on `babdzira.net/menu`), and confirm whether the savory line referenced on `babdzira.com` (pizzas, tacos, burgers, sandwiches) should be merged into the digital menu.
5. **Events & Live Music:** No verified public schedule exists online; the Events module is intentionally transparent and ready to enable once confirmed.
6. **Official Photography Shoot:** Replace the 5 conceptual art-direction images with high-resolution authentic interior, terrace, and signature photography.

---

## 2. GitHub Reference Repositories — Audit & Licensing

| Repository | Stack | License | Usage Decision |
| --- | --- | --- | --- |
| `rehan-devs/drip-and-garlic` | Next.js, GSAP, Motion | **MIT** | Inspected `menu-book-3d.tsx` & `item-showcase.tsx`; 3D presentation & interactive dish framing patterns adapted originally. |
| `Eslamraafat1/New-Restaurant` | Next.js, GSAP, Lenis, R3F | **MIT** | Inspected `Curtain.tsx` & `ScrollFx.tsx`; session-gated intro curtain, reduced-motion guard, RTL architecture, and staggered batching adapted cleanly. |
| `kemenGeek/Kemen-Coffee` | Vite, React, R3F, GSAP | Unspecified (All rights reserved) | Studied `Director.tsx` architecture only (zero code copied); informed our lazy-loaded Three.js chunk split. |
| `Moncito/but-first-coffee` | Next.js, GSAP, Lenis | Unspecified | Studied `CoffeeCanvas.tsx` (zero code copied); informed scroll-scrubbed pacing & mobile-lighter media budgets. |
| `risterz/ember-olive` | Vite, React, GSAP, Lenis | Unspecified | Studied Mediterranean art direction & section rhythm only. |
| `adrianhajdin/gsap_cocktails` | Vite, React, GSAP | Unspecified | Studied beverage spotlight carousel pacing only. |
| `Lokesh-Soft-Dev/luxe-luxury-restaurant` | Vite, React, GSAP, Lenis | Unspecified | Studied hospitality page architecture only. |
| `yaminshakil/coffee_shop` | Vite, React, R3F, GSAP | Unspecified | Studied dark-navy/gold contrast hierarchy only. |

---

## 3. REA Reverse Engineering Findings

Executed directly via the `rea` MCP server (`inspect_web_page`, `capture_web_screenshot`, `analyze_web_bundle`) against live headless Chromium CDP targets:

| Target | REA Evidence ID | Bundle Observations | Architectural Lesson Applied |
| --- | --- | --- | --- |
| `babdzira.net` | `ev_530e3e9a33e970e4ccc6cfdc27391c4d4c9d7d36759012027b18ab9a28fd3a61` | Static HTML + CSS + Cloudflare email protection; R2 CDN hosts real photos & `.glb` models | Keep all real R2 assets and fix map coordinates + UX hierarchy. |
| `ember-olive-6v6.pages.dev` | `ev_2c49f7f8a8be65d5e59ff8f4f6206b6936bfc0dfc5ff4d6a85d13be0556e13c5` | Single Vite bundle (`index-BfUnvcO_.js`, **495,163 B**) — no route/3D splitting | Avoid shipping heavy libraries in the critical path. |
| `gsap-cocktails.vercel.app` | `ev_61198341aae0b3ffb1ff4b56b07d07283c53552d269261b92493607c5670c206` | Single lean Vite bundle (`index-eN-zQzff.js`, **329,377 B**) | GSAP + Tailwind yields razor-fast startup for motion-rich sites. |
| `kemengeek.github.io/Kemen-Coffee/` | `ev_b27f5c11a6fd3afb2517e2a3214caeef69c1ac43a992b7ea512ce88b6b9f45c2` | Core shell (`452,887 B`) isolated from `WorldCanvas` chunk (**1,281,645 B**) | **Adopted:** isolate Three.js + `GLTFLoader` in a lazy chunk loaded only when opening 3D dish previews. |
| `but-first-coffee-three.vercel.app` | `ev_b7065337329187019aa6ee3a85b282db72b71d96187bfe58a9bbd4dec4621266` | 16 Next.js/Turbopack chunks (**767,874 B** total JS) | Keep initial shell lean and progressively hydrate rich media. |

*REA Limitation Documented:* Minified multi-hundred-KB scripts hit the default 30s per-script AST worker deadline inside `analyze_web_bundle`, while exact script manifests, byte budgets, and SHA-256 hashes were captured completely.

---

## 4. Visual Assets Transparency Ledger

| File | Classification | Purpose |
| --- | --- | --- |
| `public/images/babdzira-logo.jpg` | **Authentic Official Brand Asset** | Original full logo retrieved from `babdzira.com/images/logo.jpg`. |
| `public/images/babdzira-emblem.png` | **Authentic Official Brand Asset** | Clean circular transparent medallion cropped from the original logo. |
| `https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/*` | **Authentic Product Photography** | 78 unique product photos from `babdzira.net/menu`. |
| `https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/*.glb` | **Authentic 3D Dish Scans** | 29 real `.glb` dessert models rendered on demand via Three.js `GLTFLoader`. |
| `public/images/algiers-door-texture.jpg` | *Conceptual Art Direction* | Symmetrical Casbah door panels for the *Door of Algiers* intro. |
| `public/images/hero-algiers-bay.jpg` | *Conceptual Art Direction* | Golden-hour terrace overlooking the arcades & Port of Algiers. |
| `public/images/interior-casbah-lounge.jpg` | *Conceptual Art Direction* | Navy zellij & brass espresso bar mood study. |
| `public/images/signature-dzira-moment.jpg` | *Conceptual Art Direction* | Editorial still-life inspired by Cocktail Dzira & house crêpe. |
| `public/images/algiers-blue-hour.jpg` | *Conceptual Art Direction* | Twilight promenade atmosphere on Boulevard Zighoud Youcef. |

All conceptual images are labeled transparently in the UI (`Visuel conceptuel` / `تصور فني` / `Conceptual`).

---

## 5. Architecture & Key Capabilities

- **Signature Opening — *The Door of Algiers* (`src/components/DoorIntro.tsx`):** Symmetrical carved royal-navy cedarwood double doors split smoothly along the center seam in 3D CSS perspective (`perspective: 1800px`) revealing golden Mediterranean sunlight and the official Bab Dzira medallion. Includes Skip button, `sessionStorage` repeat-visit bypass, `prefers-reduced-motion` instant bypass, and Replay Door control in the footer.
- **Trilingual Native RTL (`src/data/i18n.ts`):** Instant FR / AR (full `dir="rtl"` mirroring + `Amiri` / `IBM Plex Sans Arabic`) / EN switching persisted in `localStorage`.
- **QR-Ready Interactive Digital Menu (`#/menu` — `src/components/MenuPage.tsx`):** Opens directly without the door intro for table QR scans. Includes instant search, category group filters, 14 category rails, **Signatures** filter, **3D Interactive** filter, and a printable scannable **QR Code Modal** (`src/components/QRCodeModal.tsx`).
- **On-Demand Real 3D Dish Viewer (`src/components/ModelViewerModal.tsx`):** Lazy-loaded Three.js `GLTFLoader` + `OrbitControls` studio stage with warm key light, navy rim light, brass plinth, loading progress, reset camera, and touch orbit.
- **CMS-Ready Data Layer (`src/data/menuData.ts`, `src/data/business.ts`, `src/data/galleryData.ts`):** Strongly typed JSON-like TypeScript modules ready to swap seamlessly for an admin API or headless CMS (such as the existing `babdzira.com` dashboard).
