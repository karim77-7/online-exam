import { ApiResponse } from '../api/api-response';

export interface IAnswer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface IQuestion {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  answers: IAnswer[];
  exam: { id: string; title: string };
}

export type IQuestionsResponse = ApiResponse<{ questions: IQuestion[] }>;
