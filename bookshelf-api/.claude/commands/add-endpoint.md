---
description: Generate a complete CRUD endpoint for a new resource
argument-hint: resource name (e.g., "reviews", "categories")
---

Create a complete CRUD REST endpoint for the resource "$ARGUMENTS" in the BookShelf API.

Follow these steps:

1. **Model**: Create `src/models/$ARGUMENTS.ts` with:
   - Main interface (e.g., `Review`)
   - `Create${Resource}Input` interface
   - `Update${Resource}Input` interface

2. **Route**: Create `src/routes/$ARGUMENTS.ts` with:
   - GET `/api/$ARGUMENTS` - List all (with optional query filters)
   - GET `/api/$ARGUMENTS/:id` - Get by ID
   - POST `/api/$ARGUMENTS` - Create new
   - PUT `/api/$ARGUMENTS/:id` - Update existing
   - DELETE `/api/$ARGUMENTS/:id` - Delete

3. **Database**: Add the table creation to `src/db/database.ts`

4. **Register**: Add the router to `src/index.ts`

5. **Tests**: Create `tests/$ARGUMENTS.test.ts` with tests for all endpoints

**Important conventions to follow:**
- All responses use `{ data, error }` envelope format
- Use UUID v4 for IDs
- Include `created_at` and `updated_at` timestamps
- Validate required fields and return proper error responses
- Use parameterized SQL queries (never string concatenation)
- Use custom error classes for error handling
