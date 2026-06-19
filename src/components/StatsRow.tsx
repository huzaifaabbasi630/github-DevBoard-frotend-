import React from 'react';
import useCountUp from '../hooks/useCountUp';

interface StatsRowProps {
  totalStars: number;
  totalRepos: number;
  followers: number;
  totalLanguages: number;
}

export default function StatsRow({ totalStars, totalRepos, followers, totalLanguages }: StatsRowProps) {
  // Animate all four stats
  const animatedStars = useCountUp(totalStars);
  const animatedRepos = useCountUp(totalRepos);
  const animatedFollowers = useCountUp(followers);
  const animatedLanguages = useCountUp(totalLanguages);

  const stats = [
    { 
      value: animatedStars, 
      label: 'Total Stars', 
      colorClass: 'text-[#3FB950] dark:text-[#3FB950] text-emerald-600' 
    },
    { 
      value: animatedRepos, 
      label: 'Public Repos', 
      colorClass: 'text-[#3FB950] dark:text-[#3FB950] text-emerald-600' 
    },
    { 
      value: animatedFollowers, 
      label: 'Followers', 
      colorClass: 'text-[#58A6FF] dark:text-[#58A6FF] text-[#0969DA]' 
    },
    { 
      value: animatedLanguages, 
      label: 'Languages Used', 
      colorClass: 'text-[#58A6FF] dark:text-[#58A6FF] text-[#0969DA]' 
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mt-6 px-4" id="stats-row">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-5 text-center flex flex-col justify-center min-h-[110px] shadow-sm"
        >
          <span className={`text-3xl font-extrabold tracking-tight ${stat.colorClass}`}>
            {stat.value.toLocaleString()}
          </span>
          <span className="text-xs text-gray-500 dark:text-[#8B949E] mt-2 font-bold uppercase tracking-wider">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
