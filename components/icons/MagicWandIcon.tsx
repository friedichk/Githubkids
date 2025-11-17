
import React from 'react';

const MagicWandIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 2L12 6L14.5 2L17 6L19.5 2L22 6L21 9.5L18 12L21 14.5L22 18L19.5 22L17 18L14.5 22L12 18L9.5 22L7 18L4.5 22L2 18L3 14.5L6 12L3 9.5L2 6L4.5 2L7 6L9.5 2Z" fill="currentColor"/>
    <path d="M13.5 13.5L3 24" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default MagicWandIcon;
