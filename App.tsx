import React, { useState, useEffect } from 'react';
import { Activity, MessageSquare, Zap, Sun, Moon, ShieldAlert, Sparkles, LayoutGrid, Trophy, ArrowRight } from 'lucide-react';
import { Quest, UserStats, Difficulty } from './types';
import { QuestCard } from './components/QuestCard';
import { BreathingExercise } from './components/BreathingExercise';
import { AICoach } from './components/AICoach';
import { StatsView } from './components/StatsView';
import { generateCustomQuest } from './services/geminiService';

// --- THE HIDDEN QUEST POOL (30+ TASKS) ---
const QUEST_POOL: Quest[] = [
  // LEVEL 1: Observation & Non-Verbal
  { id: 'q1', title: 'The Coffee Shop Nod', description: 'Make brief eye contact with a barista and nod.', difficulty: Difficulty.EASY, xp: 20, completed: false, category: 'interaction' },
  { id: 'q2', title: 'Smile at a Stranger', description: 'Smile at one person you pass on the street.', difficulty: Difficulty.EASY, xp: 20, completed: false, category: 'interaction' },
  { id: 'q3', title: 'Phone Down', description: 'Wait in line for 2 minutes without checking your phone.', difficulty: Difficulty.EASY, xp: 25, completed: false, category: 'observation' },
  { id: 'q4', title: 'Open Body Language', description: 'Sit in a public place with arms uncrossed for 5 mins.', difficulty: Difficulty.EASY, xp: 15, completed: false, category: 'performance' },
  
  // LEVEL 2: Simple Interactions
  { id: 'q5', title: 'Ask for Time', description: 'Ask a stranger what time it is.', difficulty: Difficulty.EASY, xp: 30, completed: false, category: 'interaction' },
  { id: 'q6', title: 'Direction Asker', description: 'Ask someone for directions to a nearby landmark.', difficulty: Difficulty.EASY, xp: 35, completed: false, category: 'interaction' },
  { id: 'q7', title: 'Thank You + Name', description: 'Read a cashier\'s nametag and say "Thank you, [Name]".', difficulty: Difficulty.MEDIUM, xp: 40, completed: false, category: 'interaction' },
  { id: 'q8', title: 'Hold the Door', description: 'Hold the door for someone and say "You\'re welcome".', difficulty: Difficulty.EASY, xp: 25, completed: false, category: 'interaction' },
  
  // LEVEL 3: Compliments & Comments
  { id: 'q9', title: 'Nice Shirt', description: 'Compliment a stranger on an article of clothing.', difficulty: Difficulty.MEDIUM, xp: 50, completed: false, category: 'interaction' },
  { id: 'q10', title: 'Weather Talk', description: 'Make a comment about the weather to a neighbor or colleague.', difficulty: Difficulty.MEDIUM, xp: 45, completed: false, category: 'interaction' },
  { id: 'q11', title: 'Dog Watcher', description: 'Ask a dog owner: "What is your dog\'s name?"', difficulty: Difficulty.MEDIUM, xp: 50, completed: false, category: 'interaction' },
  { id: 'q12', title: 'Store Hours', description: 'Call a local business and ask what time they close.', difficulty: Difficulty.MEDIUM, xp: 55, completed: false, category: 'performance' },
  
  // LEVEL 4: Assertiveness
  { id: 'q13', title: 'Custom Order', description: 'Order a meal with a specific modification (e.g., no pickles).', difficulty: Difficulty.MEDIUM, xp: 60, completed: false, category: 'performance' },
  { id: 'q14', title: 'Ask for Refill', description: 'Ask a server for a water refill.', difficulty: Difficulty.MEDIUM, xp: 60, completed: false, category: 'interaction' },
  { id: 'q15', title: 'Return Item', description: 'Go to a store and ask about their return policy.', difficulty: Difficulty.HARD, xp: 75, completed: false, category: 'performance' },
  { id: 'q16', title: 'Clarification', description: 'Ask a speaker/teacher to repeat something you missed.', difficulty: Difficulty.HARD, xp: 70, completed: false, category: 'performance' },
  
  // LEVEL 5: Social Risks
  { id: 'q17', title: 'Wrong Number', description: 'Pretend to dial a wrong number and apologize politely.', difficulty: Difficulty.HARD, xp: 80, completed: false, category: 'performance' },
  { id: 'q18', title: 'Elevator Chat', description: 'Initiate small talk in an elevator.', difficulty: Difficulty.HARD, xp: 85, completed: false, category: 'interaction' },
  { id: 'q19', title: 'Price Check', description: 'Ask a store clerk for the price of an item that has a tag.', difficulty: Difficulty.HEROIC, xp: 90, completed: false, category: 'interaction' },
  { id: 'q20', title: 'Say No', description: 'Decline a flyer or offer politely but firmly.', difficulty: Difficulty.HARD, xp: 80, completed: false, category: 'performance' },
  
  // LEVEL 6: Heroic
  { id: 'q21', title: 'Public Speech', description: 'Ask a question in a group meeting or public forum.', difficulty: Difficulty.HEROIC, xp: 150, completed: false, category: 'performance' },
  { id: 'q22', title: 'Karaoke', description: 'Sing a song at karaoke (or hum loudly in public).', difficulty: Difficulty.HEROIC, xp: 200, completed: false, category: 'performance' },
  { id: 'q23', title: 'Negotiate', description: 'Ask for a discount on a coffee or market item.', difficulty: Difficulty.HEROIC, xp: 120, completed: false, category: 'interaction' },
  { id: 'q24', title: 'Join a Table', description: 'Ask to share a table at a crowded cafe.', difficulty: Difficulty.HEROIC, xp: 150, completed: false, category: 'interaction' },
  
  // RESERVE
  { id: 'q25', title: 'High Five', description: 'Offer a high five to a friend or colleague.', difficulty: Difficulty.MEDIUM, xp: 50, completed: false, category: 'interaction' },
  { id: 'q26', title: 'Book Recommendation', description: 'Ask a librarian for a book recommendation.', difficulty: Difficulty.MEDIUM, xp: 60, completed: false, category: 'interaction' },
  { id: 'q27', title: 'Grocery Help', description: 'Ask someone in a grocery aisle where an item is.', difficulty: Difficulty.MEDIUM, xp: 40, completed: false, category: 'interaction' },
  { id: 'q28', title: 'Selfie', description: 'Take a selfie in a busy public place.', difficulty: Difficulty.HARD, xp: 70, completed: false, category: 'performance' },
  { id: 'q29', title: 'Compliment Work', description: 'Tell a manager that an employee is doing a great job.', difficulty: Difficulty.HARD, xp: 100, completed: false, category: 'interaction' },
  { id: 'q30', title: 'The Pause', description: 'In conversation, pause for 5 seconds before responding.', difficulty: Difficulty.HARD, xp: 90, completed: false, category: 'performance' }
];

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode for the "AI KOO" look
  const [activeTab, setActiveTab] = useState<'quests' | 'coach' | 'stats'>('quests');
  const [isPanicOpen, setIsPanicOpen] = useState(false);
  
  // State for Quests
  const [availablePool, setAvailablePool] = useState<Quest[]>(QUEST_POOL.slice(4)); // Index 4 onwards are hidden
  const [activeQuests, setActiveQuests] = useState<Quest[]>(QUEST_POOL.slice(0, 4)); // First 4 are active
  const [completedHistory, setCompletedHistory] = useState<Quest[]>([]);
  
  const [userStats, setUserStats] = useState<UserStats>({
    level: 1,
    currentXP: 0,
    nextLevelXP: 100,
    streak: 3,
    totalQuestsCompleted: 0,
    heartRateAvg: [75, 80, 72, 85, 78, 80, 82]
  });

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleCompleteQuest = async (id: string) => {
    // Find the quest
    const questIndex = activeQuests.findIndex(q => q.id === id);
    if (questIndex === -1) return;
    const quest = activeQuests[questIndex];

    // 1. Mark visually as complete (handled in component via completed prop, but here we move it)
    const updatedQuest = { ...quest, completed: true };
    
    // 2. Update Stats
    setUserStats(prev => {
      const newXP = prev.currentXP + quest.xp;
      const leveledUp = newXP >= prev.nextLevelXP;
      return {
        ...prev,
        currentXP: leveledUp ? newXP - prev.nextLevelXP : newXP,
        level: leveledUp ? prev.level + 1 : prev.level,
        nextLevelXP: leveledUp ? Math.floor(prev.nextLevelXP * 1.5) : prev.nextLevelXP,
        totalQuestsCompleted: prev.totalQuestsCompleted + 1
      };
    });

    // 3. Move to history and pull new one from pool
    // Small delay to allow animation
    setTimeout(() => {
        setCompletedHistory(prev => [updatedQuest, ...prev]);
        
        // Remove from active
        const newActive = [...activeQuests];
        newActive.splice(questIndex, 1);
        
        // Add new one if available
        if (availablePool.length > 0) {
            const nextQuest = availablePool[0];
            const newPool = availablePool.slice(1);
            setAvailablePool(newPool);
            newActive.push(nextQuest);
        } else {
            // Generate infinite quests if pool empty
            generateCustomQuest(userStats.level).then(genQuest => {
                 if (genQuest.title) {
                     const newQ: Quest = {
                         id: Date.now().toString(),
                         title: genQuest.title || 'New Challenge',
                         description: genQuest.description || 'Challenge yourself.',
                         difficulty: genQuest.difficulty as Difficulty || Difficulty.MEDIUM,
                         xp: genQuest.xp || 50,
                         category: (genQuest.category as any) || 'performance',
                         completed: false
                     };
                     setActiveQuests(prev => [...prev, newQ]);
                 }
            });
        }
        
        setActiveQuests(newActive);
    }, 800);
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 font-sans
      ${darkMode ? 'bg-[#0B0E14]' : 'bg-gray-50'}
    `}>
      
      {/* Background Ambience (Matching Reference 1 & 3) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-40"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-accent-blue/20 rounded-full blur-[100px] mix-blend-screen opacity-30"></div>
          {darkMode && <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[300px] h-[300px] bg-accent-orange/10 rounded-full blur-[80px] opacity-20"></div>}
      </div>

      {/* Main Container */}
      <div className="max-w-md mx-auto h-screen flex flex-col relative z-10">
        
        {/* Header - Minimal & Clean */}
        <header className="px-6 pt-12 pb-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent-blue flex items-center justify-center shadow-lg shadow-primary/30">
               <Sparkles className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold dark:text-white text-gray-900 tracking-tight">
                Hi, Traveler
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Level {userStats.level} Explorer</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button 
                onClick={() => setIsPanicOpen(true)}
                className="w-10 h-10 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-500 flex items-center justify-center transition-colors border border-red-500/20"
                aria-label="Panic Button"
             >
               <ShieldAlert size={20} />
             </button>

             <button 
              onClick={() => setDarkMode(!darkMode)}
              className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-300 shadow-sm"
             >
               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto px-5 pb-32 scrollbar-hide">
          
          {activeTab === 'quests' && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              
              {/* Featured Daily Progress Card */}
              <div className="relative mb-8 rounded-3xl p-6 overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent-blue opacity-90 dark:opacity-100"></div>
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
                 
                 <div className="relative z-10 text-white">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider mb-1">Daily Progress</p>
                          <h2 className="text-2xl font-bold">Keep it up!</h2>
                       </div>
                       <div className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-1 flex items-center space-x-1">
                          <Trophy size={14} className="text-yellow-300" />
                          <span className="text-sm font-bold">{userStats.currentXP} XP</span>
                       </div>
                    </div>
                    
                    <div className="flex items-end space-x-2 mb-2">
                        <span className="text-4xl font-bold">{userStats.totalQuestsCompleted}</span>
                        <span className="text-blue-100 text-sm mb-1.5 font-medium">quests completed total</span>
                    </div>
                    
                    <div className="w-full bg-black/20 rounded-full h-2 overflow-hidden">
                       <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${(userStats.currentXP / userStats.nextLevelXP) * 100}%` }}></div>
                    </div>
                 </div>
              </div>

              {/* Section Header */}
              <div className="flex justify-between items-end mb-4">
                 <h3 className="text-lg font-bold dark:text-white text-gray-900">Active Missions</h3>
                 <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                    {availablePool.length} Hidden
                 </span>
              </div>

              {/* Quest List */}
              <div className="space-y-4">
                {activeQuests.map((quest, index) => (
                  <div key={quest.id} className="transform transition-all duration-500 hover:scale-[1.02]">
                     <QuestCard quest={quest} onComplete={handleCompleteQuest} />
                  </div>
                ))}
              </div>

              {/* Completed History Preview */}
              {completedHistory.length > 0 && (
                  <div className="mt-8 opacity-60">
                     <h4 className="text-sm font-bold dark:text-gray-400 text-gray-500 mb-3 uppercase tracking-wider">Recently Completed</h4>
                     <div className="space-y-2">
                        {completedHistory.slice(0, 3).map(q => (
                           <div key={q.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-100 dark:bg-surface-dark border border-gray-200 dark:border-white/5">
                              <span className="text-sm dark:text-gray-300 line-through decoration-primary/50">{q.title}</span>
                              <span className="text-xs text-green-500 font-bold">+{q.xp} XP</span>
                           </div>
                        ))}
                     </div>
                  </div>
              )}
            </div>
          )}

          {activeTab === 'coach' && (
             <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="mb-4">
                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Coach</h2>
                   <p className="text-gray-500 dark:text-gray-400 text-sm">Chat about your social anxiety.</p>
                </div>
                <AICoach />
             </div>
          )}

          {activeTab === 'stats' && (
             <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="mb-6">
                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h2>
                   <p className="text-gray-500 dark:text-gray-400 text-sm">Track your bravery metrics.</p>
                </div>
                <StatsView stats={userStats} />
             </div>
          )}
        </main>

        {/* Floating Dock Navigation (Reference Style) */}
        <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none">
           <nav className="pointer-events-auto bg-white/90 dark:bg-[#1A1D26]/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-full px-6 py-4 shadow-2xl flex items-center space-x-8">
              <button
                onClick={() => setActiveTab('quests')}
                className={`relative group transition-all duration-300 ${activeTab === 'quests' ? 'text-primary transform -translate-y-1' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                <LayoutGrid size={24} strokeWidth={activeTab === 'quests' ? 2.5 : 2} />
                {activeTab === 'quests' && <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></span>}
              </button>
              
              <button
                onClick={() => setActiveTab('coach')}
                className={`relative group transition-all duration-300 ${activeTab === 'coach' ? 'text-primary transform -translate-y-1' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                <MessageSquare size={24} strokeWidth={activeTab === 'coach' ? 2.5 : 2} />
                {activeTab === 'coach' && <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></span>}
              </button>

              <button
                onClick={() => setActiveTab('stats')}
                className={`relative group transition-all duration-300 ${activeTab === 'stats' ? 'text-primary transform -translate-y-1' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                <Activity size={24} strokeWidth={activeTab === 'stats' ? 2.5 : 2} />
                {activeTab === 'stats' && <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></span>}
              </button>
           </nav>
        </div>

        {/* Panic Overlay */}
        {isPanicOpen && (
          <BreathingExercise onClose={() => setIsPanicOpen(false)} />
        )}

      </div>
    </div>
  );
};

export default App;