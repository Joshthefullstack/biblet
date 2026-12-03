export interface IPlayer {
  id: string;
  gameSessionId: string;
  nickname: string;
  reconnectTokenHash: string;
  finalScore: number;
  finalRank: number;
  joinedAt: Date;
}