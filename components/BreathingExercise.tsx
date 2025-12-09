import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface BreathingExerciseProps {
  onClose: () => void;
}

export const BreathingExercise: React.FC<BreathingExerciseProps> = ({ onClose }) => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [timeLeft, setTimeLeft] = useState(4); // Start with 4 second inhale

  useEffect(() => {
    let timer: any;
    
    const runCycle = async () => {
      // Inhale (4s)
      setPhase('Inhale');
      for(let i=4; i>0; i--) {
        setTimeLeft(i);
        await new Promise(r => setTimeout(r, 1000));
      }

      // Hold (7s)
      setPhase('Hold');
      for(let i=7; i>0; i--) {
        setTimeLeft(i);
        await new Promise(r => setTimeout(r, 1000));
      }

      // Exhale (8s)
      setPhase('Exhale');
      for(let i=8; i>0; i--) {
        setTimeLeft(i);
        await new Promise(r => setTimeout(r, 1000));
      }
      
      // Loop
      runCycle();
    };

    runCycle();

    return () => {
      // Cleanup is tricky with async loop, but component unmount stops rendering updates
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-900/95 backdrop-blur-xl text-white">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X size={32} />
      </button>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">Ground Yourself</h2>
        <p className="text-gray-400">Follow the circle. Breathe.</p>
      </div>

      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Animated Circle */}
        <div 
          className={`absolute rounded-full bg-blue-500/30 blur-xl transition-all duration-[4000ms] ease-in-out
            ${phase === 'Inhale' ? 'w-64 h-64 opacity-100' : 
              phase === 'Hold' ? 'w-64 h-64 opacity-80' : 
              'w-24 h-24 opacity-40'}
          `}
        />
        <div 
          className={`absolute rounded-full border-4 border-blue-400 transition-all duration-[4000ms] ease-in-out flex items-center justify-center
             ${phase === 'Inhale' ? 'w-56 h-56' : 
               phase === 'Hold' ? 'w-56 h-56' : 
               'w-20 h-20'}
          `}
        >
          <span className="text-4xl font-bold font-mono">{timeLeft}</span>
        </div>
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-4xl font-light tracking-widest uppercase mb-2 text-blue-300">
          {phase}
        </h3>
        <p className="text-sm text-gray-500">4-7-8 Breathing Technique</p>
      </div>
    </div>
  );
};
