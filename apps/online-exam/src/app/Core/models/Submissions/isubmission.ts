import { ApiResponse } from "../api/api-response";

  export interface ISubmissionExam {
    id: string;
    title: string;
    duration: number;
  }
  
  export interface ISubmission {
    id: string;
    examId: string;
    examTitle: string;
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    wrongAnswers: number;
    submittedAt: string;
  }
  
  export interface IAnalyticAnswer {
    id: string;
    text: string;
  }
  
  export interface IAnalytic {
    questionId: string;
    questionText: string;
    selectedAnswer: IAnalyticAnswer | null;
    isCorrect: boolean;
    correctAnswer: IAnalyticAnswer;
  }
  
  export interface ISubmitExamPayload {
    submission: ISubmission;
    analytics: IAnalytic[];
  }
  
  export type ISubmitExamResponse = ApiResponse<ISubmitExamPayload>;