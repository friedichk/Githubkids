
import React from 'react';
import RobotIcon from './icons/RobotIcon';

interface HeaderProps {
  logoUrl: string;
}

const Header: React.FC<HeaderProps> = ({ logoUrl }) => (
  <header className="bg-white/90 backdrop-blur-sm shadow-md py-4 sticky top-0 z-50">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-4">
      {/* Logo Area - Left */}
      <div className="flex-shrink-0">
        <img 
          src={logoUrl} 
          alt="Juan Creative Logo" 
          className="h-16 md:h-20 w-auto object-contain hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      {/* Title Area - Right/Center */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-full">
             <RobotIcon className="w-6 h-6 text-blue-600" />
        </div>
        <h1 className="text-lg md:text-xl font-bold text-gray-800 tracking-tight hidden sm:block">
          De AI Studio a la Web
        </h1>
      </div>
    </div>
  </header>
);

export default Header;
