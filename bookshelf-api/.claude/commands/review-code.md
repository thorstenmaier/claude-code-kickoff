---
description: Perform a structured code review of the BookShelf API
---

Perform a thorough code review of the BookShelf API project. Check each category below and report findings with file paths and line numbers.

## Review Checklist

### 1. Error Handling
- [ ] All route handlers use custom error classes (not raw `throw new Error()`)
- [ ] All endpoints return `{ data, error }` envelope format consistently
- [ ] Global error handler middleware is present and catches all errors
- [ ] No unhandled promise rejections in async code
- [ ] Proper HTTP status codes (400, 404, 500)

### 2. Type Safety
- [ ] No `any` types in production code
- [ ] All function parameters have explicit types
- [ ] All return types are explicit
- [ ] Interfaces match actual database schema
- [ ] Input validation types are used before database operations

### 3. SQL & Database
- [ ] All queries use parameterized statements (no string concatenation)
- [ ] Foreign key references are validated before insert/update
- [ ] Cascade deletes are handled (no orphan data)
- [ ] Transactions used for multi-table operations
- [ ] Database is properly closed on shutdown

### 4. API Design
- [ ] Consistent response format across all endpoints
- [ ] Route ordering is correct (specific before parametric)
- [ ] Pagination support for list endpoints
- [ ] Input validation on all POST/PUT endpoints

### 5. Test Coverage
- [ ] All route handlers have tests
- [ ] Both success and error paths are tested
- [ ] Test database is isolated from production
- [ ] Edge cases tested (empty input, invalid IDs, duplicate data)

## Output Format
For each issue found, report:
- **Severity:** Critical / Warning / Suggestion
- **File:** path and line number
- **Issue:** what's wrong
- **Fix:** recommended solution
