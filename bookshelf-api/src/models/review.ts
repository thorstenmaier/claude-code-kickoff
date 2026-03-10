export interface Review {
  id: string;
  book_id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface CreateReviewInput {
  book_id: string;
  reviewer_name: string;
  rating: number;
  comment?: string;
}
