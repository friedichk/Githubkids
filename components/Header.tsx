import React from 'react';
import RobotIcon from './icons/RobotIcon';

const Header: React.FC = () => (
  <header className="bg-white shadow-md py-6 px-4 sm:px-6 lg:px-8">
    <div className="container mx-auto flex items-center justify-center gap-4">
      <RobotIcon className="w-10 h-10 text-blue-600" />
      <h1 className="text-2xl font-bold text-gray-800 tracking-tight sm:text-3xl text-center">
        De AI Studio a la Web: ¡Tu Primera App en Minutos!
      </h1>
    </div>
  </header>
);

export default Header;