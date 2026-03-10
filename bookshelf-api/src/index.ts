import express from 'express';
import booksRouter from './routes/books';
import authorsRouter from './routes/authors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/api/books', booksRouter);
app.use('/api/authors', authorsRouter);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// TODO: Add a proper error handling middleware
// Currently, unhandled errors return Express's default HTML error page

// DELIBERATE: No global error handler - thrown errors crash ungracefully
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`BookShelf API running on http://localhost:${PORT}`);
  });
}

export default app;
