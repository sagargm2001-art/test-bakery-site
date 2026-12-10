# Art directions

Written by the art-director (stage 5). Format: factory `art-direction` skill. Core skills applied: `anti-slop`, `perf-a11y`.
Dry run: every business fact we lack is `{{TODO: …}}`. Nothing below asserts the bakery's history, products, prices or location.

## The client's world (research, kept short)

- **Pune's bakery heritage is a strong local visual memory.** Old Camp-area and old-city bakeries date to the 1850s–1960s: Roat Bakers (1857), Royal (1914), Persian (1921), Husseny and Ramsar (1932), Kayani (1955). Their signature bakes are butter/twisted khari, Shrewsbury biscuits, mawa cake, plum cake, cream rolls, nankhatai, brun and Irani naan, sometimes from wood-fired ovens. They are known for queues, glass counter cabinets, paper bags and tins. ([Punekar News](https://www.punekarnews.in/?p=237910), [Outlook Traveller](https://www.outlooktraveller.com/experiences/food-and-drink/five-old-bakeries-in-pune-you-must-visit), [Parsi Khabar](https://parsikhabar.net/food/the-scent-of-a-loaf-kayani-bakery-pune/16234))
- **How people order today:** Pune home bakers mostly send people to Instagram ("ORDER HERE" goes to a profile) plus a phone number. Many need 2–3 days' notice for custom cakes. They talk about occasions (birthdays, festivals, dessert boxes) and dietary options (eggless, vegan, sugar-free). ([LBB Pune](https://lbb.in/pune/best-home-bakers-in-pune))
- **Our client's goal:** WhatsApp orders. The customer's question is "can I get *this*, for *that day*, and how do I ask?", so the order message itself is part of the design.

### What every competitor looks like (we avoid this)
1. **Instagram home-baker look:** pastel pink/mint, ombre, script logotype, fondant theme cakes in a square grid, "DM to order". Pretty, but you can't tell one from another.
2. **Aggregator/listing look** (IndiaMART, Zomato, Swiggy pages): white product grid, red/orange UI, stock cake photos, prices in boxes. Nothing feels handmade.
3. **Heritage-shop look:** no real site. The identity lives in the shop board and the queue. It is authentic, but you can't borrow it: we must not imply heritage the client doesn't have.

Seeds used: `workshop-craft` (warm, tactile, local, honest), `editorial-warm`, `civic-modern`. All are bent, none used as-is. Knowledge cards: none of the profile's `card_tags` match a card. `anthropic-frontend-design` (tag art-direction, verdict try) was read as inspiration only. Moodboard: empty.

---

## Direction A: Butter Paper

Idea: **Pune's glass bakery counter × today's small batch.** The warmth and ritual of the old Camp counter, at the scale of one baker's tray. We take the look of the counter, not a claim of heritage.
Mood: buttery, honest, unhurried, neighbourly
Type: display **Fraunces** (variable; SOFT 100, WONK on, opsz high for headlines: a soft, slightly wonky, "baked" serif) / body **Atkinson Hyperlegible Next** (very readable on cheap Android screens; strong numerals for prices) / fallback `Georgia, "Times New Roman", serif` and `system-ui, sans-serif`
Palette: bg `#F6EEDC` butter paper · surface `#EAD9BC` biscuit (counter shelves, tags) · ink `#2B1D14` burnt crust · accent `#A8401F` jam-tart red (CTA fill with `#FFFBF3` text, links) · support `#4F6B3A` curry-leaf green (eggless/veg markers, small labels)
AA: ink/bg 14.1 · ink/surface 11.8 · `#FFFBF3` on accent 5.95 · accent/bg 5.3 · support/bg 5.2
Hero composition: `hero-split-cta`, bent. On the left, a stacked Fraunces headline at a big scale jump ({{TODO: headline from copywriter, e.g. about what's baking this week}}), with the neighbourhood line ({{TODO: area, Pune}}) and one "Order on WhatsApp" button. On the right, one tall, tightly cropped photo of a single bake on crinkled butter paper. Over it sits an HTML "counter tag" (string-tied price-tag shape, surface colour) reading "Today's batch: {{TODO: item}} · ₹{{TODO}}". On mobile: headline, then CTA, then photo with tag. The CTA stays above 640px.
Motion: the counter tag swings once on load (≈600ms, small rotate around its string point), as if just hung. Hover on menu items lifts a tag. Nothing else moves. Reduced motion: the tag is static.
Imagery: {{TODO: real client photos}}, shot top-down or 3/4 on butter paper or a steel tray in warm daylight. Crop tightly to crust texture. Placeholders are flat biscuit-colour blocks labelled TODO, never stock cakes.
Why this client: Pune customers already trust a bakery that looks like a counter: you see the bake and the price, then ask for it. A small handmade bakery gets that warmth without pastel Instagram clichés, and a menu with price tags maps straight onto WhatsApp orders.
Fingerprint: `{"font_pair":["Fraunces","Atkinson Hyperlegible Next"],"palette_family":"warm-neutral+jam-red","hero_layout":"hero-split-cta","section_order":["hero-split-cta","trust-strip","services-grid-irregular","process-steps","location-map-hours","faq-accordion","contact-whatsapp-band"]}`

---

## Direction B: Order Chit

Idea: **handwritten order chit × rubber-stamp clarity.** The WhatsApp message is the hero. The site shows the order slip you'd hand across the counter, already half filled in.
Mood: cheerful, direct, festive, hands-on
Type: display + body **Bricolage Grotesque** (variable width/weight; set condensed and heavy for stamped headlines, regular at opsz 12–14 for body) / accent **Kalam** (Indian handwriting face, Latin + Devanagari; used only for "filled-in" text on the chit and price notes, never paragraphs) / fallback `"Arial Narrow", system-ui, sans-serif` and `"Comic Neue", cursive`. Bonus: Kalam's Devanagari is ready if Marathi is added later.
Palette: bg `#F2B33D` marigold (hero band and section dividers only) · surface `#FFFAF0` chit paper (the slip, menu, body sections) · ink `#1E1A16` carbon (text, primary CTA fill with surface text) · accent `#B8321F` stamp red (rubber-stamp marks such as "EGGLESS OK" or "{{TODO: lead time}} DAYS NOTICE" on paper only) · support `#2F4F7A` carbon-copy blue (handwritten fill-ins only; flat, never a gradient)
AA: ink/marigold 9.3 · ink/paper 16.6 · paper on ink button 16.6 · red/paper 5.7 · blue/paper 8.0. Stamp red on marigold is 3.2, so it is allowed only as a large (≥24px bold) graphic, never for body text.
Hero composition: new pattern `hero-order-chit`, an object hero derived from `hero-split-cta`. A full marigold band holds a cream paper order slip at a −3° tilt, taking ~60% of the width on desktop. Printed fields (Item / For whom / Which day / Eggless?) are filled in Kalam with prefilled examples ({{TODO: item}}). One stamp-red rubber stamp overlaps the slip's corner. The heavy condensed Bricolage headline sits beside or above the slip, breaking its edge. The CTA "Send this order on WhatsApp" is the slip's tear-off stub. It opens `wa.me` with the slip's lines as the URL-encoded prefilled text. Mobile: headline, slip (no tilt), stub CTA, all within 640px.
Motion: on load the stamp "thunks" down once (scale 1.15 to 1, 180ms, slight overshoot). Choosing a menu item rewrites the slip's handwritten line (a state change with a job). Reduced motion: the stamp is static and the text swaps instantly.
Imagery: product photos sit small, as "stapled" polaroid-free rectangles on the chit or menu, at {{TODO: real photos}}. The typography and the slip carry the page, so it still works if the client has few good photos.
Why this client: the business goal is literally "a WhatsApp message with an order in it". This direction makes that message the hero and pre-structures it, so orders arrive with item, date and occasion. Marigold ties it to Pune festivals and gifting without pastel-pink or saffron-gradient clichés.
Fingerprint: `{"font_pair":["Bricolage Grotesque","Kalam"],"palette_family":"marigold+carbon","hero_layout":"hero-order-chit","section_order":["hero-order-chit","process-steps","services-grid-irregular","trust-strip","faq-accordion","location-map-hours","contact-whatsapp-band"]}`

---

## Direction C: Oven Light

Idea: **the dark of a bakery at 5 a.m. × the glow of crust coming out of the oven.** Warm comes from light here, not from beige.
Mood: glowing, intimate, sensory, gift-worthy
Type: display **Gloock** (high-contrast serif with dark, inky joins; looks like a confectioner's label set big) / body **Instrument Sans** (clean, slightly narrow, good on dark grounds) / fallback `"Didot", Georgia, serif` and `system-ui, sans-serif`
Palette: bg `#22150F` dark cocoa · surface `#3A2519` oven brick (menu panels, chips) · ink `#F5E8D4` cream · accent `#EFA23A` ember amber (CTA fill with cocoa text, price numerals, focus rings) · support `#C9B391` flour dust (secondary text, rules)
AA: cream/cocoa 14.7 · cream/brick 11.9 · cocoa on amber 8.4 · amber/cocoa 8.4 · flour/cocoa 8.8 · flour/brick 7.1
Hero composition: new pattern `hero-fullbleed-photo`. One full-bleed macro photo (a crust crackle, a tray edge, sugar catching light) lit from one side, so the dark of the frame merges into the cocoa ground. The Gloock headline sits in the dark lower-left third at a large size, with a thin amber rule and the CTA beneath. Top-right is a small caption in the editorial-warm manner: "{{TODO: item}}, baked {{TODO: day/time if true}}". Mobile: 4:5 photo crop with the headline overlaid on its dark area, and the CTA in view at 360×640. The photo is the LCP: AVIF, `fetchpriority="high"`, sized.
Motion: a single slow "warm-up" on the hero photo (brightness 0.85 to 1 over 1.2s, like an oven light switching on). Price numerals in amber tick in when the menu loads. Reduced motion: no warm-up, final state shown.
Imagery: needs good photography: low-key, single warm light source, dark backgrounds, real bakes only ({{TODO: photo shoot or client photos}}). Placeholder is a cocoa block with an amber TODO label. Risk: if the client cannot supply low-key photos, this direction degrades fastest, so we flag it for Gate 1.
Why this client: birthday and festival gifting is a big part of the audience. This direction makes a small bakery's cakes and boxes look gift-worthy and special, and it stands apart from both the pastel home-baker grid and white aggregator listings. Warmth is literal, from oven light, which matches "baked with care".
Fingerprint: `{"font_pair":["Gloock","Instrument Sans"],"palette_family":"dark-cocoa+ember-amber","hero_layout":"hero-fullbleed-photo","section_order":["hero-fullbleed-photo","services-grid-irregular","trust-strip","process-steps","location-map-hours","contact-whatsapp-band","faq-accordion"]}`

---

## Distinctness and uniqueness

| | Type pairing | Palette family | Hero composition |
|---|---|---|---|
| A Butter Paper | soft serif + hyperlegible sans | light warm-neutral + jam red | split: headline / photo with counter tag |
| B Order Chit | condensed grotesk + Indian handwriting | saffron-marigold + carbon | object: tilted order slip, CTA is the stub |
| C Oven Light | high-contrast serif + narrow sans | dark cocoa + ember amber | full-bleed low-key photo, type in the dark |

- `scripts/fingerprint_check.py` returns **unique** (exit 0) for A, B and C. Note: `registry/shipped.json` is currently empty, so the check is trivially passed. Pairwise, the three share no font, palette family or hero layout; only the section set overlaps (≈0.1 similarity).
- Shared across all three, per profile: sticky mobile action bar (WhatsApp / Call / Directions, ≥48px), `LocalBusiness` JSON-LD, landmark directions + hours ({{TODO}}), ≤2 font families, `font-display: swap`, display face preloaded only.
- Menu in all three uses `services-grid-irregular` renamed for food: 1–2 hero items large, the rest as a list with prices. Never an equal 3-card row. Each item has its own WhatsApp prefill.
- Anti-slop self-check: no gradients, no Inter/Roboto/Poppins display, no centred-stack hero, no stock imagery, no pastel home-baker look. Estimated score < 15 for each direction.
