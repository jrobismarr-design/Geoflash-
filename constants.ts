import { Translation, Language, Continent } from './types';

export const CONTINENTS: Continent[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'pt', label: 'Português', flag: 'br' },
  { code: 'en', label: 'English', flag: 'us' },
  { code: 'es', label: 'Español', flag: 'es' },
  { code: 'it', label: 'Italiano', flag: 'it' },
  { code: 'fr', label: 'Français', flag: 'fr' },
  { code: 'de', label: 'Deutsch', flag: 'de' },
];

const baseTranslations = {
  // Shared keys can be defined here if they don't change, but for languages they usually do.
};

export const TRANSLATIONS: Record<Language, Translation> = {
  pt: {
    title: 'GeoFlash',
    selectMode: 'Modo de Jogo',
    selectContinent: 'Escolha o Continente',
    flags: 'Bandeiras',
    capitals: 'Capitais',
    start: 'Começar',
    loading: 'Carregando com IA...',
    gameOver: 'Fim de Jogo!',
    victory: 'Parabéns!',
    score: 'Pontuação',
    playAgain: 'Jogar Novamente',
    changeLang: 'Idioma',
    error: 'Erro ao conectar com a IA.',
    tryAgain: 'Tentar Novamente',
    questionCount: 'Pergunta',
    flashcards: 'Flashcards (Estudar)',
    stats: 'Relatório',
    statsTitle: 'Histórico de Partidas',
    noStats: 'Nenhuma partida jogada ainda.',
    backHome: 'Voltar ao Início',
    flip: 'Toque para virar',
    totalGames: 'Partidas',
    avgScore: 'Média de Acertos',
    studyMode: 'Modo Estudo'
  },
  en: {
    title: 'GeoFlash',
    selectMode: 'Game Mode',
    selectContinent: 'Select Continent',
    flags: 'Flags',
    capitals: 'Capitals',
    start: 'Start',
    loading: 'AI is generating...',
    gameOver: 'Game Over!',
    victory: 'Congratulations!',
    score: 'Score',
    playAgain: 'Play Again',
    changeLang: 'Language',
    error: 'Error connecting to AI.',
    tryAgain: 'Try Again',
    questionCount: 'Question',
    flashcards: 'Flashcards (Study)',
    stats: 'Report',
    statsTitle: 'Game History',
    noStats: 'No games played yet.',
    backHome: 'Back to Home',
    flip: 'Tap to flip',
    totalGames: 'Games Played',
    avgScore: 'Avg. Score',
    studyMode: 'Study Mode'
  },
  es: {
    title: 'GeoFlash',
    selectMode: 'Modo de Juego',
    selectContinent: 'Elige Continente',
    flags: 'Banderas',
    capitals: 'Capitales',
    start: 'Comenzar',
    loading: 'Cargando con IA...',
    gameOver: '¡Juego Terminado!',
    victory: '¡Felicidades!',
    score: 'Puntuación',
    playAgain: 'Jugar de Nuevo',
    changeLang: 'Idioma',
    error: 'Error al conectar con la IA.',
    tryAgain: 'Intentar de Nuevo',
    questionCount: 'Pregunta',
    flashcards: 'Tarjetas (Estudiar)',
    stats: 'Reporte',
    statsTitle: 'Historial',
    noStats: 'Aún no has jugado.',
    backHome: 'Volver al Inicio',
    flip: 'Toca para girar',
    totalGames: 'Partidas',
    avgScore: 'Promedio',
    studyMode: 'Modo Estudio'
  },
  it: {
    title: 'GeoFlash',
    selectMode: 'Modalità di Gioco',
    selectContinent: 'Scegli Continente',
    flags: 'Bandiere',
    capitals: 'Capitali',
    start: 'Inizia',
    loading: 'Caricamento IA...',
    gameOver: 'Game Over!',
    victory: 'Congratulazioni!',
    score: 'Punteggio',
    playAgain: 'Gioca Ancora',
    changeLang: 'Lingua',
    error: 'Errore di connessione IA.',
    tryAgain: 'Riprova',
    questionCount: 'Domanda',
    flashcards: 'Flashcard (Studio)',
    stats: 'Rapporto',
    statsTitle: 'Cronologia',
    noStats: 'Nessuna partita giocata.',
    backHome: 'Torna alla Home',
    flip: 'Tocca per girare',
    totalGames: 'Partite',
    avgScore: 'Punteggio Medio',
    studyMode: 'Modalità Studio'
  },
  fr: {
    title: 'GeoFlash',
    selectMode: 'Mode de Jeu',
    selectContinent: 'Choisir le Continent',
    flags: 'Drapeaux',
    capitals: 'Capitales',
    start: 'Commencer',
    loading: 'Chargement IA...',
    gameOver: 'Jeu Terminé!',
    victory: 'Félicitations!',
    score: 'Score',
    playAgain: 'Rejouer',
    changeLang: 'Langue',
    error: 'Erreur de connexion IA.',
    tryAgain: 'Réessayer',
    questionCount: 'Question',
    flashcards: 'Flashcards (Étudier)',
    stats: 'Rapport',
    statsTitle: 'Historique',
    noStats: 'Aucune partie jouée.',
    backHome: 'Retour',
    flip: 'Toucher pour retourner',
    totalGames: 'Parties',
    avgScore: 'Score Moyen',
    studyMode: 'Mode Étude'
  },
  de: {
    title: 'GeoFlash',
    selectMode: 'Spielmodus',
    selectContinent: 'Kontinent wählen',
    flags: 'Flaggen',
    capitals: 'Hauptstädte',
    start: 'Starten',
    loading: 'KI lädt...',
    gameOver: 'Spiel vorbei!',
    victory: 'Glückwunsch!',
    score: 'Punktzahl',
    playAgain: 'Nochmal spielen',
    changeLang: 'Sprache',
    error: 'Fehler bei der KI-Verbindung.',
    tryAgain: 'Erneut versuchen',
    questionCount: 'Frage',
    flashcards: 'Lernkarten',
    stats: 'Bericht',
    statsTitle: 'Spielverlauf',
    noStats: 'Noch keine Spiele.',
    backHome: 'Zurück',
    flip: 'Tippen zum Umdrehen',
    totalGames: 'Spiele',
    avgScore: 'Ø Punktzahl',
    studyMode: 'Lernmodus'
  }
};

export const playSound = (type: 'correct' | 'wrong' | 'click' | 'flip') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(1000, now + 0.1);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.3);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else {
      // Click
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  } catch (e) {
    console.error("Audio play failed", e);
  }
};
