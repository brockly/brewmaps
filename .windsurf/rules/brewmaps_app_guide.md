# BrewMaps – App Guide

## Overview

**BrewMaps** helps people quickly discover great coffee shops nearby with minimal friction.
The app prioritizes **speed, clarity, and local discovery** over exhaustive reviews.

**Core promise:**

> *Open the app → see nearby coffee → get directions.*

---

## Core Screens & Features

### 1) Map (Home)

**Purpose:** Primary discovery surface

#### What users can do

* View nearby coffee shops on a map
* See their current location
* Pan/zoom to explore other areas
* Tap a coffee pin to preview the shop
* Search for coffee in the visible area

#### Key UI elements

* Full-screen map
* Floating surface panel with:

  * **Primary CTA:** “Search this area”
  * Optional location recenter button
* Coffee shop pins (simple, uncluttered)
* Bottom sheet preview on pin selection

#### Design principles

* Map always feels responsive
* No visual clutter
* Maximum of 1–2 floating controls visible
* Clear hierarchy: map → preview → details

---

### 2) Coffee Shop Details

**Purpose:** Decide if this place is worth visiting

#### What users can do

* View shop name, address, and basic info
* See high-level rating or summary (if available)
* Save the shop to their collection
* Share the shop
* Open navigation to the shop

#### Primary actions

* **Save / Unsave**
* **Navigate**
* Share (secondary)

#### Design principles

* Presented as a sheet (map context preserved)
* Clean, readable layout
* One clear primary action at a time
* Avoid overwhelming users with data

---

### 3) Saved

**Purpose:** Personal coffee list

#### What users can do

* View saved coffee shops
* Quickly revisit favorites
* Tap a shop to view details again

#### Key UI elements

* iOS-style list
* Empty state when no shops are saved
* Optional sort (distance, name – later version)

#### Design principles

* Fast access
* Calm, list-based layout
* Feels like a native iOS list (not a card feed)

---

### 4) Settings

**Purpose:** Lightweight customization and app management

#### Key settings categories

* **Discovery**

  * Search radius
  * Open-now filter
* **Map**

  * Map style (standard / satellite)
  * Show my location
* **App Preferences**

  * Default navigation app
  * Units (miles / km)
  * Theme (system / light / dark)
* **Data & Privacy**

  * Location permission status
  * Clear saved locations
* **About**

  * App version
  * Privacy policy
  * Feedback / contact
  * Rate BrewMaps

#### Design principles

* iOS grouped settings style
* Familiar patterns (toggles, chevrons)
* No unnecessary customization

---

## Core User Flows

### Discover coffee

1. Open app
2. Map centers on nearby area
3. Tap “Search this area”
4. Tap a coffee pin
5. View preview → open details
6. Navigate or save

### Save a favorite

1. Select a coffee shop
2. Tap “Save”
3. Haptic confirmation
4. Shop appears in Saved tab

### Revisit saved shop

1. Open Saved tab
2. Tap shop
3. View details or navigate

---

## MVP Feature Boundaries (Important)

**Included in v1**

* Map-based discovery
* Coffee shop details
* Save / unsave
* Navigation handoff
* Basic settings
* Dark mode support

**Explicitly excluded from v1**

* User accounts / sign-in
* Reviews or comments
* Social features
* Advanced filters
* Paid features

---

## Design & UX Principles

* iOS-first interaction patterns
* Native typography and spacing
* Minimal branding; system UI first
* One primary action per screen
* Accessibility-friendly defaults

---

## Success Criteria (What “done” looks like)

* App feels immediately familiar to iOS users
* Users can find coffee within 10 seconds
* No UI feels “custom for no reason”
* Works equally well in light and dark mode
* Stable, predictable navigation

---

## Notes for AI-Assisted Development (Windsurf)

* Follow brewmaps_ui*_*rules.md strictly
* Match existing screens exactly when adding new ones
* Avoid introducing new colors, fonts, or spacing
* Prefer native behaviors over custom animations
* Keep components small and reusable
