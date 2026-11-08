import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'monochrome' | 'compact';
  style?: React.CSSProperties;
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'default', style }) => {
  const isMonochrome = variant === 'monochrome';
  
  // Define colors based on variant
  const silverStart = isMonochrome ? '#FFFFFF' : '#FFFFFF';
  const silverEnd = isMonochrome ? '#FFFFFF' : '#9BA3AF';
  const aiStart = isMonochrome ? '#FFFFFF' : '#00F5A0'; // Emerald Green
  const aiEnd = isMonochrome ? '#FFFFFF' : '#00D4FF';   // Cyan

  return (
    <svg 
      className={`vaioms-logo ${className}`}
      viewBox="0 0 210 50" 
      height="100%" 
      width="100%"
      style={{ minHeight: '30px', maxHeight: '100%', display: 'block', ...style }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`ai-grad-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={aiStart} />
          <stop offset="100%" stopColor={aiEnd} />
        </linearGradient>
        <linearGradient id={`silver-grad-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={silverStart} />
          <stop offset="100%" stopColor={silverEnd} />
        </linearGradient>
        
        {/* Glow Filter for Premium Enterprise Look */}
        {!isMonochrome && (
          <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>

      <g transform="translate(0, 4)">
        {/* The Custom "V" - Futuristic Geometric Path */}
        {/* Left Arm and Vertex */}
        <path 
          d="M 5,12 L 18,36 L 26,36 L 12,12 Z" 
          fill={`url(#silver-grad-${variant})`} 
        />
        {/* Right Arm - Disconnected for a futuristic tech look */}
        <path 
          d="M 38,12 L 23,32 L 31,32 L 42,17 Z" 
          fill={`url(#ai-grad-${variant})`} 
        />
        
        {/* The Text Wordmark */}
        <text 
          x="46" 
          y="36" 
          fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif" 
          fontWeight="800" 
          fontSize="30" 
          letterSpacing="2"
        >
          {/* Subtle emphasis on "AI" */}
          <tspan fill={`url(#ai-grad-${variant})`}>AI</tspan>
          <tspan fill={`url(#silver-grad-${variant})`}>OMS</tspan>
        </text>

        {/* Enterprise AI Dot Accent */}
        <circle 
          cx="178" 
          cy="12" 
          r="3" 
          fill={aiEnd} 
          filter={!isMonochrome ? "url(#cyan-glow)" : ""}
        />
      </g>
    </svg>
  );
};

export default Logo;
