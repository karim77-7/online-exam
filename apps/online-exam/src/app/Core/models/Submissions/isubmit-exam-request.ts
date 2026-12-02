export interface ISubmitAnswer {
    questionId: string;
    answerId: string;
  }
  
  export interface ISubmitExamRequest {
    examId: string;
    answers: ISubmitAnswer[];
    startedAt: string; 
  }