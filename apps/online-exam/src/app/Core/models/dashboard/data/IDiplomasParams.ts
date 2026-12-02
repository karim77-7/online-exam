export type IDiplomasParams = {
    page?: number;
    limit?: number;
    sortBy?: 'title' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
    immutable?: boolean;
    search?: string;
  };