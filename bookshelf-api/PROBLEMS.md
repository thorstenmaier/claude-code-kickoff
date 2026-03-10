# Known Problems - Workshop Discovery List

This file documents the deliberate problems built into the BookShelf API for workshop exercises. Participants should discover these using Claude Code features (e.g., `/review-code`, security-reviewer agent).

---

## 1. Error Handler Not Registered
- **File:** `src/index.ts`
- **Issue:** `errorHandler` middleware exists in `src/middleware/errors.ts` but is never registered with `app.use()`
- **Impact:** Thrown errors (e.g., in `authors.ts`) crash with Express default HTML error page
- **Fix:** Add `app.use(errorHandler)` after all route registrations

## 2. Inconsistent Error Response Formats
- **Files:** `src/routes/books.ts`, `src/routes/authors.ts`
- **Issue:** At least 4 different error formats used across endpoints:
  - `{ message: 'Book not found' }` (books.ts)
  - `{ error: 'Title is required' }` (books.ts)
  - `'Not found'` plain text (books.ts)
  - `throw new Error('Author not found')` (authors.ts)
  - `'Name is required'` plain text (authors.ts)
- **Expected:** All errors should use `{ error: { code, message } }` format per CLAUDE.md

## 3. Inconsistent Success Response Formats
- **File:** `src/routes/books.ts`
- **Issue:** Some endpoints wrap in `{ data }`, others return raw objects/arrays:
  - GET `/books` returns raw array
  - GET `/books/:id` returns `{ data: book }`
  - POST `/books` returns raw object
  - PUT `/books/:id` returns raw object
  - DELETE `/books/:id` returns `{ message }` instead of 204 No Content
- **Expected:** Consistent `{ data, count }` or `{ data }` envelope per CLAUDE.md

## 4. Route Ordering Bug
- **File:** `src/routes/books.ts`
- **Issue:** `GET /books/search` is defined AFTER `GET /books/:id` - Express matches `:id` first, so `/search` is treated as an ID lookup and never reaches the search handler
- **Fix:** Move `/search` route before `/:id` route

## 5. Missing Input Validation
- **File:** `src/routes/books.ts`
- **Issue:** Only `title` is validated on book creation. Missing:
  - ISBN format validation
  - Rating range check (should be 1-5)
  - `published_year` sanity check
  - `pages` must be positive integer
- **Issue:** Review `rating` has no range validation (accepts -999 or 999)

## 6. Foreign Key Not Validated
- **File:** `src/routes/books.ts`
- **Issue:** `author_id` is inserted without checking if the author exists in the `authors` table. SQLite foreign key enforcement is not enabled by default.
- **Fix:** Either enable `PRAGMA foreign_keys = ON` or validate manually before insert

## 7. Orphan Data on Delete
- **File:** `src/routes/books.ts`
- **Issue:** Deleting a book does NOT delete associated reviews, leaving orphan records in the reviews table
- **Fix:** Delete reviews first, or use `ON DELETE CASCADE` in schema

## 8. No Test Database Isolation
- **File:** `tests/books.test.ts`
- **Issue:** Tests use the production filesystem database instead of an in-memory SQLite database. No `beforeEach`/`afterEach` setup. Tests depend on whatever data exists.
- **Fix:** Override `DB_PATH` env var to `:memory:` and seed test data in `beforeEach`

## 9. Sparse Test Coverage
- **File:** `tests/books.test.ts`
- **Issue:** Only 3 tests for 11 endpoints:
  - No tests for POST, PUT, DELETE books
  - No tests for authors (any endpoint)
  - No tests for reviews
  - No error case tests
  - No input validation tests

## 10. `any` Types in Production Code
- **File:** `src/routes/books.ts`
- **Issue:** `params: any[]` and `values: any[]` used despite CLAUDE.md requiring no `any` types in production code
- **Fix:** Use proper typed arrays or union types

## 11. Missing Author Endpoints
- **File:** `src/routes/authors.ts`
- **Issue:** PUT and DELETE for authors are TODO stubs - not implemented
- **Impact:** Cannot update or delete authors via API

## 12. Missing Error Classes
- **File:** `src/middleware/errors.ts`
- **Issue:** `DuplicateEntryError` and `ForeignKeyViolationError` are TODO stubs
- **Impact:** No proper error handling for duplicate entries or FK violations

## 13. No Database Shutdown
- **File:** `src/db/database.ts`
- **Issue:** No `closeDatabase()` function for graceful shutdown
- **Impact:** Database connection may not be properly closed on process exit

## 14. Missing UpdateBookInput Type
- **File:** `src/models/book.ts`
- **Issue:** TODO for `UpdateBookInput` - PUT handler uses untyped `req.body` directly
