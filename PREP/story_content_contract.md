# Story Content Contract

## Purpose

This document defines the canonical shape for every story in this repository.

The goals of the contract are:
- keep all stories uniform enough for machine parsing
- preserve human readability for DM prep and table use
- make validation failures obvious instead of leaving the app to guess
- ensure the app can reliably extract metadata, core sections, and encounter room setup details

This is the central PREP document for the repo. Other PREP docs and agent files should treat it as the source of truth for story structure.

## Required Frontmatter

Every story file must begin with YAML frontmatter.

Required fields:
- `id`
- `title`
- `slug`
- `level`
- `party`
- `duration`
- `tone`
- `status`

### Field Expectations

- `id`
  - stable unique identifier for the story
  - must not change once assigned
  - used by the app and database as the canonical story key
- `title`
  - human-readable story title
- `slug`
  - URL-safe identifier
  - must be unique across the repo
- `level`
  - intended player level or level band
- `party`
  - intended party size guidance
- `duration`
  - intended play duration
- `tone`
  - concise tone descriptor or short list of descriptors
- `status`
  - lifecycle marker such as `draft`, `ready`, or `archived`

## Required Section Order

Every story must include the following sections in this exact order:

1. `## One-Liner Premise`
2. `## Character Hooks`
3. `## Story Beats`
4. `## Mid-Battle Encounter`
5. `## End Battle`
6. `## NPC Roster`
7. `## Quick Reference Notes`
8. `## Combat Encounter Rooms`

### Optional Section

The following section is optional:
- `## The Moral Choice`

If present, it must appear after `## End Battle` and before `## NPC Roster`.

## Section Rules

- Heading depth for all canonical sections must be `##`.
- Required section names must match exactly.
- Additional sections are discouraged.
- If an additional section is truly necessary, it must not interrupt the required order.
- `## Combat Encounter Rooms` must always be the final top-level section in the file.

## Combat Encounter Rooms Format

`## Combat Encounter Rooms` is required because the app needs a consistent place to read room setup requirements.

Each room must use the following repeated block shape:

### Room Name

- **Purpose**: short description of the encounter or scene role
- **Layout**: short room or battlefield description
- **Minis**:
  - list of required specific minis or mini categories
- **Terrain**:
  - list of required terrain pieces or terrain categories
- **Setup Notes**: optional DM-facing setup notes

### Parsing Rules

- Each room begins with a `###` heading.
- Each room must contain:
  - `**Purpose**:`
  - `**Layout**:`
  - `**Minis**:`
  - `**Terrain**:`
- `**Setup Notes**:` is optional.
- `Minis` and `Terrain` should be written as bullet lists immediately below their labels.
- Empty labels are not valid. If a room has no minis or no terrain, use an explicit bullet such as `- None`.

## Validation Rules

Stories are invalid if any of the following are true:
- YAML frontmatter is missing
- any required frontmatter field is missing
- `id` is duplicated across stories
- `slug` is duplicated across stories
- any required top-level section is missing
- required sections are out of order
- `## Combat Encounter Rooms` is not the final top-level section
- `## The Moral Choice` appears in the wrong position
- canonical headings use the wrong heading depth
- a combat room block is missing a required field
- a combat room block cannot be parsed into a room name, purpose, layout, minis, and terrain

## Normalization Rules

When normalizing an existing story:
- preserve story intent, tone, and play structure
- do not rewrite the story into a different format
- rename and reorder headings into the canonical contract
- add frontmatter without changing the story's meaning
- add missing room structure only when the source material clearly supports it
- if required room details are genuinely absent, flag the story for follow-up instead of inventing unsupported specifics
