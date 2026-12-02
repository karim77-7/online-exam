export type IExamParams= {
     
    diplomaId?: string;
    immutable?: boolean;
    page?: number;
    limit?: number;
    sortBy?: 'createdAt' | 'questions';
    sortOrder?: 'asc' | 'desc';
    search?: string;
      
}
