import React from 'react';
import { Check, Star, Zap, Eye, Mic, Users } from 'lucide-react';
import { Quest, Difficulty } from '../types';

interface QuestCardProps {
  quest: Quest;
  onComplete: (id: string) => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'interaction': return <Users size={18} className="text-white" />;
    case 'observation': return <Eye size={18} className="text-white" />;
    case 'performance': return <Mic size={18} className="text-white" />;
    default: return <Star size={18} className="text-white" />;
  }
};

const getDifficultyColor = (diff: Difficulty) => {
  switch (diff) {
    case Difficulty.EASY: return 'bg-accent-green text-green-900';
    case Difficulty.MEDIUM: return 'bg-accent-blue text-blue-900';
    case Difficulty.HARD: return 'bg-accent-orange text-orange-900';
    case Difficulty.HEROIC: return 'bg-primary text-white';
    default: return 'bg-gray-200 text-gray-800';
  }
};

export const QuestCard: React.FC<QuestCardProps> = ({ quest, onComplete }) => {
  const isCompleted = quest.completed;

  return (
    <div className={`
      relative overflow-hidden rounded-[24px] p-1 transition-all duration-300 group
      ${isCompleted ? 'opacity-0 scale-95 pointer-events-none' : 'hover:-translate-y-1'}
    `}>
      {/* Border Gradient Background */}
      <div className={`absolute inset-0 rounded-[24px] opacity-20 dark:opacity-40 transition-opacity
         bg-gradient-to-br from-white/20 via-white/5 to-white/10 dark:from-white/10 dark:to-transparent
      `}></div>

      {/* Main Card Content */}
      <div className={`
        relative rounded-[22px] p-5 h-full
        bg-white dark:bg-[#151A23] border border-gray-200 dark:border-white/5
        shadow-sm dark:shadow-none hover:shadow-lg transition-shadow
      `}>
        
        <div className="flex justify-between items-start mb-3">
          {/* Category Icon Badge */}
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg
             bg-gradient-to-br 
             ${quest.category === 'interaction' ? 'from-blue-400 to-blue-600 shadow-blue-500/20' : 
               quest.category === 'performance' ? 'from-purple-400 to-purple-600 shadow-purple-500/20' : 
               'from-orange-400 to-orange-600 shadow-orange-500/20'}
          `}>
            {getCategoryIcon(quest.category)}
          </div>

          {/* XP Pill */}
          <div className="flex items-center space-x-1.5 bg-yellow-500/10 px-2.5 py-1 rounded-lg border border-yellow-500/20">
            <Zap size={12} className="text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400">{quest.xp} XP</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-tight">
          {quest.title}
        </h3>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
          {quest.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
           <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md ${getDifficultyColor(quest.difficulty)}`}>
             {quest.difficulty}
           </span>

           <button
             onClick={() => onComplete(quest.id)}
             className="flex items-center space-x-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-gray-900/10 hover:shadow-gray-900/20 active:scale-95 transition-all"
           >
             <Check size={16} />
             <span>Done</span>
           </button>
        </div>
      </div>
    </div>
  );
};