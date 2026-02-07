# design-language

**A framework for creating a personal design language — so your projects look like *you*, not like an AI template.**

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

---

## The Problem

When you build with AI agents (Copilot, Cursor, Claude, etc.), every project ends up looking the same:

- **Purple or blue** accent colors (Tailwind defaults)
- **Inter** font everywhere
- **Slate/gray** backgrounds
- Generic shadows and spacing

The result: five projects from the same person that look like they were built by five different (but equally generic) AI assistants.

## The Solution

This repo provides a **structured process** for defining your own visual identity:

1. **Moodboard** — An interactive HTML page to compare font pairings, color palettes, and component patterns side by side
2. **Design Tokens** — CSS custom properties you drop into any project
3. **Tailwind Preset** — A preset file that overrides Tailwind defaults with your tokens
4. **Design Guide** — A reference doc you can feed to AI agents as context

## What's Inside

```
design-language/
├── moodboard.html              # Interactive visual comparison tool
├── DESIGN-GUIDE.md             # Complete usage guide with rules
├── tokens/
│   ├── design-tokens.css       # CSS custom properties
│   └── tailwind.preset.js      # Tailwind CSS preset
└── README.md
```

## Quick Start

### 1. Explore the Moodboard

Open `moodboard.html` in a browser (or serve locally):

```bash
python -m http.server 8888
# visit http://localhost:8888/moodboard.html
```

The moodboard lets you:
- Compare **7 font pairings** with live sample text
- Browse **6 color palettes** with hover-for-hex swatches
- See **component patterns** (nav, cards, buttons, quotes, tags)
- **Mix and match** any font + palette combo in a live preview

### 2. Choose Your Palette & Fonts

Click to select. The included palettes are deliberately non-default:

| Palette | Mood | Avoids |
|---|---|---|
| **Scholar's Study** | Warm, intellectual, aged paper | Purple, blue, cold gray |
| **Ink & Stone** | Cool, monastic, zen | Bright accents, busy patterns |
| **Deep Evening** | Dark-first, premium | Slate, zinc (cold darks) |
| **Indian Earth** | Rooted, warm, earthy | Every Tailwind default |
| **Ocean Ink** | Deep, focused, nautical | Generic blue |
| **Pure Minimalist** | Stark, typographic | All color |

### 3. Use the Tokens

**Any project (CSS):**
```html
<link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tokens/design-tokens.css">
```

**Tailwind projects:**
```js
// tailwind.config.js
const designPreset = require('./tokens/tailwind.preset.js');

module.exports = {
  presets: [designPreset],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
}
```

### 4. Feed to AI Agents

Copy the "For AI Agents" block from [DESIGN-GUIDE.md](DESIGN-GUIDE.md) into your system prompt, project CLAUDE.md, or `.cursorrules`.

---

## How to Customize

The included tokens use the **Indian Earth** palette with **Libre Baskerville + IBM Plex Sans**. To make this your own:

1. Open the moodboard and pick what resonates
2. Edit `tokens/design-tokens.css` — swap hex values for your chosen palette
3. Edit `tokens/tailwind.preset.js` — update the color/font objects
4. Update the "For AI Agents" block in `DESIGN-GUIDE.md`

## Palettes That Avoid AI Default Aesthetics

The key insight: AI-generated UIs default to Tailwind's palette because that's what's in the training data. To look "authored", avoid:

| AI Default | Better Alternative |
|---|---|
| `purple-600` / `blue-500` | Terracotta, sage, copper, gold |
| `slate-700` / `gray-900` | Warm browns, stone, earth tones |
| Pure `#ffffff` background | Warm cream `#faf6f0`, natural paper |
| Pure `#000000` text | Deep earth `#3d2b1f`, chocolate |
| Inter / Crimson Pro | IBM Plex, Libre Baskerville, Fraunces |
| Cold dark mode (zinc/slate) | Warm dark mode (chocolate/espresso) |

## The Moodboard Font Options

| Pairing | Heading (Serif) | Body (Sans) | Vibe |
|---|---|---|---|
| A | Crimson Pro | Inter | Current AI default |
| B | Libre Baskerville | IBM Plex Sans | Editorial, classic |
| C | Source Serif 4 | DM Sans | Modern, warm |
| D | Fraunces | Plus Jakarta Sans | Expressive, distinctive |
| E | Lora | Inter | Scholarly, balanced |
| F | IBM Plex Serif | IBM Plex Sans | Engineered, cohesive |
| G | Playfair Display | DM Sans | Bold, magazine |

---

## Philosophy

1. **Typography over color.** The right font pairing does more for identity than any accent color.
2. **Restraint is identity.** What you *don't* use is as important as what you do.
3. **Warm > cold.** Warm neutrals feel human. Cold grays feel templated.
4. **Consistency is recognition.** One design language across all projects makes them feel like a portfolio, not a random collection.
5. **Let content breathe.** Generous whitespace is always the right call.

---

## License

MIT — Use it, fork it, make it yours.
