export const GAME_STATUSES = ['lobby', 'in_progress', 'finished', 'abandoned'] as const;
export type GameStatus = (typeof GAME_STATUSES)[number];

export type QuestionType = 'multiple_choice' | 'true_false' | 'multiple_select' | 'put_in_order' | 'match_pairs';

interface IQuestionBase {
  id: string;
  position: number;
  prompt: string;
  timeLimitSeconds: number;
  explanation: string | null;
}

export type ISnapShotQuestion = IQuestionBase & (
  {
    type: 'multiple_choice'; payload: { options: string[], correctIndex: number},
  } |
  {
    type: 'true_false'; payload: { correct: boolean }
  } | 
  {
    type: 'multiple_select'; payload: {  items: string[] }
  } | 
  {
    type: 'match_pairs'; payload: {
      pairs: { left: string; right: string }[]
    }
  }
);

export interface IGameSettings {
  topScore: number;
  stepDown: number;
  minimumScore: number;
  tieWindowMs: number;
  tieRankRule: 'skip' | 'dense'
}