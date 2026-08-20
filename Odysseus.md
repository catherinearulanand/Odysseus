# Smart Classroom System — Design & Style Instructions
### For Antigravity / AI build agent — applies to every screen in the Build Guidelines doc

---

## 1. Design Philosophy

Minimalist, monochrome, high-legibility. No color accents, no gradients, no decorative elements. The interface should feel like a well-typeset document — quiet, precise, and easy to scan under time pressure (this is a scheduling tool people will use quickly, between classes). Every visual choice should serve legibility first.

**Do not** introduce blue links, colored status badges, or brand accent colors unless explicitly instructed later. If a status needs to be distinguished (e.g., "conflict" vs. "available"), do it with weight, size, or icon shape — not hue.

---

## 2. Color System (Grayscale Only)

All colors sit on a single black-to-white grayscale ramp. No hue, no saturation — pure neutral grays only (equal R/G/B values).

| Token | Hex | Usage |
|---|---|---|
| `color-ink` | `#1A1A1A` | Primary text, headings, icons |
| `color-charcoal` | `#333333` | Secondary text, body copy on white |
| `color-slate` | `#5C5C5C` | Tertiary text, placeholder text, disabled labels |
| `color-border` | `#D0D0D0` | Dividers, input borders, table gridlines |
| `color-surface-alt` | `#F2F2F2` | Card backgrounds, hover states, subtle section fills |
| `color-surface` | `#FAFAFA` | Page background (never pure white — reduces glare) |
| `color-white` | `#FFFFFF` | Card/panel backgrounds sitting on `color-surface` |
| `color-focus` | `#000000` | Keyboard focus outline only (pure black, 2px) |

**Rules:**
- Never use pure black (`#000000`) for text or backgrounds — reserve it only for the focus outline. `color-ink` (`#1A1A1A`) is the darkest text tone; it reads as black but is slightly softer on-screen.
- Never use pure white (`#FFFFFF`) as the page background — use `color-surface` (`#FAFAFA`). Reserve pure white for cards/panels that need to lift off the page background.
- No colored states (red/green/yellow). Represent "conflict," "available," "booked," etc. through **weight + icon + label text**, e.g., a filled vs. outlined dot, bold vs. regular weight, "Booked" vs. "Available" text — never through color alone.
- Contrast requirement: **all body text must meet WCAG AA — minimum 4.5:1 contrast** against its background. `color-ink` on `color-surface` and `color-charcoal` on `color-white` both pass; verify any new pairing before shipping.
- Buttons/CTAs: `color-ink` background with `color-white` text (primary action), or `color-white` background with `color-ink` 1px border and `color-ink` text (secondary action). No filled color buttons.

---

## 3. Typography

### 3.1 Typeface

**Times New Roman** is the primary typeface across the entire site — headings, body, labels, buttons, table data. This is a deliberate, singular choice: no pairing with a sans-serif for contrast, no "display face." Consistency across every role reinforces the minimalist, document-like feel.

```css
font-family: "Times New Roman", Times, Georgia, serif;
```

Include `Georgia` as a fallback ahead of generic `serif` — it's the closest widely-available serif to Times New Roman on systems where the exact font isn't installed (e.g., some Linux/Android environments), so legibility degrades gracefully rather than falling back to a generic system serif.

### 3.2 Type Scale

| Role | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| H1 (page title) | 32px / 2rem | 700 (Bold) | 1.2 | 0 |
| H2 (section header) | 24px / 1.5rem | 700 (Bold) | 1.25 | 0 |
| H3 (card/panel title) | 19px / 1.1875rem | 700 (Bold) | 1.3 | 0 |
| Body | 17px / 1.0625rem | 400 (Regular) | 1.6 | 0 |
| Body — small / labels | 14px / 0.875rem | 400 (Regular) | 1.5 | 0.01em |
| Caption / metadata | 13px / 0.8125rem | 400 (Regular), italic where noted | 1.4 | 0.01em |
| Button text | 16px / 1rem | 700 (Bold) | 1 | 0.02em |
| Table data | 15px / 0.9375rem | 400 (Regular) | 1.5 | 0 |

**Rules:**
- Body text minimum is **16px** on any screen with dense scheduling data (timetable grid, teacher list) — never drop below this for primary content, only for captions/metadata (13px floor).
- Use **bold weight (700)**, not size alone, to distinguish headers, labels (`Status:`, `Location:`), and emphasis — Times New Roman's serif strokes stay legible at bold weight better than most typefaces, so lean on it.
- Avoid italic for anything except captions/citations — italic serif at small sizes on-screen loses legibility faster than most weight/size changes.
- Line height of **1.6** on body copy is mandatory — Times New Roman is a dense text face; tight leading (below 1.4) makes paragraphs feel cramped on-screen (unlike in print).
- Line length: cap body text containers at **65–75 characters per line** (roughly 600–700px at 17px) — long unbroken lines of serif text are harder to track on-screen than in print.

### 3.3 Legibility Guardrails

- Never set body text lighter than `color-charcoal` (`#333333`) — `color-slate` (`#5C5C5C`) is for tertiary/disabled text only, and even then must clear 4.5:1 contrast against its background.
- No letter-spacing tightening (negative tracking) — Times New Roman's serifs need normal or slightly open spacing to stay crisp at small sizes.
- No all-caps body text — reserve for short labels/eyebrows only (e.g., "AVAILABLE"), max 1–2 words, with `letter-spacing: 0.04em` to compensate for reduced lowercase legibility cues.
- On the Student Timetable grid and Teacher's Slot panel specifically (highest information density in the product): use the **Table data** row size (15px) as the floor, and prioritize whitespace/padding over shrinking type further if space is tight — reduce column count or wrap to a second row instead of shrinking text.

---

## 4. Layout & Spacing (Supporting the Minimalist Direction)

- **No decorative elements**: no accent lines under titles, no color bars, no sidebar stripes, no gradients. Separate sections with whitespace or a 1px `color-border` rule, never a thick accent.
- Spacing scale: use multiples of **8px** (8 / 16 / 24 / 32 / 48 / 64) consistently across margins, padding, and gaps — do not mix arbitrary values.
- Cards/panels: `color-white` background, 1px `color-border`, no drop shadow by default (a very subtle shadow — `0 1px 3px rgba(0,0,0,0.06)` — is acceptable if a panel needs to visually lift, e.g., a modal).
- Border radius: keep minimal and consistent — either **0px** (sharp, document-like) or a small **4px** across all components. Pick one and apply it everywhere; do not mix radii.
- Keyboard focus: every interactive element must show a visible `2px solid color-focus` outline on `:focus-visible` — required given the monochrome palette removes color as a focus cue.

---

## 5. Applying This to Specific Screens (from the Build Guidelines)

| Screen | Notes |
|---|---|
| **Login Page** | Centered card, `color-white` on `color-surface`, H1 in Times New Roman bold, no logo color — if a logo/mark is needed, render it in `color-ink` monochrome |
| **Teacher's Slot Panel** | Each teacher as a row/card with clear label:value pairs (`Preference Rate:`, `Booked Slot:`, `Location:`) — bold labels, regular values, no color-coded availability; use an outlined vs. filled dot icon instead |
| **Student Timetable Grid** | Table data type scale, `color-border` gridlines, blank cells at `color-surface-alt`, filled cells at `color-white` with 1px border — no color fill per teacher/subject |
| **Syllabus Setting Page** | Standard body/label typography for form fields; sequence numbers in bold Times New Roman, not a colored numbered-badge |

---

## 6. Scoped Exception: Odysseus Landing/Auth Theme + Teacher Gradient Cards

**This section overrides §2–§4 for two specific contexts only.** Everything else in this document (grayscale-only, no gradients, no color-coded status) still governs the rest of the product — the timetable grid chrome, forms, buttons, and all other screens.

### 6.1 Why this exception exists

The Landing Page, Sign-In Page, and the app shell of the Main Page were specified as a deliberately **black, elegant, professional** brand moment (huge "Odysseus" wordmark) — this goes beyond the earlier "light shade of black or gray" guidance and calls for true near-black. Separately, the Teacher's Slot cards were specified as **colorful gradients**, one per teacher, used as a functional visual identity (matching gradient in the card and in the assigned timetable cell) — this is a deliberate, scoped use of color for a real interaction purpose (fast visual scanning across a filled week), not decoration.

Both are treated as intentional carve-outs rather than contradictions of the base system.

### 6.2 Landing / Sign-In / App-Shell Theme (Dark)

| Token | Hex | Usage |
|---|---|---|
| `color-shell-bg` | `#0A0A0A` | Landing Page, Sign-In Page background, and the persistent app-shell chrome around the Main Page's two panes |
| `color-shell-text` | `#F5F5F5` | "Odysseus" wordmark and any text sitting directly on `color-shell-bg` |
| `color-shell-muted` | `#8A8A8A` | Secondary text on dark background (e.g. disabled "Teacher" button label) |
| `color-shell-border` | `#2A2A2A` | Dividers/input borders on dark background (sign-in form fields) |

**Rules:**
- `color-shell-bg` (`#0A0A0A`) is the one place in the product allowed to read as true black — do not use it anywhere outside the Landing Page, Sign-In Page, and Main Page shell chrome.
- The "Odysseus" wordmark uses `--font-family-base` (Times New Roman) at a size that dominates the Landing Page viewport (treat as its own scale step, larger than H1 — e.g. `clamp(4rem, 12vw, 9rem)`), with wide letter-spacing (`0.03–0.05em`) for the elegant/editorial feel requested. On the Main Page it's pinned top-left at a much smaller size (roughly H2 scale) — same typeface and spacing ratio, just scaled down.
- The disabled "Teacher" button: `color-shell-muted` text, no gradient, no hover state — it should read as clearly inert.
- Content *inside* the two panes on the Main Page (timetable grid cells, form fields on Sign-In) still follows the light grayscale system from §2 for their own backgrounds — only the page chrome around them is dark. Treat it as a dark frame around light content panels, not an all-dark interior.

### 6.3 Teacher Gradient Card Palette

Use a **fixed, pre-defined palette** rather than generating gradients dynamically — this avoids two teachers ending up with visually similar colors, which would defeat the purpose of using color as an identity cue.

| Gradient name | CSS | Suggested use |
|---|---|---|
| `gradient-pink` | `linear-gradient(135deg, #F6A6C1, #E8568A)` | e.g. Von Neumann, per your example |
| `gradient-blue` | `linear-gradient(135deg, #8FC7F0, #3E7DBF)` | — |
| `gradient-amber` | `linear-gradient(135deg, #F5C877, #E08A2B)` | — |
| `gradient-teal` | `linear-gradient(135deg, #8CE0D0, #2E9E8A)` | — |
| `gradient-violet` | `linear-gradient(135deg, #C7A6F0, #8A4FD1)` | — |
| `gradient-coral` | `linear-gradient(135deg, #F5A28C, #E0623E)` | — |

**Rules:**
- Assign gradients once per teacher (by an admin, at teacher onboarding) from this fixed set — do not let the system auto-generate arbitrary hues.
- Text on a gradient card (`teacher name`, `preference rate`, `booked count`, `location`) must stay legible: use `#1A1A1A`-equivalent dark text on the lighter gradients (`pink`, `amber`, `teal`) and white/near-white text on the deeper gradients (`blue`, `violet`, `coral`) — verify 4.5:1 contrast against the gradient's midpoint for each pairing before shipping.
- The exact same gradient must render in two places: the teacher's card in the left pane, and the assigned cell in the right-pane timetable grid once that teacher is selected — this visual match is the entire point of the system (a student scans the week and recognizes "pink = Von Neumann" without reading text).
- Typography on these cards still uses Times New Roman per §3, at the **Body — small / labels** or **Table data** scale — the gradient carries the color signal, type stays consistent with the rest of the product.
- Cards for teachers at 65/65 capacity (fully booked for that slot) should desaturate/grey their gradient rather than remove it, so the teacher's identity color stays recognizable even when unselectable.

---

## 7. Summary Token Block (for direct use in code)

```css
:root {
  --color-ink: #1A1A1A;
  --color-charcoal: #333333;
  --color-slate: #5C5C5C;
  --color-border: #D0D0D0;
  --color-surface-alt: #F2F2F2;
  --color-surface: #FAFAFA;
  --color-white: #FFFFFF;
  --color-focus: #000000;

  --font-family-base: "Times New Roman", Times, Georgia, serif;

  --font-size-h1: 2rem;
  --font-size-h2: 1.5rem;
  --font-size-h3: 1.1875rem;
  --font-size-body: 1.0625rem;
  --font-size-body-small: 0.875rem;
  --font-size-caption: 0.8125rem;
  --font-size-button: 1rem;
  --font-size-table: 0.9375rem;

  --line-height-body: 1.6;
  --spacing-unit: 8px;
  --radius: 4px; /* or 0px — pick one project-wide */

  /* Scoped exception — Landing/Sign-In/App-shell only, see §6 */
  --color-shell-bg: #0A0A0A;
  --color-shell-text: #F5F5F5;
  --color-shell-muted: #8A8A8A;
  --color-shell-border: #2A2A2A;

  /* Scoped exception — Teacher gradient cards only, see §6.3 */
  --gradient-pink: linear-gradient(135deg, #F6A6C1, #E8568A);
  --gradient-blue: linear-gradient(135deg, #8FC7F0, #3E7DBF);
  --gradient-amber: linear-gradient(135deg, #F5C877, #E08A2B);
  --gradient-teal: linear-gradient(135deg, #8CE0D0, #2E9E8A);
  --gradient-violet: linear-gradient(135deg, #C7A6F0, #8A4FD1);
  --gradient-coral: linear-gradient(135deg, #F5A28C, #E0623E);
}
```