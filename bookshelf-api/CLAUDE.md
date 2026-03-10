# BookShelf API - Project Instructions

## Overview
A TypeScript/Express REST API for managing a book collection, backed by SQLite.

## Tech Stack
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database:** SQLite via better-sqlite3
- **Testing:** Jest + Supertest
- **IDs:** UUID v4

## Project Structure
```
src/
  index.ts          - Express app entry point
  routes/           - Route handlers (books.ts, authors.ts)
  models/           - TypeScript interfaces
  db/
    database.ts     - SQLite connection and table setup
    seed.ts         - Sample data seeding script
tests/              - Jest test files
```

## Coding Conventions

### API Design
- All endpoints return JSON with `{ data, error }` envelope format
- Use HTTP status codes correctly: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found
- Collection endpoints return `{ data: [...], count: number }`
- Single resource endpoints return `{ data: {...} }`
- Error responses return `{ error: { code: string, message: string } }`

### Error Handling
- All errors must use custom Error classes (see src/middleware/errors.ts)
- Never throw raw Error objects in route handlers
- Use a global error handler middleware, never handle errors inline with res.status().send()

### TypeScript
- Strict mode enabled - no `any` types in production code
- All function parameters and return types must be explicitly typed
- Use interfaces for data shapes, types for unions/intersections

### Database
- All SQL queries use parameterized statements (never string concatenation)
- Foreign key constraints must be validated before insert/update
- Use transactions for multi-table operations

### Testing
- Every route handler must have corresponding tests
- Use a separate test database (`:memory:` for tests)
- Test both success and error cases
- Test input validation edge cases
