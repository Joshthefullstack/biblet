import { ISnapShotQuestion, GameStatus, IGameSettings } from "../../../enums";




export interface IGameSession {
  id: string;
  hostId: string;
  questionSetId: string | null;
  questionsSnapshot: ISnapShotQuestion[];
  joinCode: string;
  mode: string;
  status: GameStatus;
  settings: IGameSettings;
  createdAt: Date;
  startedAt: Date | null;
  endedAt: Date | null;
}