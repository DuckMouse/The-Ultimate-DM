# Implementation Plan

## Purpose

This document captures the recommended build order for V1 after the PREP and agent bootstrap is complete.

The order matters because later app work depends on a stable story contract and normalized content.

## Vertical Slice Order

1. normalize stories
2. scaffold app
3. build story validation and indexing
4. build story browse and detail
5. build mini inventory
6. build terrain inventory
7. build assignments

## Phase Details

### 1. Normalize Stories

Goal:
- bring existing story files into the canonical content contract

Acceptance criteria:
- every story has required frontmatter
- every story has required sections in the correct order
- `The Moral Choice` is optional and valid when present
- `Combat Encounter Rooms` exists and is the final section
- room blocks follow the agreed parsing structure

Dependency notes:
- this phase must complete before parser and indexing work can be trusted

### 2. Scaffold App

Goal:
- establish the fixed V1 stack and local runtime

Acceptance criteria:
- Next.js app exists
- Tailwind is configured
- Prisma is configured
- Postgres is available through Docker Compose
- project can boot locally in the intended stack

Dependency notes:
- does not require the full UI yet
- should be done after the content contract is stable

### 3. Build Story Validation And Indexing

Goal:
- read story files, validate them, and index them into Postgres

Acceptance criteria:
- app can scan story files from disk
- validation reports structural errors clearly
- stories and rooms can be upserted through Prisma
- reindexing preserves stable story IDs

Dependency notes:
- depends on normalized stories and Prisma/Postgres setup

### 4. Build Story Browse And Detail

Goal:
- expose indexed stories in a useful read-focused UI

Acceptance criteria:
- user can browse stories
- user can search stories
- story detail renders canonical sections
- room setup content is clearly displayed

Dependency notes:
- depends on indexed story data being reliable

### 5. Build Mini Inventory

Goal:
- support mini management in the app

Acceptance criteria:
- user can create, edit, and delete minis
- user can view printed state and quantity
- mini records persist correctly in Postgres

Dependency notes:
- independent of terrain, but both should follow the same admin patterns

### 6. Build Terrain Inventory

Goal:
- support reusable terrain management in the app

Acceptance criteria:
- user can create, edit, and delete terrain
- user can manage quantities
- terrain records persist correctly in Postgres

Dependency notes:
- should align with the mini inventory UX where possible

### 7. Build Assignments

Goal:
- connect inventory records to stories and rooms

Acceptance criteria:
- minis can be assigned to stories
- terrain can be assigned to story rooms
- assignment changes are visible in story and inventory views
- assignment uniqueness rules are enforced

Dependency notes:
- depends on stories, rooms, minis, and terrain all existing in stable models

## Execution Notes

- prefer vertical slices over broad incomplete scaffolding
- validate early so malformed stories do not leak into UI assumptions
- keep story content ownership in files and app-owned entities in the database
- avoid skipping ahead to inventory or UI polish before normalization and indexing are trustworthy
