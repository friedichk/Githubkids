
import React, { useState, useEffect } from 'react';
import type { GameConfig } from '../types';
import RocketIcon from './icons/RocketIcon';

interface MiniGameProps {
  config: GameConfig;
  onComplete: () => void;
}

const MiniGame: React.FC<MiniGameProps> = ({ config, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');
  const [message, setMessage] = useState('');

  // Reset state when config changes
  useEffect(() => {
    setProgress(0);
    setGameState('playing');
    setMessage('');
  }, [config]);

  const handleClicker = () => {
    if (gameState !== 'playing') return;
    const newProgress = progress + (100 / (config.target || 10));
    if (newProgress >= 100) {
      setProgress(100);
      setGameState('won');
      setMessage('¡Excelente trabajo!');
      setTimeout(onComplete, 1500);
    } else {
      setProgress(newProgress);
    }
  };

  const handleQuiz = (index: number) => {
    if (gameState !== 'playing') return;
    if (index === config.correctAnswer) {
      setGameState('won');
      setMessage('¡Correcto!');
      setTimeout(onComplete, 1500);
    } else {
      setMessage('Ups, intenta de nuevo.');
    }
  };

  const handleSwitch = () => {
     if (gameState !== 'playing') return;
     setGameState('won');
     setMessage('¡Activado!');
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
            <h4 className="text-xl font-bold text-white mb-4">{config.instruction}</h4>
            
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
        </>
      )}
    </div>
  );
};

export default MiniGame;
