import React from 'react';

interface LoadingScreenProps {
  progress: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress }) => {
  const isComplete = progress >= 100;

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1a1a] text-white transition-opacity duration-1000 blueprint-grid ${
        isComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 bg-[#1a1a1a]/80"></div>
      
      <div className="relative z-10 w-full max-w-md px-6 text-center">
        <div className="mb-4 text-2xl sm:text-3xl md:text-4xl tracking-wider text-gray-300">
          <span className="text-amber-500 font-victory font-bold">{Math.floor(progress)}%</span> — <span className="font-mileast italic font-light">Loading Site Assets</span>
        </div>
        
        <div className="h-1 w-full bg-black rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
