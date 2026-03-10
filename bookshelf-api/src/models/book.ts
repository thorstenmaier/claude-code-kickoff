export interface Book {
  id: string;
  title: string;
  author_id: string | null;
  isbn: string | null;
  published_year: number | null;
  genre: string | null;
  pages: number | null;
  rating: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateBookInput {
  title: string;
  author_id?: string;
  isbn?: string;
  published_year?: number;
  genre?: string;
  pages?: number;
  rating?: number;
}

// TODO: Add UpdateBookInput type (currently using Partial<CreateBookInput> inline)

export interface BookWithAuthor extends Book {
  author_name: string | null;
}
