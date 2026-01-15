# BrewMaps UI Rules (React Native, iOS-first)

These rules define the visual system and interaction patterns for BrewMaps.
**Goal:** feel like a first-party iOS app (native typography, spacing, motion, and restraint).

---

## 1) Principles (non-negotiable)

* **Native first:** Prefer platform defaults and system behaviors over custom UI.
* **Restraint:** Fewer colors, fewer font sizes, fewer styles. Consistency > creativity.
* **Clarity:** Primary actions are obvious; secondary actions are quiet.
* **Accessibility:** Respect Dynamic Type, color contrast, and touch target sizes (44pt min).

---

## 2) Typography (native fonts only)

**Use the system font everywhere.** Do not import custom fonts.

### Type scale (iOS-like)

Use these text styles consistently (don’t invent new ones):

* **Large Title:** 34, weight **bold** (top-level screen titles: Map, Saved, Settings)
* **Title:** 28, weight **bold**
* **Headline:** 17, weight **semibold** (row titles, section headers if needed)
* **Body:** 17, weight **regular** (main content)
* **Callout:** 16, weight **regular** (secondary content)
* **Subheadline:** 15, weight **regular** (metadata)
* **Footnote:** 13, weight **regular** (small helper text)

### Typography rules

* Default line height: **1.2–1.35×** font size.
* Avoid all-caps.
* Avoid ultra-light weights.
* Limit to **2 weights per screen** (regular + semibold/bold).

---

## 3) Color system (simple + iOS-friendly)

### Semantic colors (preferred)

Use semantic naming; map these to light/dark values.

* `bg` (screen background)
* `surface` (cards, panels)
* `textPrimary`
* `textSecondary`
* `separator`
* `accent` (brand)
* `accentPressed`
* `danger`

### BrewMaps brand accent

* **Accent:** `#6F4E37` (coffee brown)
* **Accent Pressed:** `#5E3F2C`

### Light mode

* `bg`: `#F2F2F7` (iOS grouped background feel)
* `surface`: `#FFFFFF`
* `textPrimary`: `#000000`
* `textSecondary`: `#3C3C43` (use ~60–70% opacity feel)
* `separator`: `#C6C6C8`
* `danger`: `#FF3B30`

### Dark mode

* `bg`: `#000000`
* `surface`: `#1C1C1E`
* `textPrimary`: `#FFFFFF`
* `textSecondary`: `#EBEBF5` (use ~60–70% opacity feel)
* `separator`: `#38383A`
* `danger`: `#FF453A`

### Color rules

* Use **accent** for primary actions and key highlights only.
* Don’t use more than **1 accent** + neutrals in a single view.
* Links use **accent** (no underlines by default).

---

## 4) Spacing scale (use only these)

Use an 8-based scale for everything.

* `xs`: 4
* `sm`: 8
* `md`: 12
* `lg`: 16
* `xl`: 24
* `2xl`: 32

### Spacing rules

* Screen padding: **16** (default)
* Card padding: **16**
* Row padding vertical: **12**
* Row padding horizontal: **16**
* Section spacing: **24**
* Touch targets: **44 min height**

---

## 5) Corner radius (consistent)

* Default card/panel radius: **16**
* Buttons: **14**
* Small chips/tags: **12**
* Fully circular: only for icons/avatars

Avoid mixed radii on the same screen.

---

## 6) Borders, separators, and shadows

### Separators

* Use 1px separators for lists/settings.
* Separator color: `separator` (from semantic colors).
* Indent separators in lists (start after leading icon when applicable).

### Shadows (use sparingly)

* Prefer iOS “elevation by contrast” (surface on bg) over heavy shadows.
* If needed: **very soft** shadow on floating panels only (e.g., map bottom sheet).

---

## 7) Buttons (one primary style)

### Primary (filled)

* Background: `accent`
* Pressed: `accentPressed`
* Text: white
* Height: **48**
* Radius: **14**
* Horizontal padding: **16**
* Font: **17 semibold**

### Secondary

* “Bordered” style:

  * Background: `surface`
  * Border: `separator`
  * Text: `accent`
  * Same height and radius as primary

### Button rules

* Only **one** primary button per screen when possible.
* Avoid gradients.
* Use subtle haptics on primary actions when available.

---

## 8) Lists & Settings (iOS grouped style)

* Settings screen uses **grouped sections**.
* Rows:

  * Left: icon (optional) + title
  * Right: value / chevron / toggle
* Use `surface` containers on `bg`.
* Use separators inside each group.

---

## 9) Map screen UI rules

* Map fills full screen.
* Controls float above map in a `surface` panel with radius 16.
* “Search this area” is **primary**.
* Avoid clutter: max **1–2** floating controls visible at once.
* Use a bottom sheet for selected shop preview.

---

## 10) Icons

* Prefer SF-symbol-like icons (simple, filled/outline consistently).
* Keep icon sizes consistent:

  * Row icons: **20–22**
  * Tab icons: **24**
* Don’t mix icon sets.

---

## 11) Motion & feedback

* Keep animations subtle and quick.
* Use haptics for:

  * Save/unsave
  * Share
  * Primary CTA taps (light)

---

## 12) Implementation notes (for Windsurf prompts)

When generating UI code:

* Use semantic tokens from this file (colors/spacing/radius).
* Do not introduce new font families, random colors, or arbitrary spacing.
* Prefer native behaviors and platform conventions.
* Keep components small and reusable (`<PrimaryButton/>`, `<SettingRow/>`, `<Card/>`).
