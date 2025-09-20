import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 800);
    const timer2 = setTimeout(() => setStage(2), 2000);
    const timer3 = setTimeout(() => setStage(3), 3200);
    const timer4 = setTimeout(() => onComplete(), 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#1a1a1a] flex items-center justify-center z-50 overflow-hidden">
      {/* Animated grain texture */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#2d2d2d] to-transparent animate-pulse"></div>
      </div>
      
      <div className="relative z-10">
        {/* Vault container */}
        <div className={`relative transition-all duration-2000 ease-out ${
          stage >= 1 ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}>
          {/* Outer vault ring */}
          <div className={`w-32 h-32 border-2 border-[#a3a3a3] rounded-full relative transition-all duration-1500 ease-out ${
            stage >= 2 ? 'rotate-90 border-[#c4c4c4] shadow-[0_0_40px_rgba(196,196,196,0.3)]' : ''
          }`}>
            {/* Inner crown shape */}
            <div className={`absolute inset-3 border-2 border-[#e4e4e4] rounded-full transition-all duration-1500 ease-out ${
              stage >= 2 ? 'opacity-100 scale-105 shadow-[0_0_20px_rgba(228,228,228,0.4)]' : 'opacity-70'
            }`}>
              {/* Crown reveal */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-out ${
                stage >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              }`}>
                <div className="text-[#e4e4e4] font-bold text-2xl">👑</div>
              </div>
            </div>
            
            {/* Crown unlock indicator */}
            <div className={`absolute -top-2 -right-2 w-6 h-6 bg-[#c4c4c4] rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
              stage >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}>
              <div className="w-2 h-2 bg-[#1a1a1a] rounded-full"></div>
            </div>
          </div>
          
          {/* Expanding glow effect */}
          <div className={`absolute inset-0 w-32 h-32 rounded-full transition-all duration-2000 ease-out ${
            stage >= 3 ? 'shadow-[0_0_80px_rgba(228,228,228,0.2)] scale-150' : ''
          }`}></div>
        </div>
        
        {/* PumpKings text reveal */}
        <div className={`mt-8 text-center transition-all duration-1000 ease-out ${
          stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="text-2xl font-bold text-[#e4e4e4] tracking-wide">PumpKings</div>
          <div className="text-sm text-[#a3a3a3] mt-1">Loading Leaderboards...</div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;