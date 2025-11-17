
import React from 'react';

const RobotIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15 6H9L12 2Z" fill="currentColor"/>
    <path d="M5 8V18H19V8H5Z" fill="currentColor"/>
    <path d="M7 10H10V12H7V10Z" fill="#FFFFFF"/>
    <path d="M14 10H17V12H14V10Z" fill="#FFFFFF"/>
    <path d="M9 14H15V15H9V14Z" fill="#FFFFFF"/>
    <path d="M7 20H9V22H7V20Z" fill="currentColor"/>
    <path d="M15 20H17V22H15V20Z" fill="currentColor"/>
    <path d="M4 8H2V12H4V8Z" fill="currentColor"/>
    <path d="M20 8H22V12H20V8Z" fill="currentColor"/>
  </svg>
);

export default RobotIcon;
