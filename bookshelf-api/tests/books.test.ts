import request from 'supertest';
import app from '../src/index';

// DELIBERATE: Tests are incomplete - only covers GET endpoints
// TODO: Add tests for POST, PUT, DELETE
// TODO: Add tests for error cases
// TODO: Add tests for query parameters (genre, author_id, min_rating)

describe('Books API', () => {
  describe('GET /api/books', () => {
    it('should return a list of books', async () => {
      const response = await request(app).get('/api/books');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('GET /api/books/:id', () => {
    it('should return 404 for non-existent book', async () => {
      const response = await request(app).get('/api/books/nonexistent-id');
      expect(response.status).toBe(404);
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('ok');
    });
  });
});

// DELIBERATE: No tests for authors at all
// DELIBERATE: No tests for reviews
// DELIBERATE: No test database setup/teardown (uses production DB)
