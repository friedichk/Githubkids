
import React, { useState } from 'react';
import type { Step } from '../types';
import MiniGame from './MiniGame';

interface StepCardProps {
  step: Step;
}

const StepCard: React.FC<StepCardProps> = ({ step }) => {
  const { stepNumber, title, description, image, bgColor, icon: Icon, gameConfig } = step;
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="group h-[500px] perspective-1000">
      <div 
        className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* FRONT FACE */}
        <div className={`absolute w-full h-full backface-hidden ${bgColor} rounded-2xl shadow-xl overflow-hidden flex flex-col`}>
          {/* Image Header with Parallax-ish effect */}
          <div className="relative h-48 overflow-hidden">
            <img 
              src={image} 
              alt={`Ilustración para ${title}`} 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
            <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm rounded-full p-2 border border-white/30">
                <Icon className="w-8 h-8 text-white" />
            </div>
            <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full">
                <span className="text-white font-bold text-sm">Paso {stepNumber}</span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold text-white tracking-wide mb-3 drop-shadow-sm leading-tight">
                {title}
            </h3>
            <p className="text-white/90 text-sm leading-relaxed flex-grow">
                {description}
            </p>
            
            {/* Play Button Area */}
            <div className="mt-4 pt-4 border-t border-white/20 flex justify-center">
                <button 
                    onClick={() => setIsFlipped(true)}
                    className="bg-white text-blue-600 font-bold py-2 px-6 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-50 transform transition-all active:scale-95 flex items-center gap-2"
                >
                    <span>🎮 Jugar Reto</span>
                </button>
            </div>
          </div>
        </div>

        {/* BACK FACE (MINI GAME) */}
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 ${bgColor} rounded-2xl shadow-xl overflow-hidden p-6 flex flex-col`}>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white opacity-90">Minijuego: Paso {stepNumber}</h3>
                <button 
                    onClick={() => setIsFlipped(false)}
                    className="text-white/70 hover:text-white hover:bg-white/10 rounded-full p-1 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            
            <div className="flex-grow relative">
                <MiniGame config={gameConfig} onComplete={() => setIsFlipped(false)} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default StepCard;
