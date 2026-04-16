# App Spec V1

## Problem Statement

The repo already contains playable story content, but it is not yet structured for reliable app consumption or for managing the physical pieces needed to run those stories.

The app exists to support DM prep and session-running by:
- making stories searchable and easy to browse
- making normalized story content readable in a consistent way
- tracking mini inventory
- tracking terrain inventory
- connecting stories and combat rooms to the physical pieces needed at the table

## V1 User Goals

V1 must support the following workflows:
- browse and search stories
- inspect normalized story details
- manage minis
- manage terrain
- assign minis to stories
- assign terrain to combat encounter rooms

## Core Product Rules

- story Markdown files are the source of truth for story content
- Postgres stores indexed story data plus app-managed inventory and assignment data
- the stack is:
  - Next.js
  - React
  - Tailwind CSS
  - Prisma
  - Postgres
  - Docker Compose
- the app must validate story structure instead of guessing around malformed files
- story IDs from frontmatter are the canonical references used across the app and database

## Primary Views

V1 should provide:
- a story list and search view
- a story detail view
- a combat encounter room view or room panels within story detail
- a mini inventory admin view
- a terrain inventory admin view

## Story Experience

The story experience should:
- surface frontmatter metadata clearly
- render canonical sections in a predictable order
- show `The Moral Choice` only when present
- show combat encounter rooms as structured setup information, not as raw ungrouped text
- show assigned minis alongside the story
- show assigned terrain at the room level

## Inventory Experience

The inventory experience should:
- make it easy to scan what is owned or printed
- support creation, editing, and deletion of minis and terrain
- support assignment workflows without forcing users to edit Markdown by hand for every inventory change

## System Boundaries

Markdown-authored:
- story metadata
- story narrative content
- combat encounter room definitions

Database-authored:
- indexed story rows derived from Markdown
- mini inventory
- terrain inventory
- story-to-mini assignments
- room-to-terrain assignments

## Out Of Scope For V1

The following are explicitly out of scope:
- auth
- multi-user collaboration
- story editing inside the app
- automated story generation
- campaign scheduling

## Success Criteria

V1 is successful when:
- all stories can be validated against the content contract
- stories can be indexed and searched reliably
- a DM can look up a story and immediately see its required minis and terrain
- a DM can manage inventory and assignments without changing the app stack or data model
