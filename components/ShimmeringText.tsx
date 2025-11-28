import React from 'react';

interface ShimmeringTextProps {
  text: string;
  className?: string;
  wave?: boolean; // Kept for compatibility with snippet, though logic is implicit in animation
}

const ShimmeringText: React.FC<ShimmeringTextProps> = ({ text, className = '' }) => {
  return (
    <span 
      className={`inline-block bg-[linear-gradient(110deg,#9ca3af,45%,#ffffff,55%,#9ca3af)] bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer ${className}`}
    >
      {text}
    </span>
  );
};

export default ShimmeringText;