# API Request/Response Examples

## List Books

```http
GET /api/books?genre=Dystopian&min_rating=4.0
```

```json
{
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "1984",
      "author_id": "660e8400-e29b-41d4-a716-446655440001",
      "author_name": "George Orwell",
      "isbn": "978-0451524935",
      "published_year": 1949,
      "genre": "Dystopian",
      "pages": 328,
      "rating": 4.7,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1
}
```

## Get Single Book

```http
GET /api/books/550e8400-e29b-41d4-a716-446655440000
```

```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "1984",
    "author_name": "George Orwell",
    "genre": "Dystopian",
    "rating": 4.7
  }
}
```

## Create Book

```http
POST /api/books
Content-Type: application/json

{
  "title": "Brave New World",
  "author_id": "770e8400-e29b-41d4-a716-446655440002",
  "isbn": "978-0060850524",
  "published_year": 1932,
  "genre": "Dystopian",
  "pages": 288,
  "rating": 4.5
}
```

```json
{
  "data": {
    "id": "880e8400-e29b-41d4-a716-446655440003",
    "title": "Brave New World",
    "created_at": "2024-03-10T14:00:00.000Z",
    "updated_at": "2024-03-10T14:00:00.000Z"
  }
}
```

## Error: Validation

```http
POST /api/books
Content-Type: application/json

{}
```

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title is required"
  }
}
```

## Error: Not Found

```http
GET /api/books/nonexistent-id
```

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Book with id 'nonexistent-id' not found"
  }
}
```
