import { IAnswerGiven } from "../../../enums";

export interface IPlayerAnswer {
  id: string;
  gameSessionId: string;
  playerId: string;
  questionIndex: number;
  questionId: string;
  answerGiven: IAnswerGiven;
  isCorrect: boolean;
  responseTime: number;
  rankAmongCorrect: number | null;
  pointAwarded: number;
  createdAt: Date;
}