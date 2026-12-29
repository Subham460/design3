---
name: "Warm Editorial"
slug: "warm-editorial"
schema: "freedesignmd/v2"
description: "Cream newsroom serif: newsprint-warm paper, Fraunces headlines, Source Serif body and one oxblood ink for rules, links and the main action. Built for newsletters, regional papers and long-read publications."
source: "https://freedesignmd.com/system/warm-editorial"
aesthetic: "editorial"
industry: "media"
default_mode: "light"
fonts:
  display: "Fraunces"
  body: "Source Serif 4"
  mono: "DM Mono"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=DM+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#f6f0e4"
    foreground: "#231c14"
    card: "#fffaf0"
    cardForeground: "#231c14"
    muted: "#ece3d1"
    mutedForeground: "#675a47"
    primary: "#8a2a1c"
    primaryForeground: "#fffaf0"
    secondary: "#e7dcc6"
    secondaryForeground: "#231c14"
    accent: "#f0dfc0"
    accentForeground: "#5a1d12"
    border: "rgba(35,28,20,0.18)"
    input: "rgba(35,28,20,0.34)"
    ring: "#8a2a1c"
    destructive: "#b3261e"
    destructiveForeground: "#ffffff"
    success: "#2f6b3a"
    successForeground: "#ffffff"
    warning: "#e0a526"
    warningForeground: "#2a1d00"
  dark:
    background: "#17130f"
    foreground: "#f2e9d9"
    card: "#201b15"
    cardForeground: "#f2e9d9"
    muted: "#2a231b"
    mutedForeground: "#b3a58f"
    primary: "#e07a5f"
    primaryForeground: "#1a0f0a"
    secondary: "#2e261d"
    secondaryForeground: "#f2e9d9"
    accent: "#3a2a1e"
    accentForeground: "#f6c9b4"
    border: "rgba(242,233,217,0.16)"
    input: "rgba(242,233,217,0.28)"
    ring: "#e07a5f"
    destructive: "#ef6a5e"
    destructiveForeground: "#1a0b09"
    success: "#6fbf7b"
    successForeground: "#0d1a10"
    warning: "#e0a526"
    warningForeground: "#1f1500"
chart:
  light: ["#8a2a1c", "#3f6b8a", "#c28a1f", "#4f7a46", "#7a5a8a"]
  dark: ["#e07a5f", "#7fb0d0", "#e0b04a", "#8cc07f", "#b99ac8"]
type:
  display: { font: display, size: 84, size_mobile: 47, leading: 0.98, weight: 500, tracking: "-0.035em" }
  h1: { font: display, size: 52, size_mobile: 35, leading: 1.05, weight: 500, tracking: "-0.03em" }
  h2: { font: display, size: 30, size_mobile: 24, leading: 1.18, weight: 500, tracking: "-0.02em" }
  h3: { font: display, size: 21, size_mobile: 21, leading: 1.3, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 18, size_mobile: 18, leading: 1.65, weight: 400, tracking: "0em" }
  small: { font: body, size: 15, size_mobile: 15, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: mono, size: 12, size_mobile: 12, leading: 1.3, weight: 500, tracking: "0.08em", uppercase: true }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 120]
radius: { sm: "2px", md: "3px", lg: "4px", xl: "6px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 0 rgba(35,28,20,0.08)"
    md: "0 6px 20px -10px rgba(35,28,20,0.28)"
    lg: "0 24px 56px -20px rgba(35,28,20,0.42)"
  dark:
    sm: "0 1px 0 rgba(0,0,0,0.4)"
    md: "0 8px 24px -10px rgba(0,0,0,0.65)"
    lg: "0 28px 64px -20px rgba(0,0,0,0.8)"
motion:
  duration_ms: { instant: 80, fast: 140, base: 220, slow: 420 }
  easing: { standard: "cubic-bezier(0.3, 0.1, 0.3, 1)", out: "cubic-bezier(0.2, 0.8, 0.2, 1)", in: "cubic-bezier(0.5, 0, 0.9, 0.4)" }
  reveal: { distance_px: 12, stagger_ms: 60 }
layout: { max_width: 1120, columns: 12, gutter: 32, section_y: 80, section_y_mobile: 48, measure: "66ch" }
---

# Warm Editorial, DESIGN.md

> Cream newsroom serif: newsprint-warm paper, Fraunces headlines, Source Serif body and one oxblood ink for rules, links and the main action. Built for newsletters, regional papers and long-read publications.

## How to use this file

1. Save this file as `DESIGN.md` in the project root and paste the `tokens.css` block (section 10) into your global stylesheet, or import `https://freedesignmd.com/system/warm-editorial.css`, which also contains every component class.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
4. **Lovable:** paste section 10 into `src/index.css` and add this file to Project Knowledge; ask for changes by role name (`primary`, `muted-foreground`), never by hex.
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Warm Editorial is a printed page that happens to be on a screen. The canvas is cream `#f6f0e4`, never white, and text is a brown-black ink `#231c14` so long reads stay soft on the eye. Fraunces carries headlines at weight 500 in its large optical-size cut with tight tracking; Source Serif 4 sets 18px body copy at a 1.65 leading for the measure of a newspaper column. Oxblood `#8a2a1c` is the only color of consequence: it marks the section kicker, the link underline and the subscribe button. Structure comes from thin ink rules, double rules under the masthead and generous column gutters, not boxes.

**At a glance**

- Aesthetic: Editorial · Industry: Media · Default mode: light
- Type: Fraunces (display) · Source Serif 4 (body) · DM Mono (mono)
- Brand color (`primary`): `#8a2a1c` light · `#e07a5f` dark, on primary, text is `#fffaf0` / `#1a0f0a`
- Corners: 2px / 3px / 4px / 6px · Container 1120px · Base motion 220ms

**Signature moves**

- Double ink rule under the masthead, single 1px rules between stories
- Fraunces headlines at weight 500, Source Serif 4 body at 18px with a 1.65 leading
- Oxblood `primary` reserved for kickers, links and the subscribe action
- Mono datelines (`DM Mono`, 12px, uppercase) above every story: city, date, desk
- Drop cap on the first paragraph of a feature, set in Fraunces at 4 lines tall

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the brand / main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#f6f0e4` |  | Page canvas |
| `foreground` | `--foreground` | `#231c14` | 14.83:1 on background | Body text and headings on background |
| `card` | `--card` | `#fffaf0` |  | Cards, panels, popovers |
| `cardForeground` | `--card-foreground` | `#231c14` | 16.18:1 on card | Text on card |
| `muted` | `--muted` | `#ece3d1` |  | Subtle fills: table headers, code, skeletons |
| `mutedForeground` | `--muted-foreground` | `#675a47` | 5.26:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#8a2a1c` |  | Brand color: primary buttons, links, focus, active states |
| `primaryForeground` | `--primary-foreground` | `#fffaf0` | 8.31:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#e7dcc6` |  | Secondary buttons and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#231c14` | 12.38:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#f0dfc0` |  | Hover and selected backgrounds (rows, menu items, ghost buttons) |
| `accentForeground` | `--accent-foreground` | `#5a1d12` | 9.89:1 on accent | Text on accent |
| `border` | `--border` | `rgba(35,28,20,0.18)` |  | Dividers and card outlines |
| `input` | `--input` | `rgba(35,28,20,0.34)` |  | Input borders |
| `ring` | `--ring` | `#8a2a1c` |  | Focus ring |
| `destructive` | `--destructive` | `#b3261e` |  | Errors and destructive actions |
| `destructiveForeground` | `--destructive-foreground` | `#ffffff` | 6.54:1 on destructive | Text on destructive |
| `success` | `--success` | `#2f6b3a` |  | Positive status |
| `successForeground` | `--success-foreground` | `#ffffff` | 6.39:1 on success | Text on success |
| `warning` | `--warning` | `#e0a526` |  | Caution status |
| `warningForeground` | `--warning-foreground` | `#2a1d00` | 7.52:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#8a2a1c` `#3f6b8a` `#c28a1f` `#4f7a46` `#7a5a8a` | | Data series, in this order |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#17130f` |  | Page canvas |
| `foreground` | `--foreground` | `#f2e9d9` | 15.34:1 on background | Body text and headings on background |
| `card` | `--card` | `#201b15` |  | Cards, panels, popovers |
| `cardForeground` | `--card-foreground` | `#f2e9d9` | 14.18:1 on card | Text on card |
| `muted` | `--muted` | `#2a231b` |  | Subtle fills: table headers, code, skeletons |
| `mutedForeground` | `--muted-foreground` | `#b3a58f` | 6.42:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#e07a5f` |  | Brand color: primary buttons, links, focus, active states |
| `primaryForeground` | `--primary-foreground` | `#1a0f0a` | 6.37:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#2e261d` |  | Secondary buttons and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#f2e9d9` | 12.35:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#3a2a1e` |  | Hover and selected backgrounds (rows, menu items, ghost buttons) |
| `accentForeground` | `--accent-foreground` | `#f6c9b4` | 9.11:1 on accent | Text on accent |
| `border` | `--border` | `rgba(242,233,217,0.16)` |  | Dividers and card outlines |
| `input` | `--input` | `rgba(242,233,217,0.28)` |  | Input borders |
| `ring` | `--ring` | `#e07a5f` |  | Focus ring |
| `destructive` | `--destructive` | `#ef6a5e` |  | Errors and destructive actions |
| `destructiveForeground` | `--destructive-foreground` | `#1a0b09` | 6.29:1 on destructive | Text on destructive |
| `success` | `--success` | `#6fbf7b` |  | Positive status |
| `successForeground` | `--success-foreground` | `#0d1a10` | 8.03:1 on success | Text on success |
| `warning` | `--warning` | `#e0a526` |  | Caution status |
| `warningForeground` | `--warning-foreground` | `#1f1500` | 8.22:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#e07a5f` `#7fb0d0` `#e0b04a` `#8cc07f` `#b99ac8` | | Data series, in this order |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=DM+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Fraunces | 47px → 84px | 0.98 | 500 | -0.035em | – | `.type-display` |
| `h1` | Fraunces | 35px → 52px | 1.05 | 500 | -0.03em | – | `.type-h1` |
| `h2` | Fraunces | 24px → 30px | 1.18 | 500 | -0.02em | – | `.type-h2` |
| `h3` | Fraunces | 21px | 1.3 | 600 | -0.005em | – | `.type-h3` |
| `body` | Source Serif 4 | 18px | 1.65 | 400 | 0em | – | `.type-body` |
| `small` | Source Serif 4 | 15px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | DM Mono | 12px | 1.3 | 500 | 0.08em | uppercase | `.type-label` |
| `mono` | DM Mono | 13px | 1.5 | 400 | 0em | – | `.type-mono` |

- `h1`–`h3` elements map to the roles of the same name; `display` is for one hero headline per page.
- Fluid sizes use `clamp()` between the two values (see `--type-*-size` in tokens.css).
- Only the weights in this table are loaded; never use other weights.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-30` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 120 |

- Container: max 1120px, 32px side gutters (`.container`).
- Grid: 12 columns, 32px gap.
- Sections: 80px vertical padding on desktop, 48px on mobile (`.section`).
- Long text: max 66ch per line (`.prose`).
- Front page: 8-column lead story beside a 4-column rail of briefs, split by a 1px vertical rule.
- Article pages center a 66ch column; pull quotes and figures break out to 8 columns.
- Always rule, never box: stories are separated by 1px `border` lines with 32px of air.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 2px | badges, checkboxes, small chips |
| `--radius-md` | 3px | buttons, inputs, tabs (= shadcn `--radius`) |
| `--radius-lg` | 4px | cards, panels, menus |
| `--radius-xl` | 6px | dialogs, hero media, large surfaces |
| `--radius-full` | 9999px | avatars, pills, toggles |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 0 rgba(35,28,20,0.08)` |
| `--shadow-md` | light | `0 6px 20px -10px rgba(35,28,20,0.28)` |
| `--shadow-lg` | light | `0 24px 56px -20px rgba(35,28,20,0.42)` |
| `--shadow-sm` | dark | `0 1px 0 rgba(0,0,0,0.4)` |
| `--shadow-md` | dark | `0 8px 24px -10px rgba(0,0,0,0.65)` |
| `--shadow-lg` | dark | `0 28px 64px -20px rgba(0,0,0,0.8)` |

`sm` = resting card · `md` = hover / raised · `lg` = dialogs and popovers. Nothing else casts a shadow.

## 6. Motion

**Page turn.** Stories rise 12px and fade in on a gentle ease-out, one after another at 60ms, like a page being laid down. Link underlines recolor to oxblood rather than moving; nothing slides sideways or bounces.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 80ms | press feedback, toggles |
| `--duration-fast` | 140ms | hover, focus, color changes |
| `--duration-base` | 220ms | menus, tabs, popovers, cards lifting |
| `--duration-slow` | 420ms | dialogs and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.3, 0.1, 0.3, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.5, 0, 0.9, 0.4)` | exits |

- Scroll reveal (`.reveal` → `.reveal.is-in` via IntersectionObserver): rise 12px and fade over `--duration-slow` with `--ease-out`; siblings stagger by 60ms (`--reveal-index`).
- Use no durations other than the four above.
- `prefers-reduced-motion: reduce` → no transforms, reveals show immediately (included in tokens.css).

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules (also in `https://freedesignmd.com/system/warm-editorial.css`). In React/shadcn projects, put the same declarations on the matching shadcn component variants.

### Button

```html
<button class="btn btn-primary">Save</button>  <!-- btn-secondary · btn-outline · btn-ghost -->
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 22px;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.005em;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard);
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 86%, black);
}
.btn-primary:active:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 78%, black);
  transform: translateY(1px);
}
.btn-secondary {
  background: var(--secondary);
  color: var(--secondary-foreground);
  border-color: var(--border);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn-secondary:active:not(:disabled) {
  background: var(--muted);
}
.btn-outline {
  background: transparent;
  color: var(--foreground);
  border-color: var(--foreground);
}
.btn-outline:hover:not(:disabled) {
  background: var(--foreground);
  color: var(--background);
}
.btn-outline:active:not(:disabled) {
  background: var(--foreground);
  color: var(--background);
  transform: translateY(1px);
}
.btn-ghost {
  background: transparent;
  color: var(--primary);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn-ghost:active:not(:disabled) {
  background: var(--secondary);
}
.btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.btn:disabled, .btn[aria-disabled="true"] {
  opacity: 0.45;
  cursor: not-allowed;
}
```

### Input

```html
<input class="input" placeholder="you@company.com" />  <!-- aria-invalid="true" for errors -->
```

```css
.input {
  display: block;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--foreground);
  background: var(--card);
  border: 1px solid var(--input);
  border-radius: var(--radius-sm);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
  font-family: var(--font-sans);
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.input:hover:not(:disabled):not(:focus) {
  border-color: var(--foreground);
}
.input:focus, .input:focus-visible {
  border-color: var(--ring);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--ring) 20%, transparent);
}
.input[aria-invalid="true"] {
  border-color: var(--destructive);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--destructive) 22%, transparent);
}
.input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: var(--muted);
}
```

### Card

```html
<article class="card">…</article>  <!-- add card-interactive when the whole card is a link -->
```

```css
.card {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
  padding: 24px;
  transition: border-color var(--duration-base) var(--ease-out), box-shadow var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-out);
}
.card-interactive:hover {
  border-color: var(--foreground);
  box-shadow: var(--shadow-md);
}
```

### Badge

```html
<span class="badge badge-soft" data-tone="success">Paid</span>  <!-- badge-solid · badge-outline; tones: primary (default) · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;
  white-space: nowrap;
}
.badge[data-tone="success"] {
  --tone: var(--success);
  --tone-foreground: var(--success-foreground);
}
.badge[data-tone="warning"] {
  --tone: var(--warning);
  --tone-foreground: var(--warning-foreground);
}
.badge[data-tone="destructive"] {
  --tone: var(--destructive);
  --tone-foreground: var(--destructive-foreground);
}
.badge-solid {
  background: var(--tone);
  color: var(--tone-foreground);
  border: 1px solid var(--tone);
}
.badge-soft {
  background: color-mix(in oklab, var(--tone) 12%, var(--card));
  color: var(--foreground);
  border: 1px solid color-mix(in oklab, var(--tone) 28%, transparent);
}
.badge-outline {
  background: transparent;
  color: var(--foreground);
  border: 1px solid var(--border);
}
```

### Navigation bar

```html
<nav class="nav"><a class="nav-link" aria-current="page">Home</a><a class="nav-link">Docs</a></nav>
```

```css
.nav {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 64px;
  padding: 0 24px;
  background: var(--background);
  border-bottom: 3px double var(--foreground);
}
.nav-link {
  padding: 6px 2px;
  margin: 0 10px;
  border-bottom: 2px solid transparent;
  border-radius: var(--radius-sm);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0em;
  color: var(--muted-foreground);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard);
}
.nav-link:hover {
  color: var(--foreground);
  border-bottom-color: var(--border);
}
.nav-link[aria-current="page"] {
  color: var(--foreground);
  border-bottom-color: var(--primary);
}
```

### Tabs

```html
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">Overview</button>…</div>
```

```css
.tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--border);
}
.tab {
  height: 40px;
  padding: 0;
  margin-bottom: -1px;
  background: none;
  border: 0;
  border-bottom: 2px solid transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0em;
  transition: color var(--duration-base) var(--ease-standard), background-color var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard);
}
.tab:hover:not([aria-selected="true"]) {
  color: var(--foreground);
}
.tab[aria-selected="true"] {
  color: var(--foreground);
  border-bottom-color: var(--primary);
}
```

### Table

```html
<table class="table"><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td></tr></tbody></table>
```

```css
.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  border-top: 2px solid var(--foreground);
}
.table th {
  text-align: left;
  height: 40px;
  padding: 0 16px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--foreground);
  border-bottom: 1px solid var(--foreground);
}
.table td {
  height: 48px;
  padding: 0 16px;
  border-bottom: 1px solid var(--border);
  color: var(--foreground);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.table tbody tr:hover td {
  background: var(--accent);
  color: var(--accent-foreground);
}
```

### Dialog / modal

```html
<div class="dialog-overlay"><div class="dialog" role="dialog" aria-modal="true">…</div></div>
```

```css
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(35,28,20,0.5);
  display: grid;
  place-items: center;
  padding: 24px;
}
.dialog {
  width: min(560px, 100%);
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--foreground);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-lg);
  padding: 32px;
}
```

### Text link

```html
<a class="link" href="…">Read more</a>
```

```css
.link {
  color: var(--primary);
  text-decoration: underline;
  text-decoration-color: var(--primary);
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  transition: color var(--duration-fast) var(--ease-standard), text-decoration-color var(--duration-fast) var(--ease-standard);
}
.link:hover {
  color: var(--foreground);
  text-decoration-color: var(--foreground);
}
```

## 8. Imagery & iconography

**Imagery.** Documentary photography printed in warm duotone-leaning color with slight grain, set in 3:2 frames with a mono caption and credit underneath. Portraits of local people over stock scenes; archival scans may be used with a 1px ink border. No gradients, no illustrated people.

**Icons.** Sparse 1.5px line icons at 18px (Lucide) used only for share, bookmark and audio controls. Section markers use typographic ornaments: a fleuron, a pilcrow or a 6px oxblood square, never an icon.

## 9. Do / Don't

**Do**

- Set article body at 18px with a 1.65 leading inside a 66ch column
- Open every story with a mono dateline in uppercase: city, date, desk
- Use `primary` oxblood for kickers, links and the subscribe button only
- Separate stories with 1px `border` rules and 32px of space
- Use the double rule under the masthead once per page, nowhere else

**Don't**

- Don't use pure white or pure black; the paper is cream and the ink is brown-black
- Don't round beyond `--radius-xl` (6px) except avatars and badges meant as pills
- Don't put headlines in the body serif or body copy in Fraunces
- Don't box stories in shadowed cards on the front page; use rules
- Don't add a second accent hue; chart colors are for data only

## 10. tokens.css

Drop-in, shadcn/ui-compatible. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `text-muted-foreground`, `font-heading`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Warm Editorial, tokens.css
 * https://freedesignmd.com/system/warm-editorial
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=DM+Mono:wght@400;500&display=swap");

:root {
  --font-display: "Fraunces", ui-serif, Georgia, 'Times New Roman', serif;
  --font-sans: "Source Serif 4", ui-serif, Georgia, 'Times New Roman', serif;
  --font-mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --type-display-size: clamp(47px, 33.26px + 3.524vw, 84px);
  --type-display-leading: 0.98;
  --type-display-weight: 500;
  --type-display-tracking: -0.035em;
  --type-h1-size: clamp(35px, 28.69px + 1.619vw, 52px);
  --type-h1-leading: 1.05;
  --type-h1-weight: 500;
  --type-h1-tracking: -0.03em;
  --type-h2-size: clamp(24px, 21.77px + 0.571vw, 30px);
  --type-h2-leading: 1.18;
  --type-h2-weight: 500;
  --type-h2-tracking: -0.02em;
  --type-h3-size: 21px;
  --type-h3-leading: 1.3;
  --type-h3-weight: 600;
  --type-h3-tracking: -0.005em;
  --type-body-size: 18px;
  --type-body-leading: 1.65;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 15px;
  --type-small-leading: 1.5;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 12px;
  --type-label-leading: 1.3;
  --type-label-weight: 500;
  --type-label-tracking: 0.08em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.5;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-14: 56px;
  --space-20: 80px;
  --space-30: 120px;
  --radius: 3px;
  --radius-sm: 2px;
  --radius-md: 3px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --radius-full: 9999px;
  --duration-instant: 80ms;
  --duration-fast: 140ms;
  --duration-base: 220ms;
  --duration-slow: 420ms;
  --ease-standard: cubic-bezier(0.3, 0.1, 0.3, 1);
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-in: cubic-bezier(0.5, 0, 0.9, 0.4);
  --reveal-distance: 12px;
  --reveal-stagger: 60ms;
  --container-max: 1120px;
  --gutter: 32px;
  --section-y: 80px;
  --section-y-mobile: 48px;
  --measure: 66ch;
  --background: #f6f0e4;
  --foreground: #231c14;
  --card: #fffaf0;
  --card-foreground: #231c14;
  --muted: #ece3d1;
  --muted-foreground: #675a47;
  --primary: #8a2a1c;
  --primary-foreground: #fffaf0;
  --secondary: #e7dcc6;
  --secondary-foreground: #231c14;
  --accent: #f0dfc0;
  --accent-foreground: #5a1d12;
  --border: rgba(35,28,20,0.18);
  --input: rgba(35,28,20,0.34);
  --ring: #8a2a1c;
  --destructive: #b3261e;
  --destructive-foreground: #ffffff;
  --success: #2f6b3a;
  --success-foreground: #ffffff;
  --warning: #e0a526;
  --warning-foreground: #2a1d00;
  --chart-1: #8a2a1c;
  --chart-2: #3f6b8a;
  --chart-3: #c28a1f;
  --chart-4: #4f7a46;
  --chart-5: #7a5a8a;
  --shadow-sm: 0 1px 0 rgba(35,28,20,0.08);
  --shadow-md: 0 6px 20px -10px rgba(35,28,20,0.28);
  --shadow-lg: 0 24px 56px -20px rgba(35,28,20,0.42);
}

.dark {
  --background: #17130f;
  --foreground: #f2e9d9;
  --card: #201b15;
  --card-foreground: #f2e9d9;
  --muted: #2a231b;
  --muted-foreground: #b3a58f;
  --primary: #e07a5f;
  --primary-foreground: #1a0f0a;
  --secondary: #2e261d;
  --secondary-foreground: #f2e9d9;
  --accent: #3a2a1e;
  --accent-foreground: #f6c9b4;
  --border: rgba(242,233,217,0.16);
  --input: rgba(242,233,217,0.28);
  --ring: #e07a5f;
  --destructive: #ef6a5e;
  --destructive-foreground: #1a0b09;
  --success: #6fbf7b;
  --success-foreground: #0d1a10;
  --warning: #e0a526;
  --warning-foreground: #1f1500;
  --chart-1: #e07a5f;
  --chart-2: #7fb0d0;
  --chart-3: #e0b04a;
  --chart-4: #8cc07f;
  --chart-5: #b99ac8;
  --shadow-sm: 0 1px 0 rgba(0,0,0,0.4);
  --shadow-md: 0 8px 24px -10px rgba(0,0,0,0.65);
  --shadow-lg: 0 28px 64px -20px rgba(0,0,0,0.8);
}

/* Tailwind v4: utilities like bg-primary, text-muted-foreground, font-heading, text-display, rounded-ui-lg, shadow-ui-md */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --font-heading: var(--font-display);
  --font-body: var(--font-sans);
  --font-code: var(--font-mono);
  --radius-ui-sm: var(--radius-sm);
  --radius-ui-md: var(--radius-md);
  --radius-ui-lg: var(--radius-lg);
  --radius-ui-xl: var(--radius-xl);
  --text-display: var(--type-display-size);
  --text-display--line-height: var(--type-display-leading);
  --text-display--letter-spacing: var(--type-display-tracking);
  --text-display--font-weight: var(--type-display-weight);
  --text-h1: var(--type-h1-size);
  --text-h1--line-height: var(--type-h1-leading);
  --text-h1--letter-spacing: var(--type-h1-tracking);
  --text-h1--font-weight: var(--type-h1-weight);
  --text-h2: var(--type-h2-size);
  --text-h2--line-height: var(--type-h2-leading);
  --text-h2--letter-spacing: var(--type-h2-tracking);
  --text-h2--font-weight: var(--type-h2-weight);
  --text-h3: var(--type-h3-size);
  --text-h3--line-height: var(--type-h3-leading);
  --text-h3--letter-spacing: var(--type-h3-tracking);
  --text-h3--font-weight: var(--type-h3-weight);
  --text-body: var(--type-body-size);
  --text-body--line-height: var(--type-body-leading);
  --text-body--letter-spacing: var(--type-body-tracking);
  --text-body--font-weight: var(--type-body-weight);
  --text-small: var(--type-small-size);
  --text-small--line-height: var(--type-small-leading);
  --text-small--letter-spacing: var(--type-small-tracking);
  --text-small--font-weight: var(--type-small-weight);
  --text-label: var(--type-label-size);
  --text-label--line-height: var(--type-label-leading);
  --text-label--letter-spacing: var(--type-label-tracking);
  --text-label--font-weight: var(--type-label-weight);
  --text-mono: var(--type-mono-size);
  --text-mono--line-height: var(--type-mono-leading);
  --text-mono--letter-spacing: var(--type-mono-tracking);
  --text-mono--font-weight: var(--type-mono-weight);
  --shadow-ui-sm: var(--shadow-sm);
  --shadow-ui-md: var(--shadow-md);
  --shadow-ui-lg: var(--shadow-lg);
}

@layer base {
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
    font-size: var(--type-body-size);
    line-height: var(--type-body-leading);
    font-weight: var(--type-body-weight);
    letter-spacing: var(--type-body-tracking);
    -webkit-font-smoothing: antialiased;
  }
  .type-display {
    font-family: var(--font-display);
    font-size: var(--type-display-size);
    line-height: var(--type-display-leading);
    font-weight: var(--type-display-weight);
    letter-spacing: var(--type-display-tracking);
  }
  .type-h1 {
    font-family: var(--font-display);
    font-size: var(--type-h1-size);
    line-height: var(--type-h1-leading);
    font-weight: var(--type-h1-weight);
    letter-spacing: var(--type-h1-tracking);
  }
  .type-h2 {
    font-family: var(--font-display);
    font-size: var(--type-h2-size);
    line-height: var(--type-h2-leading);
    font-weight: var(--type-h2-weight);
    letter-spacing: var(--type-h2-tracking);
  }
  .type-h3 {
    font-family: var(--font-display);
    font-size: var(--type-h3-size);
    line-height: var(--type-h3-leading);
    font-weight: var(--type-h3-weight);
    letter-spacing: var(--type-h3-tracking);
  }
  .type-body {
    font-family: var(--font-sans);
    font-size: var(--type-body-size);
    line-height: var(--type-body-leading);
    font-weight: var(--type-body-weight);
    letter-spacing: var(--type-body-tracking);
  }
  .type-small {
    font-family: var(--font-sans);
    font-size: var(--type-small-size);
    line-height: var(--type-small-leading);
    font-weight: var(--type-small-weight);
    letter-spacing: var(--type-small-tracking);
  }
  .type-label {
    font-family: var(--font-mono);
    font-size: var(--type-label-size);
    line-height: var(--type-label-leading);
    font-weight: var(--type-label-weight);
    letter-spacing: var(--type-label-tracking);
    text-transform: uppercase;
  }
  .type-mono {
    font-family: var(--font-mono);
    font-size: var(--type-mono-size);
    line-height: var(--type-mono-leading);
    font-weight: var(--type-mono-weight);
    letter-spacing: var(--type-mono-tracking);
  }
  h1 {
    font-family: var(--font-display);
    font-size: var(--type-h1-size);
    line-height: var(--type-h1-leading);
    font-weight: var(--type-h1-weight);
    letter-spacing: var(--type-h1-tracking);
  }
  h2 {
    font-family: var(--font-display);
    font-size: var(--type-h2-size);
    line-height: var(--type-h2-leading);
    font-weight: var(--type-h2-weight);
    letter-spacing: var(--type-h2-tracking);
  }
  h3 {
    font-family: var(--font-display);
    font-size: var(--type-h3-size);
    line-height: var(--type-h3-leading);
    font-weight: var(--type-h3-weight);
    letter-spacing: var(--type-h3-tracking);
  }
  code, kbd, samp, pre {
    font-family: var(--font-mono);
  }
  ::selection {
    background: var(--primary);
    color: var(--primary-foreground);
  }
  .container {
    width: 100%;
    max-width: var(--container-max);
    margin-inline: auto;
    padding-inline: var(--gutter);
  }
  .section {
    padding-block: var(--section-y);
  }
  .prose {
    max-width: var(--measure);
  }
  .reveal {
    opacity: 0;
    transform: translateY(var(--reveal-distance));
    transition: opacity var(--duration-slow) var(--ease-out), transform var(--duration-slow) var(--ease-out);
    transition-delay: calc(var(--reveal-index, 0) * var(--reveal-stagger));
  }
  .reveal.is-in {
    opacity: 1;
    transform: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal { opacity: 1; transform: none; transition: none; }
    *, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; animation-iteration-count: 1 !important; }
  }
}
```

Tailwind v3:

```js
// tailwind.config.js, Tailwind v3 (v4 users: the @theme block in tokens.css does this)
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "background": "var(--background)",
        "foreground": "var(--foreground)",
        "card": { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        "muted": { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        "primary": { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        "secondary": { DEFAULT: "var(--secondary)", foreground: "var(--secondary-foreground)" },
        "accent": { DEFAULT: "var(--accent)", foreground: "var(--accent-foreground)" },
        "border": "var(--border)",
        "input": "var(--input)",
        "ring": "var(--ring)",
        "destructive": { DEFAULT: "var(--destructive)", foreground: "var(--destructive-foreground)" },
        "success": { DEFAULT: "var(--success)", foreground: "var(--success-foreground)" },
        "warning": { DEFAULT: "var(--warning)", foreground: "var(--warning-foreground)" },
        chart: { 1: "var(--chart-1)", 2: "var(--chart-2)", 3: "var(--chart-3)", 4: "var(--chart-4)", 5: "var(--chart-5)" },
      },
      fontFamily: { heading: ["var(--font-display)"], body: ["var(--font-sans)"], code: ["var(--font-mono)"] },
      borderRadius: { "ui-sm": "var(--radius-sm)", "ui-md": "var(--radius-md)", "ui-lg": "var(--radius-lg)", "ui-xl": "var(--radius-xl)" },
      boxShadow: { "ui-sm": "var(--shadow-sm)", "ui-md": "var(--shadow-md)", "ui-lg": "var(--shadow-lg)" },
      transitionDuration: { instant: "var(--duration-instant)", fast: "var(--duration-fast)", base: "var(--duration-base)", slow: "var(--duration-slow)" },
      transitionTimingFunction: { standard: "var(--ease-standard)", out: "var(--ease-out)", in: "var(--ease-in)" },
      maxWidth: { container: "var(--container-max)", measure: "var(--measure)" },
    },
  },
};
```

Dependencies: `lucide-react`
