
import type React from 'react';
import type { Step } from '../types';

interface StepCardProps {
  step: Step;
}

const StepCard: React.FC<StepCardProps> = ({ step }) => {
  const { stepNumber, title, description, image, bgColor, icon: Icon } = step;

  return (
    <div className={`${bgColor} rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 md:p-8 flex flex-col`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-white/30 rounded-full p-2">
            <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white tracking-wide">Paso {stepNumber}: {title}</h3>
      </div>
      <p className="text-white/90 mb-6 flex-grow">{description}</p>
      <div className="mt-auto">
        <img 
          src={image} 
          alt={`Ilustración para ${title}`} 
          className="w-full h-48 object-cover rounded-xl border-4 border-white/50 shadow-md"
        />
      </div>
    </div>
  );
};

export default StepCard;
