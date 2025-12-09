import React from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { UserStats } from '../types';
import { Heart, TrendingUp, Calendar, Zap } from 'lucide-react';

interface StatsViewProps {
  stats: UserStats;
}

const data = [
  { day: 'M', bravery: 30, heartRate: 85 },
  { day: 'T', bravery: 45, heartRate: 92 },
  { day: 'W', bravery: 20, heartRate: 78 },
  { day: 'T', bravery: 60, heartRate: 88 },
  { day: 'F', bravery: 75, heartRate: 95 },
  { day: 'S', bravery: 85, heartRate: 82 },
  { day: 'S', bravery: 90, heartRate: 80 },
];

const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white dark:bg-[#151A23] rounded-3xl p-5 border border-gray-100 dark:border-white/5 relative overflow-hidden">
    <div className={`absolute -right-4 -top-4 w-20 h-20 bg-${color}-500/10 rounded-full blur-xl`}></div>
    <div className="flex items-start justify-between mb-2">
      <div>
         <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
         <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h4>
      </div>
      <div className={`p-2 rounded-xl bg-${color}-500/10 text-${color}-500`}>
         <Icon size={20} />
      </div>
    </div>
    <p className="text-xs text-gray-400">{subtext}</p>
  </div>
);

export const StatsView: React.FC<StatsViewProps> = ({ stats }) => {
  return (
    <div className="space-y-4 pb-24">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
           title="Streak" 
           value={`${stats.streak} Days`} 
           subtext="Keep the momentum" 
           icon={Zap} 
           color="orange" 
        />
        <StatCard 
           title="Level" 
           value={stats.level} 
           subtext={`${stats.currentXP} / ${stats.nextLevelXP} XP`} 
           icon={TrendingUp} 
           color="blue" 
        />
      </div>

      {/* Chart 1 */}
      <div className="bg-white dark:bg-[#151A23] rounded-3xl p-6 border border-gray-100 dark:border-white/5 shadow-sm">
        <div className="flex items-center justify-between mb-6">
           <h3 className="font-bold text-gray-900 dark:text-white">Bravery Trend</h3>
           <div className="px-2 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-lg">+12%</div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorBravery" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C5DD3" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6C5DD3" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', background: '#1F2937', border: 'none', color: '#fff' }}
              />
              <Area type="monotone" dataKey="bravery" stroke="#6C5DD3" strokeWidth={3} fillOpacity={1} fill="url(#colorBravery)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2 */}
      <div className="bg-white dark:bg-[#151A23] rounded-3xl p-6 border border-gray-100 dark:border-white/5 shadow-sm">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center gap-2">
              <div className="p-1.5 bg-red-500/10 rounded-lg text-red-500">
                <Heart size={16} fill="currentColor" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">Stress Response</h3>
           </div>
           <span className="text-xs text-gray-500">Last 7 Quests</span>
        </div>
        
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="day" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                 contentStyle={{ borderRadius: '12px', background: '#1F2937', border: 'none', color: '#fff' }}
              />
              <Line type="monotone" dataKey="heartRate" stroke="#FF754C" strokeWidth={3} dot={{ r: 4, fill: '#FF754C', strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};