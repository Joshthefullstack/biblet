import { QuestionModel, QuestionType } from "../../../enums";

export interface IQuestion {
  id: string;
  questionSetId: string;
  postition: number;
  type: QuestionType;
  prompt: string;
  payload: QuestionModel;
  timeLimitSeconds: number;
  explanation: string;
  createdAt: Date;
  updatedAt: Date;

}