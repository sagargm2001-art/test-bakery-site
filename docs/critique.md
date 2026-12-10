# Critique: hero variants (stage 7)

Client: `test-bakery` · Profile: `local-leadgen` · Branches: `hero-a`, `hero-b`, `hero-c`
Reviewed against: `docs/directions.md`, `clients/test-bakery/spec.json`, `.claude/skills/anti-slop`, `.claude/skills/perf-a11y`, `.agents/workingrules.md` budgets.

**How this was reviewed.** I reviewed from code only. There were no screenshots (no `npm install`, and the preview host was unreachable), no Lighthouse run and no axe run. CI reports that all three branches build. Contrast ratios below come from the token hex values (WCAG relative luminance). Layout claims at 360px come from the fluid token clamps at a 360px viewport. Anything marked **[visual]** needs `npm run shots` (360/768/1440) before Gate 1.

**Verdict rule.** The slop result is PASS when the score is under 30. The overall verdict is PASS only if the slop result passes and there are no budget failures (AA contrast, works at 360px, tap targets ≥ 44px, fonts and LCP).

| Variant | Slop score | Slop | Fit to direction / spec | Overall |
|---|---|---|---|---|
| A Butter Paper | 0 | PASS | yes (minor gaps) | **FIX** (AA contrast failure) |
| B Order Chit | 0 | PASS | partly | **FIX** (breaks at 360px; invented fact; CTA below the fold) |
| C Oven Light | 15 | PASS | partly | **FIX** (gradient-glow placeholder; overlap at 360px) |

---

## Issues shared by all three variants (fix these whichever variant wins)

1. **No sticky mobile WhatsApp bar.** The spec's `must_have` asks for a "Prominent WhatsApp order button on every page (sticky on mobile)". The shared rules in directions.md ask for "sticky mobile action bar (WhatsApp / Call / Directions, ≥48px)". `grep sticky` finds nothing in any branch. At minimum the hero stage should have a `position: sticky; bottom: 0` WhatsApp bar below 40rem. Call and Directions can stay TODO.
2. **Fonts load from the Google Fonts CDN as a render-blocking stylesheet.** This breaks the perf-a11y rule "self-hosted, subset, preload only the LCP font". The LCP element in every variant is currently the H1 text, so the third-party CSS round trip sits directly on LCP (budget 2.0s). `display=swap` without a size-adjusted fallback also risks CLS above 0.05. Locations: A `src/pages/index.astro:16-19`, B `src/pages/index.astro:9-11`, C `src/pages/index.astro:13-15`. Fix: self-host woff2 files (for example `@fontsource-variable/*`, with a one-line dependency reason), write an `@font-face` with `font-display: swap`, add a fallback `@font-face` using `size-adjust`/`ascent-override` against Georgia or system-ui, and `<link rel="preload">` the display face only.
3. **`/og.png` is referenced in `Base.astro:13` but missing from `public/`.** This is inherited from the template. It is harmless at this stage but must exist before ship.
4. **No business facts are invented in A or C.** The `wa.me` number is a TODO in every variant, so the CTA links are intentionally non-functional. That is correct for a dry run. In A the raw TODO number is not URL-encoded (`index.astro:8-10`), whereas C encodes it. This only matters until the real number replaces it.

---

## Variant A: Butter Paper (`hero-a`)

**Slop score: 0 / 100. Slop result: PASS. Overall: FIX (one AA contrast failure computed from the tokens).**

**Patterns found (rubric):** none.
- Display face: Fraunces, with SOFT 100 and WONK 1 set at `HeroSplit.astro:31`. This is not a default font.
- Composition: an asymmetric 1.15fr / 0.85fr split with an object that has a job (the price tag). It is not a centred stack.
- No gradient. The cards are limited to a placeholder block and the tag, which is a real object. No icons, no stock imagery, no buzzwords.
- Motion is one swing animation with a purpose.
- Residual risk (outside the rubric): the split-hero is the most common layout there is, and its distinctiveness rests on the tag and Fraunces. **[visual]** Confirm the wonky soft serif actually renders, and not Georgia.

**Fit: yes.**
- Mobile DOM order matches the direction: area line, H1, lede, CTA, then the photo with the tag.
- The placeholder is a flat biscuit-coloured block labelled TODO, as the direction asks.
- One jam-red CTA, plus a second one in the header.
- The counter tag has a punched hole but no string, so the "string-tied" detail is missing. The swing pivots at `1rem 0`, while the hole is vertically centred (`:37-38`), so it may look like it swings from a corner rather than the hole **[visual]**.

**Local conversion:**
- The header and hero CTAs are both 48px high (`index.astro:26`).
- By my calculation the hero CTA lands at about 450px on a 360×640 viewport. That is above 640, but it depends on headline length **[visual]**.
- At 360px the header holds the brand plus a "Order on WhatsApp" button in roughly 290 of the 312px available. That is tight **[visual]**.

**Perf/a11y:**
- Contrast passes: ink/bg 14.1, button text on accent 5.95, muted/bg 7.9, muted/surface 6.6. Focus ring accent/bg is 5.3.
- **Contrast fails: support/surface is 4.33** (see fix 1).
- Reduced motion is handled: the global rule plus `both` fill leaves the tag static at 0°. There is no image yet, so LCP is the H1.

### Top 3 fixes
1. **`src/components/sections/HeroSplit.astro:39`**: `.tag__label` uses curry-leaf `#4F6B3A` on biscuit `#EAD9BC`, which is **4.33:1**. The text is about 13–15px bold, so it counts as normal-size text, and the ratio is below AA 4.5. axe and Lighthouse will flag it as `color-contrast`, which puts the Accessibility ≥ 95 budget at risk. Fix: set `--color-support` in `src/styles/tokens.css:11` to `#435C2D`. That gives 5.4 on surface and 6.5 on bg, and the hue stays the same. Alternatively, set the label in `--color-ink`.
2. **`src/components/sections/HeroSplit.astro:19`**: `<div class="tag" aria-label="Today's batch">`. `aria-label` is prohibited on a generic `div` with no role (axe rule `aria-prohibited-attr`, serious). The visible text already says "Today's batch". Fix: remove the `aria-label`. If grouping is wanted, use `<aside class="tag" aria-label="Today's batch">` instead.
3. **`src/components/sections/Header.astro:6-8`**: the only persistent WhatsApp action scrolls away. Fix: below 40rem, make the header sticky (`position: sticky; top: 0; z-index: 10; background: var(--color-bg)`), or add a bottom bar containing the existing `.wa-btn` at full width. This is the spec's "sticky on mobile" requirement (see shared issue 1). After that, self-host and preload Fraunces (shared issue 2).

---

## Variant B: Order Chit (`hero-b`)

**Slop score: 0 / 100. Slop result: PASS. Overall: FIX (the slip breaks at 360px, an invented fact, and the CTA is below the fold on mobile).**

**Patterns found (rubric):** none.
- Bricolage Grotesque is set heavy, condensed (`font-stretch: 75%`) and uppercase. Kalam is used only for the filled-in lines.
- The hero is an object (a tilted order slip) whose stub is the CTA. The item picker changes state, which is motion with a job.
- Residual risk (outside the rubric): Bricolage combined with a hard 6px offset shadow (`HeroOrderChit.astro:56`) is a trending "neo-brutalist" look that is becoming a default of its own. The tilt, the stamp and Kalam carry the identity, so keep them.

**Fit: partly.**
- The concept is the most faithful of the three to the business goal: the WhatsApp message is the hero, and its prefill is structured (item, for whom, day). It degrades well without JavaScript, the item swap is announced with `aria-live`, and reduced motion is handled (`:68`).
- Gaps:
  - Mobile CTA position. The direction says "headline, slip (no tilt), stub CTA, all within 640px". In the DOM the kicker, H1, lede and **three pick buttons** all come before the slip. By my calculation the slip only starts at about 590px on a 360×640 viewport, so the stub CTA is well below the fold.
  - Marigold is the global `--color-bg` (`tokens.css:6`), and `global.css` paints `html` with that colour. The direction restricts marigold to "hero band and section dividers only". As things stand, every page body will be marigold. This must be split before the system is locked.
  - The header button reads "Order on WhatsApp" but links to `#chit-cta` (`index.astro:15`). The label promises WhatsApp, but the link only jumps down the page.

**Spec compliance:** **invented fact.** `fields.eggless: 'Yes'` (`HeroOrderChit.astro:9`) and the stamp "Eggless OK" (`:37`) both assert that the bakery offers eggless bakes. That fact is not in the spec, and the prefilled WhatsApp message sends it too (`:12`). The lede also implies that custom orders exist (`:20`).

**Perf/a11y:**
- Contrast passes: ink/marigold 9.3, paper on ink 16.6, red/paper 5.7, blue/paper 8.0.
- Focus ring: stamp-red on marigold is 3.2, which passes the 3:1 UI threshold only narrowly.
- Tap targets: picks 48px, stub 56px, header button 48px.
- The Bricolage request loads three full axes (opsz, wdth 75–100, wght 400–800), which is the heaviest font payload of the three variants. Subset it to wght 400 and 800 and wdth 75 and 100.

### Top 3 fixes
1. **`src/components/sections/HeroOrderChit.astro:59-60`**: at 360px the slip's content box is about 260px. `.chit-fields { padding-right: 6.5rem }` takes 104px of that, and the `7rem` dt column takes 112px. That leaves **about 44px for each handwritten `dd`**, so with `overflow-wrap: anywhere` the text breaks 2–3 letters per line. This fails the "works at 360px" budget **[visual]**. Fix: wrap these rules in `@media (min-width: 40rem)`. Below that, use `padding-right: 0` and `grid-template-columns: 1fr` so each dt sits above its dd. Also move the stamp (`:63`) so it overlaps only the title row.
2. **`src/components/sections/HeroOrderChit.astro:9`, `:37`, `:12`**: remove the invented eggless claim. Use `eggless: '{{TODO: eggless available? yes/no}}'`, and change the stamp text to `{{TODO: lead time}} DAYS NOTICE`. That alternative is already in the direction and does not assert a fact.
3. **`src/components/sections/HeroOrderChit.astro:17-41`**: get the stub CTA within 640px on mobile. Below 56rem, put the slip directly after the H1 and move the lede and `.chit-picks` after the slip: make `.chit-copy` `display: contents` and order the children with `order`, or move the picks markup below the slip. Also change the header link (`src/pages/index.astro:15`) to point at the real `wa.me` href, or make it the sticky bottom bar (shared issue 1).

---

## Variant C: Oven Light (`hero-c`)

**Slop score: 15 / 100. Slop result: PASS. Overall: FIX (a ban-list hit at Gate 1, and an overlap at 360px).**

**Patterns found (rubric):**
- **+15 generic gradient/blob hero.** `.hero__photo` (`HeroOvenLight.astro:23-30`) is two `radial-gradient` amber/brown glows over cocoa, which is exactly the "glowing blobs" item on the ban list. The direction asks for "a cocoa block with an amber TODO label" as the placeholder, and its own self-check says "no gradients". Until a real photo exists, this glow is what the client will judge at Gate 1. The `::after` linear scrim (`:31`) is legitimate once there is a photo, but it should not be shown on its own.
- Clean on the rest of the rubric: Gloock display face, a lower-left composition with a thin amber rule (not a centred stack), and one motion with a purpose (the warm-up). The headline "Baked small. Ordered on WhatsApp." is concrete and free of buzzwords.

**Fit: partly.**
- The composition, palette and type match the direction.
- The placeholder contradicts the direction (see the +15 hit above).
- The caption is hidden on mobile. The direction does not ask for that, but it is acceptable.
- The direction itself flags C as the variant that degrades fastest without low-key photography. That remains the main Gate 1 risk, and code review cannot judge it.

**Local conversion:**
- The hero is `100svh` on mobile with the body bottom-aligned. By my calculation the amber CTA sits at about 545–590px on a 360×640 viewport, so it is in view **[visual]**.
- The header CTA is an outline-only ghost button: its border is `--color-line` on cocoa at **1.9:1**. That is acceptable because the text (cream, 14.7) identifies it, but it is visually weak compared with A and B.

**Perf/a11y:**
- Contrast passes: cream/cocoa 14.7, flour/cocoa 8.8, cocoa on amber 8.4.
- **Caption over the glow:** my estimate for flour `#C9B391` on the blended glow near the top right is about 4.4. Towards the glow centre it drops to about 2.6. axe cannot measure text over gradients (it reports "needs review"), so check this **[visual]**.
- The warm-up animation is covered by the global reduced-motion rule.
- Hard-coded values break the token rule: `#5a2f17` (`:27`), `padding: 2px 8px` (`:32`), `padding: 0.75rem 1.5rem` (`:38`).
- The future LCP image comment (`:8`) suggests a raw `<img src="/hero.avif">`. Use the `astro:assets` `<Picture>` with AVIF/WebP, `widths`, `fetchpriority="high"` and `loading="eager"` instead.

### Top 3 fixes
1. **`src/components/sections/HeroOvenLight.astro:25-28`**: replace the radial-gradient glow with the directed placeholder, `background: var(--color-bg)` (a flat cocoa block). Keep the amber `.hero__todo` label as the only colour, and drop the `::after` scrim (`:31`) until a real photo is in. This removes the +15 ban-list hit and the caption contrast risk at the same time.
2. **`src/components/sections/HeroOvenLight.astro:32-33`**: `.hero__todo` and `.hero__caption` use `top: var(--space-xl)`, which is 48px at 360px. The header is absolutely positioned (`src/pages/index.astro:18`) and about 80px tall. At 360px the TODO label sits on top of the brand link, and at 1440px the caption touches the header CTA **[visual]**. Fix: `top: calc(var(--space-xl) + var(--space-l) + 3rem)`, or move both into normal flow below the header.
3. **`src/pages/index.astro:21`**: the header CTA is a ghost button with a 1.9:1 border and the same label as the hero CTA. Fix: give it the amber fill (`bg-accent text-accent-ink`) so the primary action is unmistakable while the hero CTA is offscreen. Then add the sticky mobile bar (shared issue 1). Also move `#5a2f17` and the hard-coded paddings into tokens.

---

## Needs visual confirmation (run `npm run shots` and `npm run qa` before Gate 1)
- A: the header fits at 360px; the tag text wraps cleanly over the placeholder; Fraunces SOFT/WONK renders; the swing pivot reads as hanging from the hole; the CTA is above 640px.
- B: the `dd` squeeze at 360px (expected to be broken); the stamp overlapping the slip title; the tilt at 768px; where the stub CTA lands.
- C: the TODO label and caption overlapping the header; caption contrast over the glow (moot if fix 1 is applied); the CTA in view at 360×640.
- All: Lighthouse mobile scores, LCP and CLS with CDN fonts; axe `color-contrast` (A) and `aria-prohibited-attr` (A).
