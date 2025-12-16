export type Language = 'pt' | 'en' | 'es' | 'it' | 'fr' | 'de';

export type GameMode = 'flags' | 'capitals';

export type Continent = 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';

export type ScreenState = 'home' | 'loading' | 'quiz' | 'result' | 'error' | 'flashcards_menu' | 'flashcards_view' | 'stats';

export interface Question {
  id: string;
  type: GameMode;
  questionText: string;
  options: string[];
  correctAnswer: string;
  flagCode?: string; // ISO 2-letter code for flag mode
}

export interface Flashcard {
  country: string;
  capital: string;
  flagCode: string;
}

export interface GameHistory {
  id: number;
  date: string;
  mode: GameMode;
  score: number;
  total: number;
  continent: Continent;
}

export interface GameState {
  screen: ScreenState;
  mode: GameMode;
  continent: Continent;
  questions: Question[];
  flashcards: Flashcard[];
  currentQuestionIndex: number;
  lives: number;
  score: number;
  selectedLanguage: Language;
  history: GameHistory[];
}

export interface Translation {
  title: string;
  selectMode: string;
  selectContinent: string;
  flags: string;
  capitals: string;
  start: string;
  loading: string;
  gameOver: string;
  victory: string;
  score: string;
  playAgain: string;
  changeLang: string;
  error: string;
  tryAgain: string;
  questionCount: string;
  flashcards: string;
  stats: string;
  statsTitle: string;
  noStats: string;
  backHome: string;
  flip: string;
  totalGames: string;
  avgScore: string;
  studyMode: string;
}
