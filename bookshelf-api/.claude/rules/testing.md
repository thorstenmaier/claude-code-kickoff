---
globs: tests/**/*.ts
---

# Testing Conventions

## Test File Naming
- Test files mirror source structure: `tests/books.test.ts` for `src/routes/books.ts`
- Integration tests use `.integration.test.ts` suffix

## Test Structure
- Use `describe` blocks for each endpoint (e.g., `describe('POST /api/books')`)
- Use `it` blocks with descriptive names starting with "should"
- Group related tests: success cases first, then error cases

## Database
- Always use in-memory SQLite for tests (`:memory:`)
- Seed test data in `beforeEach`, clean up in `afterEach`
- Never rely on data from other tests (each test is independent)

## Assertions
- Check HTTP status code first
- Check response body structure matches `{ data, error }` envelope
- Check specific field values
- For lists, check both array length and item structure
