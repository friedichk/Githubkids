
import React from 'react';

const RocketIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.46 8.5L22 12L15.46 15.5L12 22L8.54 15.5L2 12L8.54 8.5L12 2Z" fill="currentColor"/>
    <path d="M12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" fill="#FFFFFF"/>
    <path d="M7 17L9 15" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
    <path d="M17 17L15 15" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 20V18" stroke="#FFC107" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default RocketIcon;
