# Error Response Format

## Standard Error Envelope

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Book with id '123' not found"
  }
}
```

## Error Codes

| Code | HTTP Status | When to Use |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Missing or invalid input fields |
| `RESOURCE_NOT_FOUND` | 404 | Requested item doesn't exist |
| `DUPLICATE_ENTRY` | 409 | Unique constraint violation |
| `FOREIGN_KEY_VIOLATION` | 400 | Referenced resource doesn't exist |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

## Custom Error Classes

```typescript
// src/middleware/errors.ts

export class AppError extends Error {
  constructor(
    public code: string,
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id: string) {
    super('RESOURCE_NOT_FOUND', 404, `${resource} with id '${id}' not found`);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super('VALIDATION_ERROR', 400, message);
  }
}
```

## Global Error Handler

```typescript
// Express error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: { code: err.code, message: err.message }
    });
  } else {
    res.status(500).json({
      error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }
    });
  }
});
```
