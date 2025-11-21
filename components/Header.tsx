
import React from 'react';
import RobotIcon from './icons/RobotIcon';

const Header: React.FC = () => (
  <header className="bg-white shadow-md py-6 px-4 sm:px-6 lg:px-8">
    <div className="container mx-auto flex flex-col items-center justify-center gap-6">
      {/* Logo Area - Replace the src below with your actual logo URL */}
      <div className="w-full flex justify-center">
        <img 
          src="https://placehold.co/400x150/ffffff/3b82f6?text=Juan+Creative+Logo" 
          alt="Juan Creative Logo" 
          className="h-20 md:h-24 object-contain"
        />
      </div>
      
      <div className="flex items-center justify-center gap-4 text-center">
        <RobotIcon className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 flex-shrink-0" />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
          De AI Studio a la Web: ¡Tu Primera App en Minutos!
        </h1>
      </div>
    </div>
  </header>
);

export default Header;