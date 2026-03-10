---
description: Guidelines for database schema changes and migrations in the BookShelf API
user-invocable: false
disable-model-invocation: false
---

# Database Migration Skill

This skill provides guidance for safely modifying the SQLite database schema. Claude should automatically apply these guidelines whenever database changes are needed.

## When This Applies
- Adding new tables
- Adding or removing columns
- Changing column types or constraints
- Adding indexes
- Modifying foreign key relationships

## Migration Steps

### 1. Plan the Change
- Document what changes are needed and why
- Identify affected tables and relationships
- Check for existing data that might be impacted

### 2. Update Schema in database.ts
- Add new table creation statements to `initializeTables()`
- Use `IF NOT EXISTS` for all CREATE TABLE statements
- For column additions, use ALTER TABLE (SQLite limitations apply)
- Always include `created_at` and `updated_at` columns on new tables

### 3. Update Models
- Create or update TypeScript interfaces in `src/models/`
- Ensure interfaces match the new schema exactly
- Add `Create*Input` and `Update*Input` interfaces

### 4. Update Seed Data
- Add sample data for new tables in `src/db/seed.ts`
- Maintain referential integrity with existing seed data
- Include at least 3-5 records for realistic testing

### 5. Update Routes
- Create route handlers for new tables
- Update existing handlers if columns changed
- Register new routers in `src/index.ts`

### 6. Update Tests
- Add tests for new endpoints
- Update existing tests if response shapes changed
- Test foreign key constraints and cascading behavior

## SQLite Limitations
- Cannot DROP COLUMN (before SQLite 3.35.0)
- Cannot ALTER COLUMN type
- Cannot add NOT NULL column without default to existing table
- Workaround: Create new table, copy data, drop old, rename new

## Naming Conventions
- Table names: lowercase, plural (`books`, `authors`, `reviews`)
- Column names: lowercase, snake_case (`published_year`, `author_id`)
- Foreign keys: `{referenced_table_singular}_id` (e.g., `book_id`, `author_id`)
- Timestamps: `created_at`, `updated_at` (ISO 8601 format)
