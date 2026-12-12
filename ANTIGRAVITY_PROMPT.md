# ANTIGRAVITY BUILD SPEC — 01: ZING! SPARKLING BOTANICAL SODA

## Target Stack & Hydrogen-Safe Constraints
- Build a standalone Vite + React + Tailwind CSS (or single-file HTML/CSS/JS if preferred by your runner) storefront landing page in `01-zing-soda/`.
- **CRITICAL:** Keep the architecture clean, modular, and deterministic. Do NOT use dark mode, purple gradients, or generic SaaS cards. Every button, flavor pill, and cart action must work cleanly without external backend dependencies.
- Load Google Fonts: `Anton` (400) for display headlines and `Plus Jakarta Sans` (500, 700, 800) for UI/body.

## Visual Reference & Assets (`/public/assets/`)
- **Visual Design Reference:** `/public/assets/hero-keyframe-ref.jpg` (match the exact color blocking, thick `2.5px solid #111111` ink outlines with hard `4px 4px 0 #111111` offset shadows, and playful pop-art editorial energy).
- **Transparent Parallax Layers (Generate these 4 RGBA PNGs in Antigravity if not yet in `/public/assets/`):**
  1. `can-yuzu.png` — Frosted ZING! Yuzu can isolated on transparent background.
  2. `can-blood-orange.png` — Frosted ZING! Blood Orange can isolated on transparent background.
  3. `can-peach.png` — Frosted ZING! Wild Peach can isolated on transparent background.
  4. `citrus-splash-layer.png` — Sparkling orange liquid splash, citrus slices, leaves, and ice cubes isolated on transparent background.

## Color Tokens
- Primary Tangerine Background: `#FF4D1C`
- Secondary Cream Background: `#FFF9ED`
- Sticker Yellow Accent: `#FFD43B`
- Ink Black Border & Shadow: `#111111`

## Page Sections & Interactive Mechanics
1. **Top Floating Pill Navbar:** Full-width cream pill (`border: 2.5px solid #111111`, `box-shadow: 0 5px 0 #111111`), bold italic `ZING!` wordmark on left, `FLAVORS / FIND US / ABOUT / JOURNAL` center, and yellow pill CTA `ORDER A 12-PACK` right.
2. **2.5D Pop-Out Hero Stage (`100vh`):**
   - Left 55% on `#FF4D1C`: Massive stacked `Anton` headline `CRISP. LOUD. CITRUS.` (`clamp(4.5rem, 8.5vw, 8.5rem)`, line-height `0.92`, cream drop-offset shadow), concise subcopy (`Botanical sparkling soda made with real cold-pressed citrus, wild herbs & loud fizz. Zero junk.`), interactive flavor switcher pills (`[YUZU]`, `[BLOOD ORANGE]`, `[PEACH]`), and yellow `EXPLORE THE PACK →` CTA button + `35 CALORIES • NO ADDED SUGAR` badge.
   - Right 45% sweeping cream wave (`#FFF9ED`): Layered 2.5D product stack with `citrus-splash-layer.png` moving at `0.35x` scroll/mouse parallax behind the active tilted soda can (`can-yuzu.png` / `can-blood-orange.png` / `can-peach.png`) moving at `0.75x` parallax with subtle 3D mouse tilt. Clicking `[YUZU]`, `[BLOOD ORANGE]`, or `[PEACH]` smoothly crossfades and spring-rotates the active can and updates the accent tint.
3. **Flavor Lineup & 12-Pack Builder Section:** Clean cream `#FFF9ED` grid with 3 pop-art flavor cards (Yuzu, Blood Orange, Wild Peach) using hard ink borders, nutrition/ingredient callouts, and an interactive **Build Your 12-Pack** mixer wired to a slide-out Cart drawer.
4. **Crisp Botanical Ingredients Strip:** Bold horizontal marquee ticker (`100% REAL COLD-PRESSED CITRUS • ZERO ARTIFICIAL SWEETENERS • LOUD FIZZ`) and 3 crisp editorial columns detailing Yuzu Peel, Blood Orange Juice, and Wild Herbs.
