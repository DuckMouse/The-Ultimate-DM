# Database Schema Guidance

## Purpose

This document defines the application data model boundary for V1.

It is intentionally Prisma-oriented and assumes:
- Markdown remains authoritative for story content
- Postgres stores indexed story data and app-managed entities
- Prisma owns database schema, migrations, and query modeling

## Model Overview

The V1 model set is:
- `Story`
- `StoryRoom`
- `Mini`
- `Terrain`
- `StoryMiniAssignment`
- `StoryRoomTerrainAssignment`

## Ownership Boundary

Indexed from Markdown:
- `Story`
- `StoryRoom`

DB-authored:
- `Mini`
- `Terrain`
- `StoryMiniAssignment`
- `StoryRoomTerrainAssignment`

This means:
- story content edits happen in files, not in database forms
- inventory and assignment changes happen through the app and persist in the database
- story reindexing must upsert derived records without clobbering app-owned inventory data

## Conceptual Models

### Story

Represents one normalized story indexed from a Markdown file.

Recommended fields:
- `id`
- `slug`
- `title`
- `level`
- `party`
- `duration`
- `tone`
- `status`
- `sourcePath`
- `oneLinerPremise`
- `characterHooks`
- `storyBeats`
- `midBattleEncounter`
- `endBattle`
- `moralChoice`
- `npcRoster`
- `quickReferenceNotes`
- `fullText`
- `lastIndexedAt`

### StoryRoom

Represents one parsed room block from `Combat Encounter Rooms`.

Recommended fields:
- `id`
- `storyId`
- `name`
- `purpose`
- `layout`
- `setupNotes`
- `displayOrder`

Optional derived fields:
- raw parsed mini requirements
- raw parsed terrain requirements

### Mini

Represents one reusable mini inventory record.

Recommended fields:
- `id`
- `name`
- `category`
- `isPrinted`
- `quantityPrinted`
- `notes`
- `imageUrl`
- `createdAt`
- `updatedAt`

### Terrain

Represents one reusable terrain inventory record.

Recommended fields:
- `id`
- `name`
- `category`
- `quantityOwned`
- `notes`
- `imageUrl`
- `createdAt`
- `updatedAt`

### StoryMiniAssignment

Links a mini to a story.

Recommended fields:
- `id`
- `storyId`
- `miniId`
- `quantityRequired`
- `notes`
- `createdAt`
- `updatedAt`

### StoryRoomTerrainAssignment

Links terrain to a specific story room.

Recommended fields:
- `id`
- `storyRoomId`
- `terrainId`
- `quantityRequired`
- `notes`
- `createdAt`
- `updatedAt`

## Key Relationships

- one `Story` has many `StoryRoom`
- one `Story` has many `StoryMiniAssignment`
- one `Mini` has many `StoryMiniAssignment`
- one `StoryRoom` has many `StoryRoomTerrainAssignment`
- one `Terrain` has many `StoryRoomTerrainAssignment`

## Uniqueness Constraints

Recommended uniqueness:
- `Story.id` unique
- `Story.slug` unique
- `StoryRoom` unique on `storyId + name`
- `StoryMiniAssignment` unique on `storyId + miniId`
- `StoryRoomTerrainAssignment` unique on `storyRoomId + terrainId`

These constraints prevent duplicate assignments and support deterministic upserts during reindexing.

## Indexing And Search Notes

Recommended indexed fields:
- `Story.slug`
- `Story.title`
- `Story.level`
- `Story.status`
- `Story.lastIndexedAt`
- full-text search target over story content fields if supported by the chosen Prisma/Postgres approach
- foreign keys for all assignment and room relations

Search should primarily support:
- title lookup
- slug lookup
- level filtering
- free-text search across normalized story content

## Prisma Modeling Guidance

- model `Story` and `StoryRoom` as normal Prisma models even though their content originates in Markdown
- keep parsed section content in explicit fields rather than opaque JSON where possible
- use optional fields only where the content contract allows optionality, such as `moralChoice` and `setupNotes`
- keep assignment tables narrow and relational
- avoid pushing Markdown parsing artifacts directly into the schema unless they serve a real query or UI need
- treat story reindexing as an upsert workflow keyed by the stable frontmatter `id`

## Reindex Behavior Expectations

Reindex logic should:
- read Markdown files from disk
- validate them against the story content contract
- parse canonical section content
- upsert `Story`
- replace or sync child `StoryRoom` rows for that story
- leave inventory and assignment tables intact unless a related story or room is removed by an explicit cleanup policy

## Future Expansion Triggers

Revisit the schema if V1 later grows to include:
- campaign/session instances
- room-level mini assignments
- story tags or collections
- image asset management
- multi-user ownership or permissions
