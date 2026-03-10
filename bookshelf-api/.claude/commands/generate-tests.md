---
description: Generate comprehensive tests for a specific source file
argument-hint: file path (e.g., "src/routes/books.ts")
---

Generate comprehensive Jest tests for the file `$ARGUMENTS`.

## Instructions

1. Read the source file `$ARGUMENTS` carefully
2. Identify all exported functions, route handlers, and public interfaces
3. Create a test file at the corresponding path under `tests/`

## Test Requirements

For each route handler / function, generate:

### Success Cases
- Standard valid input
- Minimum required fields only
- All optional fields included
- Boundary values (min/max for numbers, empty strings)

### Error Cases
- Missing required fields
- Invalid field types (string where number expected)
- Non-existent referenced IDs (foreign keys)
- Invalid ID formats
- Empty request body

### Edge Cases
- Duplicate entries (if uniqueness constraints exist)
- Very long strings
- Special characters in text fields
- Concurrent operations (if applicable)

## Conventions
- Use `describe` blocks grouped by endpoint/function
- Each `it` block tests exactly one behavior
- Use descriptive test names: `it('should return 400 when title is missing')`
- Setup test data in `beforeEach`, clean in `afterEach`
- Use in-memory SQLite database for isolation
- Assert response status code, body structure, and specific values
