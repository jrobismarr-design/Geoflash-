import React, { useState, useEffect } from 'react';
import { GameMode, Continent, GameState, Language, GameHistory } from './types';
import { TRANSLATIONS, CONTINENTS, LANGUAGES, playSound } from './constants';
import { generateQuizQuestions, generateStudyData } from './services/geminiService';
import { HeartIcon, FlagIcon, BuildingIcon, GlobeIcon } from './components/IconComponents';

// SVG Icons for new features
const BookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const ChartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    screen: 'home',
    mode: 'flags',
    continent: 'Europe',
    questions: [],
    flashcards: [],
    currentQuestionIndex: 0,
    lives: 3,
    score: 0,
    selectedLanguage: 'pt',
    history: []
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // Flashcard specific state
  const [flipped, setFlipped] = useState(false);

  const t = TRANSLATIONS[state.selectedLanguage];

  const startGame = async (continent: Continent) => {
    setLoading(true);
    playSound('click');
    setState(prev => ({ ...prev, screen: 'loading', continent, score: 0, lives: 3, currentQuestionIndex: 0 }));

    try {
      const questions = await generateQuizQuestions(continent, state.mode, state.selectedLanguage);
      setState(prev => ({ ...prev, questions, screen: 'quiz' }));
    } catch (error) {
      setState(prev => ({ ...prev, screen: 'error' }));
    } finally {
      setLoading(false);
    }
  };

  const startFlashcards = async (continent: Continent) => {
    setLoading(true);
    playSound('click');
    setState(prev => ({ ...prev, screen: 'loading', continent, currentQuestionIndex: 0 }));

    try {
      const flashcards = await generateStudyData(continent, state.selectedLanguage);
      setState(prev => ({ ...prev, flashcards, screen: 'flashcards_view' }));
    } catch (error) {
      setState(prev => ({ ...prev, screen: 'error' }));
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (option: string) => {
    if (selectedOption || feedback) return; 
    
    setSelectedOption(option);
    const currentQ = state.questions[state.currentQuestionIndex];
    const isCorrect = option === currentQ.correctAnswer;

    if (isCorrect) {
      playSound('correct');
      setFeedback('correct');
      setState(prev => ({ ...prev, score: prev.score + 1 }));
    } else {
      playSound('wrong');
      setFeedback('wrong');
      setState(prev => ({ ...prev, lives: prev.lives - 1 }));
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedOption(null);

      setState(prev => {
        const gameOver = !isCorrect && prev.lives <= 1; // prev.lives is old value, if 1 then now 0
        const finished = prev.currentQuestionIndex >= 19;

        if (gameOver || finished) {
           // Save to history
           const finalScore = isCorrect ? prev.score + 1 : prev.score;
           const newHistoryItem: GameHistory = {
             id: Date.now(),
             date: new Date().toLocaleDateString(),
             mode: prev.mode,
             continent: prev.continent,
             score: finalScore,
             total: 20
           };
           return { ...prev, screen: 'result', history: [newHistoryItem, ...prev.history] };
        }
        
        return { ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 };
      });

    }, 1500);
  };

  const resetGame = () => {
    playSound('click');
    setState(prev => ({ ...prev, screen: 'home', score: 0, lives: 3, currentQuestionIndex: 0 }));
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    playSound('click');
    setState(prev => ({ ...prev, selectedLanguage: e.target.value as Language }));
  };

  // --- Render Helpers ---

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen w-full max-w-4xl mx-auto p-4 space-y-6 animate-fade-in pb-20">
      <div className="text-center space-y-2">
        <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 tracking-wider drop-shadow-lg">
          {t.title}
        </h1>
        <p className="text-blue-200 text-lg font-medium">{t.selectMode}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <button 
          onClick={() => setState(prev => ({ ...prev, mode: 'flags' }))}
          className={`p-6 rounded-2xl border-4 transition-all transform hover:scale-105 ${state.mode === 'flags' ? 'border-yellow-400 bg-blue-800' : 'border-blue-700 bg-blue-900/50'} flex flex-col items-center justify-center space-y-3 group`}
        >
          <FlagIcon className={`w-12 h-12 ${state.mode === 'flags' ? 'text-yellow-400' : 'text-blue-400 group-hover:text-yellow-200'}`} />
          <span className="font-bold text-lg md:text-xl">{t.flags}</span>
        </button>
        <button 
          onClick={() => setState(prev => ({ ...prev, mode: 'capitals' }))}
          className={`p-6 rounded-2xl border-4 transition-all transform hover:scale-105 ${state.mode === 'capitals' ? 'border-green-400 bg-blue-800' : 'border-blue-700 bg-blue-900/50'} flex flex-col items-center justify-center space-y-3 group`}
        >
          <BuildingIcon className={`w-12 h-12 ${state.mode === 'capitals' ? 'text-green-400' : 'text-blue-400 group-hover:text-green-200'}`} />
          <span className="font-bold text-lg md:text-xl">{t.capitals}</span>
        </button>
      </div>

      <div className="w-full max-w-2xl">
        <h3 className="text-center text-blue-200 mb-4 font-semibold">{t.selectContinent}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CONTINENTS.map(c => (
            <button
              key={c}
              onClick={() => startGame(c)}
              className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 border-b-4 border-blue-900 active:border-b-0 active:translate-y-1 transition-all shadow-lg group"
            >
              <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors"></div>
              <span className="relative z-10 font-bold text-lg">{c}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-4">
        <button 
          onClick={() => setState(prev => ({ ...prev, screen: 'flashcards_menu' }))}
          className="flex items-center justify-center gap-2 p-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-bold border-b-4 border-purple-800 active:border-b-0 active:translate-y-1 transition-all"
        >
          <BookIcon className="w-5 h-5" /> {t.flashcards}
        </button>
        <button 
          onClick={() => setState(prev => ({ ...prev, screen: 'stats' }))}
          className="flex items-center justify-center gap-2 p-3 bg-teal-600 hover:bg-teal-500 rounded-lg font-bold border-b-4 border-teal-800 active:border-b-0 active:translate-y-1 transition-all"
        >
          <ChartIcon className="w-5 h-5" /> {t.stats}
        </button>
      </div>

      <div className="mt-6 flex items-center space-x-2 bg-blue-900/40 p-2 rounded-lg backdrop-blur-sm">
        <span className="text-sm text-blue-300">{t.changeLang}:</span>
        <select 
          value={state.selectedLanguage}
          onChange={handleLanguageChange}
          className="bg-transparent text-white font-bold border-none outline-none cursor-pointer"
        >
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code} className="bg-slate-800">
               {lang.label}
            </option>
          ))}
        </select>
      </div>

      <div className="fixed inset-0 -z-10 opacity-10 pointer-events-none flex items-center justify-center">
         <GlobeIcon className="w-[80vw] h-[80vw] text-blue-500 animate-spin-slow" />
      </div>
    </div>
  );

  const renderFlashcardsMenu = () => (
    <div className="flex flex-col items-center justify-center min-h-screen w-full max-w-4xl mx-auto p-6 space-y-8">
      <h2 className="text-4xl font-bold text-purple-400">{t.studyMode}</h2>
      <p className="text-blue-200">{t.selectContinent}</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl">
          {CONTINENTS.map(c => (
            <button
              key={c}
              onClick={() => startFlashcards(c)}
              className="p-4 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 border-b-4 border-purple-900 active:border-b-0 active:translate-y-1 transition-all shadow-lg font-bold text-lg"
            >
              {c}
            </button>
          ))}
      </div>
      <button onClick={() => setState(prev => ({ ...prev, screen: 'home' }))} className="mt-8 text-blue-400 underline">
        {t.backHome}
      </button>
    </div>
  );

  const renderFlashcardsView = () => {
    const card = state.flashcards[state.currentQuestionIndex];
    if (!card) return null;

    const nextCard = () => {
      setFlipped(false);
      playSound('click');
      if (state.currentQuestionIndex < state.flashcards.length - 1) {
        setState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
      } else {
        setState(prev => ({ ...prev, screen: 'home', currentQuestionIndex: 0 }));
      }
    };

    const prevCard = () => {
      setFlipped(false);
      playSound('click');
      if (state.currentQuestionIndex > 0) {
        setState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 }));
      }
    };

    return (
      <div className="flex flex-col items-center justify-center min-h-screen w-full p-4 relative">
        <div className="absolute top-4 left-4 z-10">
          <button onClick={() => setState(prev => ({ ...prev, screen: 'home' }))} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700">
            <HomeIcon className="w-6 h-6 text-white" />
          </button>
        </div>
        
        <h2 className="text-2xl font-bold text-purple-300 mb-6">{state.continent} - {state.currentQuestionIndex + 1}/{state.flashcards.length}</h2>

        <div className="w-full max-w-md h-96 perspective-1000 cursor-pointer group" onClick={() => { setFlipped(!flipped); playSound('flip'); }}>
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flipped ? 'rotate-y-180' : ''}`}>
            
            {/* Front */}
            <div className="absolute w-full h-full backface-hidden bg-white text-slate-900 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 border-4 border-blue-200">
               {card.flagCode && (
                 <img src={`https://flagcdn.com/w320/${card.flagCode}.png`} alt="Flag" className="w-48 h-auto shadow-md mb-6 rounded" />
               )}
               <h3 className="text-3xl font-black text-center">{card.country}</h3>
               <p className="mt-8 text-slate-400 text-sm animate-bounce">{t.flip}</p>
            </div>

            {/* Back */}
            <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-purple-600 text-white rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6 border-4 border-purple-400">
               <BuildingIcon className="w-16 h-16 mb-4 text-purple-200" />
               <p className="text-xl opacity-80">{t.capitals}</p>
               <h3 className="text-4xl font-black text-center mt-2">{card.capital}</h3>
            </div>
          </div>
        </div>

        <div className="flex justify-between w-full max-w-md mt-8">
          <button 
            onClick={(e) => { e.stopPropagation(); prevCard(); }} 
            disabled={state.currentQuestionIndex === 0}
            className="px-6 py-3 bg-slate-700 disabled:opacity-50 rounded-lg font-bold"
          >
            ←
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); nextCard(); }} 
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-bold"
          >
            {state.currentQuestionIndex === state.flashcards.length - 1 ? t.backHome : '→'}
          </button>
        </div>
        
        {/* Style tag for 3d flip utilities not in standard tailwind without plugin */}
        <style>{`
          .perspective-1000 { perspective: 1000px; }
          .transform-style-3d { transform-style: preserve-3d; }
          .backface-hidden { backface-visibility: hidden; }
          .rotate-y-180 { transform: rotateY(180deg); }
        `}</style>
      </div>
    );
  };

  const renderStats = () => {
    const gamesPlayed = state.history.length;
    const totalScore = state.history.reduce((acc, curr) => acc + curr.score, 0);
    const avgScore = gamesPlayed ? (totalScore / gamesPlayed).toFixed(1) : '0.0';

    return (
      <div className="flex flex-col items-center min-h-screen w-full max-w-4xl mx-auto p-6 animate-fade-in">
         <h2 className="text-4xl font-bold text-teal-400 mb-8 mt-4">{t.statsTitle}</h2>
         
         <div className="grid grid-cols-2 gap-4 w-full max-w-lg mb-8">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center">
              <p className="text-slate-400 text-sm uppercase">{t.totalGames}</p>
              <p className="text-4xl font-black text-white">{gamesPlayed}</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 text-center">
              <p className="text-slate-400 text-sm uppercase">{t.avgScore}</p>
              <p className="text-4xl font-black text-teal-400">{avgScore}</p>
            </div>
         </div>

         <div className="w-full max-w-2xl flex-1 overflow-y-auto bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
            {state.history.length === 0 ? (
              <p className="text-center text-slate-400 py-10">{t.noStats}</p>
            ) : (
              <div className="space-y-3">
                {state.history.map((h) => (
                  <div key={h.id} className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border-l-4 border-blue-500 shadow-sm">
                    <div>
                      <p className="font-bold text-lg">{h.continent} <span className="text-xs font-normal text-slate-400 bg-slate-700 px-2 py-0.5 rounded-full ml-2">{h.mode.toUpperCase()}</span></p>
                      <p className="text-xs text-slate-500">{h.date}</p>
                    </div>
                    <div className="text-right">
                       <span className={`text-xl font-black ${h.score >= 15 ? 'text-green-400' : h.score >= 10 ? 'text-yellow-400' : 'text-red-400'}`}>
                         {h.score}
                       </span>
                       <span className="text-slate-500 text-sm"> / {h.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
         </div>

         <button onClick={() => setState(prev => ({ ...prev, screen: 'home' }))} className="mt-8 px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold">
            {t.backHome}
         </button>
      </div>
    );
  };

  const renderQuiz = () => {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    if (!currentQuestion) return null;

    return (
      <div className="relative flex flex-col h-screen w-full max-w-2xl mx-auto p-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center bg-blue-900/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-blue-700/50 mb-6">
           <div className="flex space-x-1">
             {[...Array(3)].map((_, i) => (
               <HeartIcon 
                  key={i} 
                  filled={i < state.lives} 
                  className={`w-8 h-8 transition-all duration-300 ${i < state.lives ? 'text-red-500 scale-100' : 'text-gray-700 scale-90'}`} 
                />
             ))}
           </div>
           <div className="text-yellow-400 font-black text-2xl tracking-widest">
             {state.score} <span className="text-sm font-normal text-blue-300">pts</span>
           </div>
           <div className="text-blue-200 font-bold">
             {state.currentQuestionIndex + 1} / 20
           </div>
        </div>

        {/* Question Area */}
        <div className="flex-1 flex flex-col justify-center items-center space-y-6 relative">
          
          {state.mode === 'flags' && currentQuestion.flagCode && (
            <div className="w-full flex justify-center mb-4">
              <div className="relative p-2 bg-white rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img 
                  src={`https://flagcdn.com/w320/${currentQuestion.flagCode}.png`} 
                  alt="Flag" 
                  className="h-48 rounded shadow-inner object-cover"
                />
              </div>
            </div>
          )}

          <h2 className="text-2xl md:text-3xl font-bold text-center leading-tight drop-shadow-md bg-slate-800/50 p-4 rounded-xl backdrop-blur-sm">
            {currentQuestion.questionText}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
            {currentQuestion.options.map((option, idx) => {
              let btnClass = "bg-white text-blue-900 hover:bg-blue-50";
              
              if (selectedOption) {
                if (option === currentQuestion.correctAnswer) {
                   btnClass = "bg-green-500 text-white border-green-600";
                } else if (option === selectedOption) {
                   btnClass = "bg-red-500 text-white border-red-600";
                } else {
                   btnClass = "bg-gray-300 text-gray-500 opacity-50 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  disabled={!!selectedOption}
                  className={`
                    p-4 rounded-xl font-bold text-lg shadow-lg border-b-4 transition-all
                    ${!selectedOption ? 'border-blue-200 hover:translate-y-[-2px] active:border-b-0 active:translate-y-[2px]' : 'border-transparent'}
                    ${btnClass}
                  `}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Feedback Overlay */}
          {feedback && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
               <div className="emoji-fade text-8xl md:text-9xl filter drop-shadow-2xl">
                 {feedback === 'correct' ? '👍😅👍' : '👎😪👎'}
               </div>
             </div>
          )}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    const finished = state.lives > 0;

    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-float">
        <div className="bg-slate-800/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 text-center max-w-md w-full space-y-6">
           <div className="text-8xl">
             {finished ? '🎉' : '💔'}
           </div>
           
           <h2 className={`text-4xl font-black ${finished ? 'text-green-400' : 'text-red-400'}`}>
             {finished ? t.victory : t.gameOver}
           </h2>

           <div className="bg-slate-900/50 p-6 rounded-2xl">
             <p className="text-blue-200 text-sm uppercase tracking-widest mb-2">{t.score}</p>
             <p className="text-6xl font-black text-yellow-400">{state.score} <span className="text-2xl text-white">/ 20</span></p>
           </div>

           <div className="space-y-3 w-full">
            <button 
                onClick={resetGame}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xl shadow-lg hover:shadow-blue-500/30 transition-all border-b-4 border-blue-800 active:border-b-0 active:translate-y-1"
            >
                {t.playAgain}
            </button>
            <button 
                onClick={() => setState(prev => ({ ...prev, screen: 'stats' }))}
                className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-bold transition-all"
            >
                {t.stats}
            </button>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white font-fredoka relative selection:bg-yellow-400 selection:text-slate-900">
      
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-slate-900 to-slate-950 -z-20"></div>

      {state.screen === 'home' && renderHome()}
      {state.screen === 'flashcards_menu' && renderFlashcardsMenu()}
      {state.screen === 'flashcards_view' && renderFlashcardsView()}
      {state.screen === 'stats' && renderStats()}
      
      {state.screen === 'loading' && (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <GlobeIcon className="w-24 h-24 text-blue-400 animate-spin mb-6" />
          <h2 className="text-2xl font-bold animate-pulse">{t.loading}</h2>
        </div>
      )}

      {state.screen === 'quiz' && renderQuiz()}
      
      {state.screen === 'result' && renderResult()}

      {state.screen === 'error' && (
         <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
           <div className="text-6xl mb-4">⚠️</div>
           <h2 className="text-2xl font-bold text-red-400 mb-2">{t.error}</h2>
           <button onClick={resetGame} className="mt-4 px-6 py-2 bg-blue-600 rounded-lg font-bold">{t.tryAgain}</button>
         </div>
      )}
    </div>
  );
};

export default App;
