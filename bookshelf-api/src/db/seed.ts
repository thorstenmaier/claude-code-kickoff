import { getDatabase } from './database';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

// Ensure data directory exists
const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = getDatabase();

// Clear existing data
db.exec('DELETE FROM reviews');
db.exec('DELETE FROM books');
db.exec('DELETE FROM authors');

// Seed authors
const authors = [
  { id: uuidv4(), name: 'George Orwell', bio: 'English novelist and essayist', birth_year: 1903, nationality: 'British' },
  { id: uuidv4(), name: 'Jane Austen', bio: 'English novelist known for romance', birth_year: 1775, nationality: 'British' },
  { id: uuidv4(), name: 'Franz Kafka', bio: 'German-speaking Bohemian novelist', birth_year: 1883, nationality: 'Czech' },
  { id: uuidv4(), name: 'Gabriel Garcia Marquez', bio: 'Colombian novelist', birth_year: 1927, nationality: 'Colombian' },
  { id: uuidv4(), name: 'Haruki Murakami', bio: 'Japanese writer', birth_year: 1949, nationality: 'Japanese' },
];

const insertAuthor = db.prepare(
  'INSERT INTO authors (id, name, bio, birth_year, nationality) VALUES (?, ?, ?, ?, ?)'
);

for (const author of authors) {
  insertAuthor.run(author.id, author.name, author.bio, author.birth_year, author.nationality);
}

// Seed books
const books = [
  { title: '1984', author_id: authors[0].id, isbn: '978-0451524935', published_year: 1949, genre: 'Dystopian', pages: 328, rating: 4.7 },
  { title: 'Animal Farm', author_id: authors[0].id, isbn: '978-0451526342', published_year: 1945, genre: 'Satire', pages: 112, rating: 4.4 },
  { title: 'Pride and Prejudice', author_id: authors[1].id, isbn: '978-0141439518', published_year: 1813, genre: 'Romance', pages: 432, rating: 4.6 },
  { title: 'The Trial', author_id: authors[2].id, isbn: '978-0805209990', published_year: 1925, genre: 'Absurdist', pages: 255, rating: 4.2 },
  { title: 'The Metamorphosis', author_id: authors[2].id, isbn: '978-0553213690', published_year: 1915, genre: 'Absurdist', pages: 201, rating: 4.3 },
  { title: 'One Hundred Years of Solitude', author_id: authors[3].id, isbn: '978-0060883287', published_year: 1967, genre: 'Magical Realism', pages: 417, rating: 4.8 },
  { title: 'Norwegian Wood', author_id: authors[4].id, isbn: '978-0375704024', published_year: 1987, genre: 'Literary Fiction', pages: 296, rating: 4.1 },
  { title: 'Kafka on the Shore', author_id: authors[4].id, isbn: '978-1400079278', published_year: 2002, genre: 'Magical Realism', pages: 467, rating: 4.3 },
];

const insertBook = db.prepare(
  'INSERT INTO books (id, title, author_id, isbn, published_year, genre, pages, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
);

const bookIds: string[] = [];
for (const book of books) {
  const id = uuidv4();
  bookIds.push(id);
  insertBook.run(id, book.title, book.author_id, book.isbn, book.published_year, book.genre, book.pages, book.rating);
}

// Seed some reviews
const insertReview = db.prepare(
  'INSERT INTO reviews (id, book_id, reviewer_name, rating, comment) VALUES (?, ?, ?, ?, ?)'
);

insertReview.run(uuidv4(), bookIds[0], 'Alice', 5, 'A masterpiece of dystopian fiction');
insertReview.run(uuidv4(), bookIds[0], 'Bob', 4, 'Chilling and prescient');
insertReview.run(uuidv4(), bookIds[2], 'Charlie', 5, 'Timeless wit and social commentary');
insertReview.run(uuidv4(), bookIds[5], 'Diana', 5, 'Simply the greatest novel ever written');

console.log('Database seeded successfully!');
console.log(`  ${authors.length} authors`);
console.log(`  ${books.length} books`);
console.log(`  4 reviews`);
