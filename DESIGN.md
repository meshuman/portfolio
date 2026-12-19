# Design system

One system for every page. Build new pages from these pieces; do not add one-off styles.

## Principles
1. **Quiet.** Few elements, generous space, one accent colour. Nothing decorative that carries no information.
2. **One scale.** Type, spacing and corners come from tokens in `src/styles/global.css`.
3. **Real content.** Real photos, logos and data. No stock filler, no highlighter marks, no underline effects.

## Tokens
- Colour: prussian blue `#14213d` (ink, dark bands), orange `#fca311` (buttons, markers only), alabaster `#e5e5e5` (hairlines), white, soft grey `#f6f6f6` (alternate bands). Text-safe orange `--accent-2` for small labels.
- Type: Poppins 600 for headings, Work Sans for body. Scale: H1 clamp 2–3rem, H2 `clamp(1.9rem, 3.3vw, 2.7rem)`, body 16px / 1.7, eyebrow `.7rem` tracked caps.
- Space: sections use `--space-section` (80–148px). Heading to content is always `--space-head` (40–64px).
- Shape: 4px corners (`--radius`), 1px hairlines, circles for portraits. Shadows only on the floating nav and framed visuals.
- Motion: `--ease`, 0.9s fade-up on `.reveal` blocks, 0.25–0.35s hovers. All respects reduced motion.

## Section pattern
```
<section class="section [section--soft | band band--navy]">
  <div class="wrap reveal">
    <div class="head-row"><div><span class="eyebrow">Label</span><h2>Title</h2></div><a class="arrow-link">All</a></div>
    ...content (rows, .grid-3 cards, .logos, split layouts)
  </div>
</section>
```
Alternate white, soft grey and navy bands. Never two bands of the same tone in a row.

## Components
`.btn` (orange, one per view) with a text `.arrow-link` as the secondary action; `.rows/.row` editorial lists; `.work` cards (grey images, colour on hover); `.logos` client grid; `.stats` strip; `.area-visual` framed panels (screenshots carry their own disclaimer baked in); `CtaBand` closes every page.
