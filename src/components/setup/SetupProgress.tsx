import React from 'react';

export const SetupProgress = ({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) => {
  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 rounded-full"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-500 rounded-full transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        ></div>
        
        {Array.from({ length: totalSteps }).map((_, i) => {
          const step = i + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          return (
            <div 
              key={step} 
              className={`relative flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-300 ${
                isActive ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30 scale-110' : 
                isCompleted ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-400'
              }`}
            >
              {isCompleted ? '✓' : step}
            </div>
          );
        })}
      </div>
    </div>
  );
};
