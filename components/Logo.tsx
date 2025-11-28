import React from 'react';
import ShimmeringText from './ShimmeringText';

interface LogoProps {
  className?: string;
  iconSize?: number;
  textSize?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "", iconSize = 32, textSize = "text-xl" }) => {
  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Logo Icon */}
      <svg 
        width={iconSize} 
        height={iconSize} 
        viewBox="0 0 32 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="text-white transition-colors duration-300 group-hover:text-electric"
        style={{ width: iconSize, height: iconSize }}
      >
        {/* Geometric container with rounded corners (Squircle-ish) */}
        <path 
          d="M10 2H22C26.4183 2 30 5.58172 30 10V22C30 26.4183 26.4183 30 22 30H10C5.58172 30 2 26.4183 2 22V10C2 5.58172 5.58172 2 10 2Z" 
          stroke="currentColor" 
          strokeWidth="2.5"
        />
        {/* Abstract Pulse/Waveform Line */}
        <path 
          d="M8 16H11L14 9L18 23L21 16H24" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
      
      {/* Typography */}
      <ShimmeringText 
        text="BookMyBeat" 
        className={`font-bold tracking-tight font-sans cursor-pointer ${textSize}`}
      />
    </div>
  );
};

export default Logo;