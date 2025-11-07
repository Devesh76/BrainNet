import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl"
        >
          <defs>
            <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </radialGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="innerGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Background glow circle */}
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="url(#glowGradient)"
            opacity="0.6"
          />
          
          {/* Brain outline - left hemisphere */}
          <path
            d="M15 24C15 17 18 12 24 12C24 14 22 16 22 18C22 20 23 21 24 21C25 21 26 20 26 18C26 16 24 14 24 12C30 12 33 17 33 24C33 28 31 32 28 34"
            stroke="url(#purpleGradient)"
            strokeWidth="2"
            fill="transparent"
            filter="url(#glow)"
            opacity="0.9"
            strokeLinecap="round"
          />
          
          {/* Neural network nodes */}
          <circle cx="18" cy="20" r="2.5" fill="#8B5CF6" filter="url(#innerGlow)" />
          <circle cx="24" cy="18" r="3" fill="#8B5CF6" filter="url(#innerGlow)" />
          <circle cx="30" cy="20" r="2.5" fill="#8B5CF6" filter="url(#innerGlow)" />
          <circle cx="20" cy="28" r="2" fill="#8B5CF6" opacity="0.8" />
          <circle cx="28" cy="28" r="2" fill="#8B5CF6" opacity="0.8" />
          
          {/* Connection lines - neural network */}
          <line x1="18" y1="20" x2="24" y2="18" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6" />
          <line x1="24" y1="18" x2="30" y2="20" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6" />
          <line x1="18" y1="22" x2="20" y2="26" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6" />
          <line x1="30" y1="22" x2="28" y2="26" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6" />
          <line x1="24" y1="21" x2="24" y2="32" stroke="#8B5CF6" strokeWidth="2" />
          
          {/* Bottom connection nodes */}
          <circle cx="24" cy="34" r="2.5" fill="#8B5CF6" />
          <circle cx="17" cy="36" r="1.5" fill="#8B5CF6" opacity="0.7" />
          <circle cx="31" cy="36" r="1.5" fill="#8B5CF6" opacity="0.7" />
          
          {/* Connection to bottom nodes */}
          <line x1="22" y1="35" x2="18.5" y2="35.5" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="26" y1="35" x2="29.5" y2="35.5" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        </svg>
        
        {/* Animated pulse ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[#8B5CF6]/30 animate-ping"></div>
      </div>
      
      <div className="flex flex-col">
        <div className="text-3xl font-bold leading-tight">
          <span className="text-white tracking-tight">Brain</span>
          <span className="text-[#8B5CF6] text-glow-purple tracking-tight">Net</span>
        </div>
      </div>
    </div>
  );
};