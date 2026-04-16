# Design Rules

## Design Goals

The app should feel:
- calm
- readable
- practical
- story-first
- utility-first
- fast for inventory admin

The UI should help a DM prep and run games, not impress them with decorative chrome.

## Core Principles

- readability beats novelty
- long-form story content must stay comfortable to scan
- inventory workflows must feel fast and low-friction
- setup-critical information must never be buried behind unnecessary interactions
- visual hierarchy should come from typography, spacing, and layout before color

## Layout Rules

### Story List

- prioritize title, level, tone, and status as the key scanning signals
- keep list rows or cards compact enough for browsing many stories
- avoid overly tall cards with repeated metadata
- support quick entry into story detail

### Story Detail

- render canonical sections in the contract order
- keep metadata visible near the top
- separate long-form content from setup/inventory side information
- assigned minis should be easy to find without interrupting story reading

### Room Setup Display

- `Combat Encounter Rooms` should read like a setup guide, not a blob of prose
- room name, purpose, minis, and terrain should be immediately visible
- layout and setup notes should remain readable without excessive expansion
- room-level terrain assignments should be obvious and scannable

### Mini Inventory

- optimize for quick scanning and editing
- printed state and quantity should be visible without opening a detail page
- assignment actions should be easy to trigger

### Terrain Inventory

- same usability standard as mini inventory
- emphasize category, quantity, and room relevance
- avoid forcing the user into overly nested navigation

## Tailwind Usage Principles

- use Tailwind for layout, spacing, typography, color, and component states
- prefer consistent utility patterns over ad hoc one-off styling
- create reusable app-level patterns instead of scattering bespoke combinations everywhere
- keep visual systems lightweight and easy to maintain

## Typography And Spacing

- typography should carry most of the information hierarchy
- story titles and room names should be visually strong
- section content should remain comfortable for sustained reading
- spacing should separate reading zones from management zones
- do not compress story detail pages into dense admin tables

## Color Rules

- default to restrained neutrals
- use color sparingly and with meaning
- reserve stronger accents for status, warnings, or critical actions
- do not apply fantasy-themed colors purely for decoration

## Anti-Patterns

Avoid:
- over-themed fantasy clutter
- hiding setup-critical info
- dense unreadable story cards
- visual noise from unnecessary borders, gradients, or ornamental motifs
- admin-heavy layouts that make story reading uncomfortable
- story-reader layouts that make inventory tasks slow

## Success Standard

The design is correct when:
- a DM can comfortably read a story for prep
- a DM can quickly find what minis and terrain are required
- inventory updates feel efficient
- the UI feels organized without feeling sterile or over-designed
