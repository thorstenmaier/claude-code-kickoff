import { Router, Request, Response } from 'express';
import { getDatabase } from '../db/database';
import { Author, CreateAuthorInput } from '../models/author';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// GET /authors - List all authors
router.get('/', (req: Request, res: Response) => {
  const db = getDatabase();
  const authors = db.prepare('SELECT * FROM authors ORDER BY name').all();
  // DELIBERATE: Returns raw array (inconsistent with some book endpoints)
  res.json(authors);
});

// GET /authors/:id - Get a single author
router.get('/:id', (req: Request, res: Response) => {
  const db = getDatabase();
  const author = db.prepare('SELECT * FROM authors WHERE id = ?').get(req.params.id);

  if (!author) {
    // DELIBERATE: Throws error instead of returning JSON error response
    throw new Error('Author not found');
  }

  res.json(author);
});

// POST /authors - Create a new author
router.post('/', (req: Request, res: Response) => {
  const db = getDatabase();
  const input: CreateAuthorInput = req.body;

  if (!input.name) {
    res.status(400).send('Name is required');  // DELIBERATE: Plain text instead of JSON
    return;
  }

  // TODO: Check for duplicate author names
  const id = uuidv4();

  db.prepare(
    'INSERT INTO authors (id, name, bio, birth_year, nationality) VALUES (?, ?, ?, ?, ?)'
  ).run(id, input.name, input.bio || null, input.birth_year || null, input.nationality || null);

  const author = db.prepare('SELECT * FROM authors WHERE id = ?').get(id);
  res.status(201).json(author);
});

// TODO: Implement PUT /authors/:id - Update an author
// TODO: Implement DELETE /authors/:id - Delete an author (cascade to books?)

// GET /authors/:id/books - Get all books by an author
router.get('/:id/books', (req: Request, res: Response) => {
  const db = getDatabase();

  // DELIBERATE: No check if author exists
  const books = db.prepare('SELECT * FROM books WHERE author_id = ?').all(req.params.id);
  res.json(books);
});

export default router;
