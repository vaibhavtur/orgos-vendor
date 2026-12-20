import React from 'react';
import orgosLogoImg from '../assets/logo.png';

export default function OrgosLogo({ className = '', size = 'md' }) {
  // Dimension presets based on aesthetic choice
  const widthMap = {
    sm: 'w-24',
    md: 'w-32',
    lg: 'w-44',
  };

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className} ${widthMap[size]}`}>
      <img
        src={orgosLogoImg}
        alt="ORGOS Logo"
        className="w-full h-auto object-contain select-none"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
