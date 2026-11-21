---
name: Dockyard
description: A harbour office for Docker. State is flown as signal flags on a graphite shell, one green is the signal, and one red means look at this.
colors:
  shell-graphite: "#1b1f24"
  shell-graphite-raised: "#2a3038"
  shell-line: "#3a424c"
  on-shell: "#f2f4f6"
  on-shell-muted: "#b4bcc7"
  paper: "#f5f6f7"
  surface: "#ffffff"
  surface-2: "#eceef0"
  line: "#dadde1"
  line-strong: "#bdc2c9"
  ink: "#14181c"
  ink-2: "#363d45"
  muted: "#5a636e"
  accent-green: "#0f7a5a"
  accent-green-hover: "#0b6249"
  accent-soft: "#e1f3ec"
  signal-green: "#2dd4a0"
  signal-green-hover: "#5be0b8"
  on-signal: "#0b1a14"
  attention-red: "#b42330"
  red-soft: "#fdecee"
  red-line: "#f1b9bf"
  stripe-slate: "#4b5563"
  danger-fill: "#c42b38"
  danger-fill-hover: "#a82330"
  amber-flag: "#f5b83d"
  dark-shell: "#262c34"
  dark-shell-raised: "#343c46"
  dark-shell-line: "#46505c"
  dark-on-shell: "#eceff2"
  dark-paper: "#0e1114"
  dark-surface: "#161b20"
  dark-surface-2: "#1e252c"
  dark-line: "#2a323b"
  dark-line-strong: "#3e4854"
  dark-ink: "#eceff2"
  dark-ink-2: "#c4cad2"
  dark-muted: "#96a0ac"
  dark-accent: "#2dd4a0"
  dark-accent-soft: "#12302a"
  dark-attention-red: "#ff6b75"
  dark-red-soft: "#3a1a1f"
  dark-red-line: "#6b2a36"
  dark-stripe-slate: "#8794a3"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.45
  title:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.06em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  xs: "1px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  page: "32px"
components:
  button-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  button-primary:
    backgroundColor: "{colors.accent-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  button-primary-hover:
    backgroundColor: "{colors.accent-green-hover}"
  button-primary-dark:
    backgroundColor: "{colors.dark-accent}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.md}"
    height: "36px"
  button-primary-band:
    backgroundColor: "{colors.signal-green}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.md}"
    height: "36px"
  button-primary-band-hover:
    backgroundColor: "{colors.signal-green-hover}"
  button-danger:
    backgroundColor: "{colors.danger-fill}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: "36px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "38px"
    padding: "0 12px"
  nav-link:
    textColor: "{colors.on-shell-muted}"
    rounded: "{rounded.md}"
    height: "38px"
    padding: "0 12px"
  nav-link-active:
    backgroundColor: "{colors.shell-graphite-raised}"
    textColor: "#ffffff"
  chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    height: "22px"
    padding: "0 8px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "20px"
  table-head:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "10px 16px"
---

# Design System: Dockyard

## Overview

**Creative North Star: "The Harbour Office"**

Dockyard is a working harbour office, not a dashboard of cards. A committed graphite shell (rail and page band) frames a cool-grey work area. Container state is flown as signal flags, drawn inline and always paired with a text label. Exactly one colour, attention red, means "look at this". The system is quiet, dense and operational: standard controls, hairline borders, no decorative imagery.

Colour is allocated by job. Graphite is the structure. Deep green is the action and selection colour on the work area in the light scheme; bright signal green is its on-shell counterpart and the Running flag. In the dark scheme green is the only chroma, and the accent is the signal green. Red is held for attention and destruction and nothing else.

**Key Characteristics:**
- Graphite rail (232px) and graphite page band that closes in a three-segment stripe: signal green, slate, white.
- Flat surfaces with hairline borders; one faint ambient shadow on cards, a heavy shadow only on overlays.
- Three faces with strict jobs: Barlow for UI, Barlow Semi Condensed for titles, table headers and legends, JetBrains Mono only for ids, ports, times and exit codes.
- Authored 24x16 flag glyphs, one stroke weight, never icon-only.
- Light and dark schemes both shipped, following the system preference.

## Colors

A graphite-and-cool-grey palette with a single green and a single red; the green and the greys shift by scheme.

### Primary
- **Work Green** (`accent-green`, hover `accent-green-hover`, tint `accent-soft`): primary buttons with white text, the selected segmented filter, the preset hover border and the focus ring on the work area in the light scheme. In dark the accent becomes `dark-accent` (the signal green) with `on-signal` text and a `dark-accent-soft` tint.
- **Signal Green** (`signal-green`, hover `signal-green-hover`, text on it `on-signal`): the Running flag, the active nav icon, text selection, the primary button inside the band, the ok dot and toast icon, and the focus ring on graphite surfaces. Same value in both schemes.

### Secondary
- **Attention Red** (`attention-red`; dark `dark-attention-red`; tint `red-soft`, edge `red-line`): attention only. A container that exited with a non-zero code other than 143, its table row tint, error banners, the red exit code and the icon-button danger hover. The solid `.btn.danger` fill is the fixed `danger-fill` in both schemes.

### Neutral
- **Graphite Shell** (`shell-graphite`, raised `shell-graphite-raised`, hairline `shell-line`; dark `dark-shell`, `dark-shell-raised`, `dark-shell-line`): sidebar, page band, drawer header, toasts. Text on it is `on-shell` and `on-shell-muted`.
- **Cool Paper** (`paper`) with **White Surface** (`surface`) and **Mist** (`surface-2`): page, cards and controls, table header and footer fills. Dark: `dark-paper`, `dark-surface`, `dark-surface-2`.
- **Hairline** (`line`, strong `line-strong`; dark `dark-line`, `dark-line-strong`): card, row and input borders.
- **Ink** (`ink`, `ink-2`, `muted`; dark `dark-ink`, `dark-ink-2`, `dark-muted`): text hierarchy. Muted is the floor for secondary text.
- **Slate** (`stripe-slate`; dark `dark-stripe-slate`): the middle band-stripe segment. Also the Exited and Created flag field (as a literal, see Not canonized).

### Dark scheme
A lifted graphite shell (`dark-shell`) over a near-black page (`dark-paper`), with green as the only chroma. Tokens not redefined in dark inherit the light value: `signal-green`, `signal-green-hover`, `on-signal`. Contrast was computed for every text and background pair in both schemes; the minimum is 4.9:1.

### Named Rules
**The One Red Rule.** Red marks only what needs attention or is destructive. A normal stop (exit 0 or 143) is never red.
**The Shell Is Graphite Rule.** The rail and page band are committed graphite in both schemes, lifted lighter in dark, never navy or blue.
**The One Green Rule.** Green is the only chroma beside red. Deep green acts on the work area, bright signal green acts on graphite and as the Running flag; no third accent colour.
**The Label Beside The Flag Rule.** Colour and glyph never carry state alone; a text label always sits beside every flag.

## Typography

**Display Font:** Barlow Semi Condensed (sans-serif fallback)
**Body Font:** Barlow (system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (ui-monospace)

**Character:** Barlow is a friendly signage-grade grotesque; its semi-condensed cut gives the page title, table headers and legends a nautical-chart feel. Mono is reserved for machine strings.

### Hierarchy
- **Display** (600, 2rem, 1.1): page title in the band; 1.625rem under 900px. Logo wordmark is 700 at 1.375rem.
- **Headline** (600, 1.125rem): dialog titles.
- **Title** (600, 1rem, -0.005em): card and section h2.
- **Body** (400, 0.9375rem, 1.45): everything else, tabular numerals on. Secondary text is 0.8125rem.
- **Label** (Barlow Semi Condensed 600, 0.8125rem, 0.06em, uppercase): table headers; also 0.75rem uppercase for stacked-row data labels on mobile.
- **Mono** (400-500, 0.8125rem; chips 0.75rem): ids, ports, times, exit codes.

### Named Rules
**The Mono Is For Machines Rule.** JetBrains Mono appears only on ids, ports, times, exit codes and tag chips, never on prose or headings.

## Layout

A two-column grid: 232px sticky graphite rail, then a fluid main column. Page content sits inside 32px side margins with a 1240px max width, below a full-bleed graphite band; the first block after the band is 24px below it. Spacing rhythm is 6/8/12/16/20px, with cards padded 20px, table cells 12px by 16px, and form stacks gapped 18px. Two-column forms use a 340px side panel (`split`) and a 1fr/1fr overview grid.

Responsive, at 900px and below: the rail becomes a horizontally scrollable top bar (counts and engine status hidden), band padding shrinks, split and overview grids go single column, side margins drop to 16px, and tables stack into rows. The table header is hidden, the first cell takes a full line, the last cell aligns right, and each cell shows its data-label as a small uppercase prefix. This is a disclosed deviation from table semantics, chosen so every row action stays visible. At 520px the logo wordmark is hidden, leaving the flag.

## Elevation & Depth

Mostly flat and tonal: depth comes from graphite against paper and from 1px hairlines. Cards carry one faint ambient shadow; overlays carry a heavy one.

### Shadow Vocabulary
- **Card ambient** (`0 1px 2px rgb(20 24 28 / 8%), 0 2px 6px rgb(20 24 28 / 6%)`; dark: `0 1px 2px rgb(0 0 0 / 45%)`): cards at rest.
- **Overlay** (`0 16px 40px rgb(20 24 28 / 28%)`; dark: `0 16px 40px rgb(0 0 0 / 65%)`): dialog, drawer, toasts. Scrim is `rgb(10 12 15 / 60%)`.

### Named Rules
**The Hairline First Rule.** Separate with a 1px line before reaching for a shadow; shadows belong to cards and floating layers only.

## Shapes

Small, sober radii: 6px on controls, buttons, nav links and list items; 8px on cards and dialogs; 4px on chips and skeletons; 999px only for the nav count pill; 1px on flag glyphs, which are rectangles with a hairline edge (`--flag-edge`: 30% graphite in light, 30% white in dark). Flags are 24x16 (48x32 in empty states, never rounded further). Focus ring: 2px solid focus colour (work green in light, signal green in dark and on graphite surfaces), 2px offset, 4px radius.

## Components

### Buttons
- **Shape:** 6px radius, 36px tall, 14px horizontal padding, 600 weight, 1px `line-strong` border.
- **Default:** white surface, ink text; hover fills `surface-2`.
- **Primary:** one per screen. Work green with white text (light); signal green with `on-signal` text (dark). Inside the band it is always signal green with `on-signal` text, hover `signal-green-hover`.
- **Danger:** solid `danger-fill` with white text, hover `danger-fill-hover`. Icon-only danger actions use `red-soft` and attention red on hover.
- **Disabled:** 50% opacity, not-allowed cursor. Icon buttons are 34px square, muted, with a `surface-2` hover.

### Chips
- **Style:** 22px tall, 4px radius, `surface-2` fill, hairline border, mono 0.75rem. `system` variant uses sans 0.8125rem in muted.

### Cards / Containers
- **Corner Style:** 8px. **Background:** white surface. **Border:** 1px line. **Shadow:** card ambient. **Padding:** 20px, head 14px by 20px with a bottom hairline, footer on `surface-2` with a top hairline.

### Inputs / Fields
- **Style:** 38px tall, 6px radius, 1px `line-strong` border, white surface, `muted` placeholder; hover darkens border to muted. Labels are 600 at 0.875rem in `ink-2`; hints 0.8125rem muted. Search has a 16px leading icon and 260px width.
- **Focus:** 2px focus-colour outline, 2px offset. Caret takes the focus colour. Segmented control: selected segment is primary-filled, focus ring inset.

### Navigation
- Graphite rail, 38px links, 6px radius, 12px icon gap. Default `on-shell-muted`; hover and active use `shell-graphite-raised`; active icon turns signal green. Counts sit in a translucent pill. Engine status sits at the foot above a graphite hairline with a dot (signal green ok, light red `#ff7683` bad).

### Signal Flag State (signature)
Authored inline SVG, 24x16, one stroke weight, hairline edge, always followed by a text label (and exit code in mono). Running: solid signal green. Exited: slate field with white saltire. Created: slate field with white centre square. Paused: amber (`amber-flag`) and graphite quartered. Restarting: red field with amber cross. Dead: red and amber diagonal. Unknown: dashed outline in muted. A state change plays a 0.28s "hoist" wipe. Exit code 143 (SIGTERM) is treated as a normal stop, and the UI never claims why a container exited; only other non-zero codes turn the code red and tint the row. The logo is the same language: a signal-green pennant over a slate saltire square on a pale pole.

### Page Band
Graphite band with title and context line at left, actions at right, closed by a 4px bottom stripe: three segments, signal green (0-34%), slate (34-67%, `stripe-slate` light, `dark-stripe-slate` dark), white (67-100%). Disclosed deviation: no red segment, because red is reserved for attention.

### Tables, dialogs, drawers, toasts
Header row on `surface-2` in uppercase condensed label type; rows 12px by 16px with hairline dividers; attention rows tint `red-soft`. Dialogs are 420px max, drawer 440px sliding from the right with a graphite sticky header, toasts graphite at bottom right with a signal-green ok icon. Motion uses `cubic-bezier(0.16, 1, 0.3, 1)` for slide and hoist, 0.15s for hover transitions, and all animation is disabled under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep exactly one primary button per screen.
- **Do** pair every flag with its text label.
- **Do** use red only for non-zero, non-143 exits, error banners and destructive actions.
- **Do** use work green (`accent-green`) for actions on the work area and signal green on graphite surfaces.
- **Do** use JetBrains Mono only for ids, ports, times, exit codes and tags.
- **Do** use 6px radii on controls and 8px on cards and dialogs.
- **Do** keep every table row action visible when rows stack under 900px.

### Don't:
- **Don't** use big-number stat tiles or a default rounded-cards-plus-accent layout.
- **Don't** tint the shell with a hue; graphite is the shell in both schemes.
- **Don't** add a red segment to the band stripe.
- **Don't** flag exit 0 or 143 as a problem or state why a container exited.
- **Don't** convey state by colour or glyph alone.
- **Don't** introduce a third accent hue; amber appears only inside the Paused, Restarting and Dead flags.

## Not canonized

Carried by the build but not part of the system: Flag.tsx art colours are literals, not themed tokens (`#2DD4A0`, `#4B5563`, `#C42B38`, `#F5B83D`, `#1B1F24`, `#FFFFFF`, logo pole `#F2F4F6`), so flags do not shift between schemes and their red (#c42b38) differs from the themed `--red` (#b42330 light, #ff6b75 dark). Also literals in globals.css: `.btn.danger` fill and hover (#c42b38, #a82330), `.dot.bad` and `.toast.err` icon (#ff7683), the white stripe segment (#f2f4f6), and the overlay scrim. Treat them as drift to reconcile, not as the house style.
