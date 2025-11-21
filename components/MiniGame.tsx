
import React, { useState, useEffect } from 'react';
import type { GameConfig, MemoryItem } from '../types';
import RocketIcon from './icons/RocketIcon';

interface MiniGameProps {
  config: GameConfig;
  onComplete: () => void;
}

const MiniGame: React.FC<MiniGameProps> = ({ config, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [message, setMessage] = useState('');

  // Typing Game State
  const [typingInput, setTypingInput] = useState('');

  // Memory Game State
  const [memoryCards, setMemoryCards] = useState<MemoryItem[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Reset state when config changes
  useEffect(() => {
    setProgress(0);
    setGameState('playing');
    setMessage('');
    setTypingInput('');
    setMatchedIds([]);
    setFlippedIds([]);

    // Setup Memory Game
    if (config.type === 'memory' && config.memoryItems) {
      // Duplicate items are assumed to be passed in config as pairs, 
      // or we just shuffle the list provided.
      // Simple Fisher-Yates shuffle
      const shuffled = [...config.memoryItems].sort(() => Math.random() - 0.5);
      setMemoryCards(shuffled);
    }
  }, [config]);

  // --- Handlers ---

  const handleClicker = () => {
    if (gameState !== 'playing') return;
    const newProgress = progress + (100 / (config.target || 10));
    if (newProgress >= 100) {
      setProgress(100);
      handleWin('¡Excelente trabajo!');
    } else {
      setProgress(newProgress);
    }
  };

  const handleQuiz = (index: number) => {
    if (gameState !== 'playing') return;
    if (index === config.correctAnswer) {
      handleWin('¡Correcto!');
    } else {
      setMessage('Ups, intenta de nuevo.');
    }
  };

  const handleSwitch = () => {
     if (gameState !== 'playing') return;
     handleWin('¡Activado!');
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (gameState !== 'playing') return;
    const val = e.target.value;
    setTypingInput(val);

    if (config.typingTarget && val.toLowerCase() === config.typingTarget.toLowerCase()) {
        handleWin('¡Escrito perfecto!');
    }
  };

  const handleMemoryClick = (item: MemoryItem) => {
    if (gameState !== 'playing') return;
    if (matchedIds.includes(item.id) || flippedIds.includes(item.id)) return;
    if (flippedIds.length >= 2) return;

    const newFlipped = [...flippedIds, item.id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
        const card1 = memoryCards.find(c => c.id === newFlipped[0]);
        const card2 = memoryCards.find(c => c.id === newFlipped[1]);

        if (card1 && card2 && card1.matchId === card2.matchId) {
            // Match found
            const newMatched = [...matchedIds, card1.id, card2.id];
            setMatchedIds(newMatched);
            setFlippedIds([]);
            
            if (newMatched.length === memoryCards.length) {
                handleWin('¡Memoria fotográfica!');
            }
        } else {
            // No match
            setTimeout(() => {
                setFlippedIds([]);
            }, 1000);
        }
    }
  };

  const handleWin = (msg: string) => {
    setGameState('won');
    setMessage(msg);
    setTimeout(onComplete, 1500);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 text-center bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
      
      {gameState === 'won' ? (
        <div className="animate-bounce flex flex-col items-center">
            <RocketIcon className="w-16 h-16 text-yellow-300 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">¡Nivel Completado!</h3>
            <p className="text-white/90">{message}</p>
            <button onClick={onComplete} className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-sm text-white transition-colors">
                Volver a la tarjeta
            </button>
        </div>
      ) : (
        <>
            <h4 className="text-lg font-bold text-white mb-4 leading-tight">{config.instruction}</h4>
            
            {/* CLICKER GAME UI */}
            {config.type === 'clicker' && (
                <div className="w-full max-w-xs">
                    <div className="w-full h-4 bg-black/30 rounded-full overflow-hidden mb-6 border border-white/20">
                        <div 
                            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-100"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <button 
                        onClick={handleClicker}
                        className="active:scale-95 transform transition-transform bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-50"
                    >
                        {config.buttonLabel || "¡Click Rápido!"}
                    </button>
                </div>
            )}

            {/* QUIZ GAME UI */}
            {config.type === 'quiz' && config.options && (
                <div className="flex flex-col gap-3 w-full">
                    {config.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleQuiz(idx)}
                            className="bg-white/10 hover:bg-white/30 border border-white/20 text-white py-3 px-4 rounded-lg transition-colors text-left text-sm sm:text-base"
                        >
                            {option}
                        </button>
                    ))}
                    {message && <p className="text-yellow-300 text-sm mt-2">{message}</p>}
                </div>
            )}

            {/* SWITCH GAME UI */}
            {config.type === 'switch' && (
                <div 
                    onClick={handleSwitch}
                    className="cursor-pointer group relative w-24 h-12 bg-black/40 rounded-full border-2 border-white/30 p-1 transition-colors"
                >
                    <div className="w-full h-full relative">
                        <div className="absolute left-0 w-9 h-9 bg-white rounded-full shadow-md transform group-hover:translate-x-1 transition-transform duration-300"></div>
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-white/60 font-bold uppercase">OFF</span>
                    </div>
                    <p className="mt-14 text-sm text-white/80">{config.buttonLabel}</p>
                </div>
            )}

            {/* TYPING GAME UI */}
            {config.type === 'typing' && (
                <div className="w-full max-w-xs">
                    <div className="bg-black/40 p-3 rounded-lg mb-4 border border-white/10">
                        <code className="text-yellow-300 font-mono text-lg">{config.typingTarget}</code>
                    </div>
                    <input 
                        type="text" 
                        value={typingInput}
                        onChange={handleTyping}
                        placeholder="Escribe aquí..."
                        className="w-full px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 font-mono text-center"
                        autoFocus
                    />
                </div>
            )}

            {/* MEMORY GAME UI */}
            {config.type === 'memory' && (
                <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                    {memoryCards.map((card) => {
                        const isFlipped = flippedIds.includes(card.id) || matchedIds.includes(card.id);
                        const isMatched = matchedIds.includes(card.id);
                        
                        return (
                            <button
                                key={card.id}
                                onClick={() => handleMemoryClick(card)}
                                disabled={isFlipped}
                                className={`
                                    h-20 rounded-lg border-2 transition-all duration-300 transform
                                    flex items-center justify-center text-sm font-bold
                                    ${isMatched ? 'opacity-50 cursor-default' : 'cursor-pointer active:scale-95 hover:scale-105'}
                                    ${isFlipped 
                                        ? 'bg-white text-blue-600 border-blue-400 rotate-0' 
                                        : 'bg-blue-600 text-transparent border-white/20 rotate-y-180'
                                    }
                                `}
                            >
                                {isFlipped ? card.content : '?'}
                            </button>
                        );
                    })}
                </div>
            )}

        </>
      )}
    </div>
  );
};

export default MiniGame;
