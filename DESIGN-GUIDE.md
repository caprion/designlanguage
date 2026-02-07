# Design Guide — Indian Earth

> A personal design language to make every project feel intentional, authored, and visually consistent — without the "AI-generated UI" look.

---

## Why This Exists

Most AI-assisted projects default to the same visual language: Tailwind's default purple/blue/slate, Inter font, and generic shadows. The result? Every tool, blog, and dashboard looks like it came from the same template.

This guide defines a deliberate design language you can feed to any AI agent, use in any project, and maintain across your entire portfolio.

---

## Quick Start

### Option A: CSS Custom Properties (any project)

```html
<head>
  <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="design-tokens.css">
</head>
```

### Option B: Tailwind Preset

```js
// tailwind.config.js
const designPreset = require('./tailwind.preset.js');

module.exports = {
  presets: [designPreset],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
}
```

---

## Color Palette: Indian Earth

The palette draws from natural materials — sandstone, terracotta, aged wood, forest canopy. No color here exists in Tailwind's default palette.

### Light Mode

| Role | Hex | Usage |
|---|---|---|
| **Background** | `#faf6f0` | Page background — warm cotton paper |
| **Background Alt** | `#f5efe5` | Section backgrounds, alternating rows |
| **Surface** | `#ffffff` | Cards, elevated content |
| **Border** | `#ede4d5` | Default borders, dividers |
| **Border Strong** | `#d4c5a9` | Emphasized borders, blockquote accents |
| **Text** | `#3d2b1f` | Primary body text — deep earth brown |
| **Text Secondary** | `#6b5443` | Descriptions, secondary content |
| **Text Muted** | `#8b7560` | Metadata, timestamps, captions |
| **Text Faint** | `#b5a48e` | Placeholders, disabled states |
| **Accent** | `#c2452d` | Links, CTAs, key actions — terracotta red |
| **Accent Hover** | `#a83a26` | Accent on hover |
| **Secondary** | `#1a5c4c` | Success states, secondary actions — forest green |
| **Tertiary** | `#c4a67d` | Warm sand, subtle highlights |

### Dark Mode

Dark mode inverts without losing warmth — deep chocolate/espresso tones instead of blue-gray slate.

| Role | Hex |
|---|---|
| **Background** | `#1a120c` |
| **Surface** | `#2a1f17` |
| **Border** | `#3d2b1f` |
| **Text** | `#ede4d5` |
| **Accent** | `#e06b55` |
| **Secondary** | `#3d9e82` |

### Color Rules

1. **No Tailwind default colors.** Never use `blue-500`, `slate-700`, `purple-600`, etc. Every color comes from the tokens.
2. **Accent is rare.** Terracotta is for links and primary actions only. Most of the UI is earth neutrals.
3. **Dark mode stays warm.** Use chocolate/espresso tones, never cold slate or zinc.
4. **Semantic colors reuse the palette.** Success = forest green. Error = terracotta. Warning = dark goldenrod (`#b8860b`).

---

## Typography

### Font Stack

| Role | Font | Fallbacks |
|---|---|---|
| **Headings** | Libre Baskerville | Georgia, Times New Roman, serif |
| **Body** | IBM Plex Sans | Segoe UI, system-ui, sans-serif |
| **Code** | IBM Plex Mono | Consolas, Courier New, monospace |

### Why These Fonts

- **Libre Baskerville** is a well-hinted, screen-optimized Baskerville. It has the editorial gravitas of fs.blog's serif headings without being overused like Playfair Display or Crimson Pro.
- **IBM Plex Sans** is distinctive — designed by Mike Abbink for IBM's rebrand. It's geometric but warm, with subtle humanist details. It's NOT a default in any AI template.
- Together, they say *"someone chose this deliberately"* rather than *"an AI picked the first Google Font result."*

### Type Scale

```
xs:    0.75rem  (12px)  — Fine print, legal
sm:    0.875rem (14px)  — Captions, metadata, timestamps
base:  1rem     (16px)  — Body text
lg:    1.125rem (18px)  — Lead paragraphs
xl:    1.25rem  (20px)  — H4, subheadings
2xl:   1.5rem   (24px)  — H3
3xl:   1.875rem (30px)  — H2
4xl:   2.25rem  (36px)  — H1
5xl:   3rem     (48px)  — Hero headings
```

### Typography Rules

1. **Headings are always serif** (Libre Baskerville), normal weight (400). Bold serif is for emphasis, not default.
2. **Body is always sans** (IBM Plex Sans) at weight 400, with `line-height: 1.6-1.75` for readability.
3. **Section labels** use sans, uppercase, `letter-spacing: 0.1em`, `font-size: 0.7rem`, in muted color.
4. **Max reading width is 680px.** Never let body text span wider — it kills readability.
5. **Blockquotes use serif italic.** Attribution below in sans, muted.

---

## Spacing

Based on a **4px grid** (0.25rem increments):

```
4px   (0.25rem)  — space-1  — Inline padding: code, tags
8px   (0.5rem)   — space-2  — Tight gaps: icon to text
12px  (0.75rem)  — space-3  — Input padding
16px  (1rem)     — space-4  — Default paragraph margin
20px  (1.25rem)  — space-5  — Blockquote padding-left
24px  (1.5rem)   — space-6  — Card padding, grid gap
32px  (2rem)     — space-8  — Section padding (small)
40px  (2.5rem)   — space-10 — Between elements in a section
48px  (3rem)     — space-12 — Section inner padding
64px  (4rem)     — space-16 — Major section breaks
80px  (5rem)     — space-20 — Hero padding
```

### Spacing Rule

More whitespace is almost always better. When in doubt, add more vertical space. Let content breathe.

---

## Components

### Navigation
- Text-only brand mark (e.g., `yourname` or `yourbrand`)
- Understated links, underline on active/hover
- No colored backgrounds — use transparent with blur backdrop
- Height: 56px

### Article Cards
- No images by default (content-led)
- Serif title, sans excerpt
- Metadata: uppercase, extra-small, wide letter-spacing, muted color
- Border, not shadow. Shadow only on hover.
- Radius: `8px`

### Buttons
Three tiers (use sparingly):
1. **Primary** — Solid dark earth (`#3d2b1f`), light text. Rare. One per view.
2. **Secondary** — Bordered, transparent background. Most common.
3. **Ghost** — Text link with underline and arrow. For "Learn more →" type actions.

### Blockquotes
- Left border: 3px, terracotta (`#c2452d`)
- Quote text: serif, italic
- Attribution: sans, small, muted

### Tags/Badges
- Pill-shaped (border-radius: full)
- Bordered, no fill
- Uppercase, extra-small, wide tracking
- Never compete with content for attention

### Cards
- Background: `var(--color-surface)` (white)
- Border: 1px `var(--color-border)`
- Radius: `var(--radius-lg)` (8px)
- Shadow: none default, `var(--shadow-sm)` on hover
- Padding: `var(--space-6)` (1.5rem)

---

## Shadows

Shadows use warm-toned rgba (earth brown) instead of cold black:

```css
--shadow-sm:  0 1px 2px rgba(61, 43, 31, 0.04);   /* Subtle lift        */
--shadow-md:  0 2px 8px rgba(61, 43, 31, 0.06);   /* Cards on hover     */
--shadow-lg:  0 4px 16px rgba(61, 43, 31, 0.08);  /* Modals, dropdowns  */
--shadow-xl:  0 8px 32px rgba(61, 43, 31, 0.10);  /* Dialogs            */
```

---

## Border Radii

```
4px  — Tags, inline code, small badges
6px  — Buttons, inputs, form elements
8px  — Cards, content blocks
12px — Modals, large containers
full — Pills, avatar circles
```

---

## Do's and Don'ts

### Do
- Use generous whitespace — let content breathe
- Lead with typography, not color
- Keep accent colors rare and purposeful
- Make dark mode warm (chocolate, not slate)
- Use serif for headings, sans for everything else
- Keep max reading width at 680px

### Don't
- Use Tailwind default color names (`blue-500`, `slate-700`, `purple-600`)
- Use cold grays for backgrounds or text
- Use terracotta/red for primary action buttons — use forest green instead
- Add images to article cards unless the content demands it
- Use more than one accent color per view
- Use `Inter`, `Crimson Pro`, or `Segoe UI` as primary heading fonts — they're AI-template red flags

---

## AI Tells — What to Audit

These are signals that mark a UI as AI-generated. Scan for and remove them in every project.

| Signal | What to scan for | Fix |
|--------|-----------------|-----|
| **Emoji soup** | `🚀🎉✨💡📚🧠🔄🤖⚡🙏` in headings, buttons, nav, section titles | Remove entirely or replace with a single subtle CSS/SVG icon |
| **Exclamation overload** | `Great work!` `Let's go!` `Welcome!` `You're all set!` | Tone down to periods. Calm > cheerful |
| **Generic purple/blue** | `purple-600`, `blue-500`, `indigo-500`, `violet` in CSS or Tailwind classes | Swap to earth palette tokens |
| **Inter everywhere** | `font-family: Inter` or no intentional font choice at all | Use Libre Baskerville (headings) + IBM Plex Sans (body) |
| **Cold dark mode** | `slate-900`, `zinc-800`, `gray-900`, `#1a1a2e` | Use warm `#1a120c` bg, `#2a1f17` surface |
| **Rounded-full on containers** | `rounded-full`, `border-radius: 9999px` on cards, containers, large elements | Use 6-8px radius. Only pills/avatars get full rounding |
| **Gradient headers** | `bg-gradient-to-r`, `linear-gradient` on headers/hero sections | Solid surface color + subtle border-bottom |
| **"Powered by" / boilerplate footers** | Generic footer text, "Built with ❤️", "Powered by X" | Remove or make genuinely useful |
| **Excessive border emphasis** | `ring-2 ring-purple-500`, `outline-2 outline-blue-500` on focus | Use `border-color: var(--accent-light)` |
| **Generic hero copy** | "Welcome to [Product]" / "Your AI-powered..." / "Get started in seconds" | Write specific, honest copy or skip the hero |
| **Card shadow overuse** | `shadow-lg`, `shadow-xl` on every element | Use shadow sparingly — only on hover or key elevated elements |
| **Hover scale on everything** | `hover:scale-105` on all interactive elements | Reserve transforms for cards only; buttons get color shift |

### How to use this checklist

1. **New projects:** Include this in CLAUDE.md / copilot-instructions.md so agents avoid these patterns from the start
2. **Existing projects:** Run a quick text search for the patterns above — `grep -rn '🚀\|🎉\|purple-600\|rounded-full\|shadow-xl' src/`
3. **Code review:** Treat any of these as a style lint failure

---

## For AI Agents

Paste this into your system prompt or project context:

```
DESIGN LANGUAGE:
- Palette: Indian Earth (warm neutrals, terracotta accent, forest green secondary)
- Fonts: Libre Baskerville (headings, serif) + IBM Plex Sans (body, sans)
- Background: #faf6f0 (warm cream, NOT white, NOT gray)
- Text: #3d2b1f (deep earth brown, NOT black, NOT slate)
- Accent: #c2452d (terracotta — for nav highlights, links, emphasis. NOT for primary buttons)
- Primary action: #1a5c4c (forest green — for buttons, CTAs, "go" actions)
- Borders: #ede4d5 (warm, NOT cold gray)
- Cards: white surface, 1px warm border, 8px radius, no default shadow
- Buttons: forest green for actions, surface for secondary. NOT terracotta/red for actions
- Whitespace: generous. Max reading width 680px.
- Dark mode: chocolate/espresso tones (#1a120c bg), NOT slate/zinc
- NEVER use Tailwind default colors. Use the token values.

AI TELLS TO AVOID:
- No emoji in headings, nav, buttons, or section titles
- No exclamation marks in UI copy (periods, not enthusiasm)
- No purple/blue/indigo accent colors
- No gradient headers or hero sections
- No shadow-lg/xl on every element
- No rounded-full on containers (only pills/avatars)
- No "Powered by" or "Built with ❤️" footers
- No hover:scale on everything (reserve for cards only)
```

---

## File Reference

| File | Purpose |
|---|---|
| `design-tokens.css` | CSS custom properties — drop into any project |
| `tailwind.preset.js` | Tailwind preset — import in tailwind.config.js |
| `moodboard.html` | Interactive visual reference with live preview |
