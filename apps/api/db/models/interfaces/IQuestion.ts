import { QuestionModel, QuestionPayload, QuestionType } from "../../../enums";

export interface IQuestion {
  id: string;
  questionSetId: string;
  position: number;
  type: QuestionType;
  prompt: string;
  payload: QuestionPayload;
  timeLimitSeconds: number;
  explanation: string;
  createdAt: Date;
  updatedAt: Date;

}