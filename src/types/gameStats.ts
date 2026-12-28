export type GameStats = { score: number; combo: number; maxCombo: number; clicks: number; hits: number; timeLeft: number; isGameOver: boolean; apm: number; accuracy: number };
export const EMPTY_STATS: GameStats = { score: 0, combo: 0, maxCombo: 0, clicks: 0, hits: 0, timeLeft: 45, isGameOver: false, apm: 0, accuracy: 0 };
