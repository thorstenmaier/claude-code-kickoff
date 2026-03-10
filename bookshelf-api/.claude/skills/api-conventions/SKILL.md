---
description: API design conventions and response format standards for the BookShelf REST API
user-invocable: true
---

# API Conventions Skill

This skill defines the standard conventions for all REST API endpoints in the BookShelf project.

## When to Use
Apply these conventions whenever:
- Creating a new API endpoint
- Modifying an existing endpoint's response format
- Adding error handling to route handlers
- Reviewing code for API consistency

## Core Principles

### Response Envelope
Every API response MUST use the standard envelope format. See `error-format.md` for the error schema and `examples.md` for request/response examples.

### HTTP Methods
| Method | Purpose | Success Code | Response |
|--------|---------|-------------|----------|
| GET (list) | Retrieve collection | 200 | `{ data: [...], count: N }` |
| GET (single) | Retrieve one item | 200 | `{ data: {...} }` |
| POST | Create new item | 201 | `{ data: {...} }` |
| PUT | Update existing item | 200 | `{ data: {...} }` |
| DELETE | Remove item | 204 | No body |

### URL Structure
- Collections: `/api/{resource}` (plural noun)
- Single item: `/api/{resource}/:id`
- Sub-resources: `/api/{resource}/:id/{sub-resource}`
- Search/filter: `/api/{resource}?field=value`

### Input Validation
- Validate all required fields before any database operation
- Return 400 with specific error messages for each invalid field
- Use TypeScript interfaces for input validation

@import error-format.md
@import examples.md
