export interface Author {
  id: string;
  name: string;
  bio: string | null;
  birth_year: number | null;
  nationality: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateAuthorInput {
  name: string;
  bio?: string;
  birth_year?: number;
  nationality?: string;
}

// TODO: Add a BookCount field to Author when listing authors with their book counts
