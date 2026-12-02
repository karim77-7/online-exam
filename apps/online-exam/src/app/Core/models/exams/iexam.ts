import { ApiResponse } from "../api/api-response";
import { Paginated } from "../paginated/paginated";

export interface IExam {
    id: string;
    title: string;
    description: string;
    image: string;
    duration: number;
    questionsCount: number;
    diplomaId: string;
    diploma: { id: string; title: string };
    immutable: boolean;
    createdAt: string;
    updatedAt: string;
  }
  
  export type IExamsResponse = ApiResponse<Paginated<IExam>>;