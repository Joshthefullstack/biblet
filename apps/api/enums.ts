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
  } | 
  { type: 'put_in_order'; payload: { items: string[] } }
);

export interface IGameSettings {
  topScore: number;
  stepDown: number;
  minimumScore: number;
  tieWindowMs: number;
  tieRankRule: 'skip' | 'dense'
}


export const QUESTION_TYPES = [
  'multiple_choice',
  'true_false',
  'multiple_select',
  'put_in_order',
  'match_pairs',
] as const;

export type QuestionModel = (typeof QUESTION_TYPES)[number];

export type QuestionPayload =
  | { options: string[]; correctIndex: number }          // multiple_choice
  | { correct: boolean }                                 // true_false
  | { options: string[]; correctIndexes: number[] }      // multiple_select
  | { items: string[] }                                  // put_in_order
  | { pairs: { left: string; right: string }[] }         // match_pairs


export type IAnswerGiven =
  | { type: 'multiple_choice'; selectedIndex: number }
  | { type: 'true_false'; selected: boolean }
  | { type: 'multiple_select'; selectedIndexes: number[] }
  | { type: 'put_in_order'; order: number[] }
  | { type: 'match_pairs'; matches: { left: number; right: number }[] };