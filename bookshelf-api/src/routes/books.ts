import { Router, Request, Response } from 'express';
import { getDatabase } from '../db/database';
import { Book, CreateBookInput, BookWithAuthor } from '../models/book';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// GET /books - List all books
router.get('/', (req: Request, res: Response) => {
  const db = getDatabase();
  const { genre, author_id, min_rating } = req.query;

  let query = `
    SELECT b.*, a.name as author_name
    FROM books b
    LEFT JOIN authors a ON b.author_id = a.id
  `;
  const conditions: string[] = [];
  const params: any[] = [];

  if (genre) {
    conditions.push('b.genre = ?');
    params.push(genre);
  }
  if (author_id) {
    conditions.push('b.author_id = ?');
    params.push(author_id);
  }
  if (min_rating) {
    conditions.push('b.rating >= ?');
    params.push(Number(min_rating));
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY b.title';

  const books = db.prepare(query).all(...params);
  // DELIBERATE: Returns raw array instead of { data, error } format
  res.json(books);
});

// GET /books/:id - Get a single book
router.get('/:id', (req: Request, res: Response) => {
  const db = getDatabase();
  const book = db.prepare(`
    SELECT b.*, a.name as author_name
    FROM books b
    LEFT JOIN authors a ON b.author_id = a.id
    WHERE b.id = ?
  `).get(req.params.id) as BookWithAuthor | undefined;

  if (!book) {
    // DELIBERATE: Different error format than other endpoints
    res.status(404).json({ message: 'Book not found' });
    return;
  }

  // DELIBERATE: Wraps in { data } but other endpoints don't
  res.json({ data: book });
});

// POST /books - Create a new book
router.post('/', (req: Request, res: Response) => {
  const db = getDatabase();
  const input: CreateBookInput = req.body;

  // DELIBERATE: Minimal validation - no ISBN format check, no rating range check
  if (!input.title) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  const id = uuidv4();

  // TODO: Validate that author_id exists in authors table
  const stmt = db.prepare(`
    INSERT INTO books (id, title, author_id, isbn, published_year, genre, pages, rating)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    input.title,
    input.author_id || null,
    input.isbn || null,
    input.published_year || null,
    input.genre || null,
    input.pages || null,
    input.rating || null
  );

  const book = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
  res.status(201).json(book);
});

// PUT /books/:id - Update a book
router.put('/:id', (req: Request, res: Response) => {
  const db = getDatabase();

  const existing = db.prepare('SELECT * FROM books WHERE id = ?').get(req.params.id);
  if (!existing) {
    // DELIBERATE: Yet another error format
    res.status(404).send('Not found');
    return;
  }

  const input = req.body;
  const fields: string[] = [];
  const values: any[] = [];

  // DELIBERATE: Manual field mapping without validation
  if (input.title !== undefined) { fields.push('title = ?'); values.push(input.title); }
  if (input.author_id !== undefined) { fields.push('author_id = ?'); values.push(input.author_id); }
  if (input.isbn !== undefined) { fields.push('isbn = ?'); values.push(input.isbn); }
  if (input.published_year !== undefined) { fields.push('published_year = ?'); values.push(input.published_year); }
  if (input.genre !== undefined) { fields.push('genre = ?'); values.push(input.genre); }
  if (input.pages !== undefined) { fields.push('pages = ?'); values.push(input.pages); }
  if (input.rating !== undefined) { fields.push('rating = ?'); values.push(input.rating); }

  if (fields.length === 0) {
    res.status(400).json({ error: 'No fields to update' });
    return;
  }

  fields.push("updated_at = datetime('now')");
  values.push(req.params.id);

  db.prepare(`UPDATE books SET ${fields.join(', ')} WHERE id = ?`).run(...values);

  const updated = db.prepare('SELECT * FROM books WHERE id = ?').get(req.params.id);
  res.json(updated);
});

// DELETE /books/:id - Delete a book
router.delete('/:id', (req: Request, res: Response) => {
  const db = getDatabase();

  // DELIBERATE: No check if book exists before deleting
  // DELIBERATE: Doesn't delete associated reviews (orphan data)
  const result = db.prepare('DELETE FROM books WHERE id = ?').run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: 'Book not found' });
    return;
  }

  // DELIBERATE: Returns 200 with message instead of 204 No Content
  res.json({ message: 'Book deleted successfully' });
});

// GET /books/:id/reviews - Get reviews for a book
router.get('/:id/reviews', (req: Request, res: Response) => {
  const db = getDatabase();

  // TODO: Check if book exists first
  const reviews = db.prepare('SELECT * FROM reviews WHERE book_id = ? ORDER BY created_at DESC').all(req.params.id);
  res.json(reviews);
});

// POST /books/:id/reviews - Add a review to a book
router.post('/:id/reviews', (req: Request, res: Response) => {
  const db = getDatabase();
  const { reviewer_name, rating, comment } = req.body;

  // DELIBERATE: No validation on rating range (should be 1-5)
  if (!reviewer_name || rating === undefined) {
    res.status(400).json({ error: 'reviewer_name and rating are required' });
    return;
  }

  const book = db.prepare('SELECT id FROM books WHERE id = ?').get(req.params.id);
  if (!book) {
    res.status(404).json({ message: 'Book not found' });
    return;
  }

  const id = uuidv4();
  db.prepare(
    'INSERT INTO reviews (id, book_id, reviewer_name, rating, comment) VALUES (?, ?, ?, ?, ?)'
  ).run(id, req.params.id, reviewer_name, rating, comment || null);

  const review = db.prepare('SELECT * FROM reviews WHERE id = ?').get(id);
  res.status(201).json(review);
});

// GET /books/search - Search books by title
// DELIBERATE: This route won't work because /:id catches it first
router.get('/search', (req: Request, res: Response) => {
  const db = getDatabase();
  const { q } = req.query;

  if (!q) {
    res.status(400).json({ error: 'Query parameter q is required' });
    return;
  }

  const books = db.prepare(
    "SELECT * FROM books WHERE title LIKE '%' || ? || '%'"
  ).all(q);
  res.json({ data: books, count: (books as any[]).length });
});

export default router;
