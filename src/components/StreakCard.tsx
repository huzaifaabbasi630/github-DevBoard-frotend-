import React from 'react';
import { ContributionWeek } from '../types/github.types';

interface StreakCardProps {
  weeks: ContributionWeek[];
}

export default function StreakCard({ weeks }: StreakCardProps) {
  // Flatten all contribution days and sort by date ascending
  const allDays = weeks
    .flatMap((w) => w.contributionDays)
    .filter((d) => d.date) // Ensure date is present
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Calculate streaks
  let longestStreak = 0;
  let currentStreak = 0;
  let tempStreak = 0;

  for (const day of allDays) {
    if (day.contributionCount > 0) {
      tempStreak++;
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
    } else {
      tempStreak = 0;
    }
  }

  // Calculate current streak tracing backwards
  // Find if today or yesterday has contributions. If both don't, current streak is 0.
  // Otherwise, start counting back from the last day that has contributions.
  if (allDays.length > 0) {
    let lastIdx = allDays.length - 1;
    
    // Find if either of the last two days had contributions
    // (covers cases where today's contribution isn't pushed yet but yesterday's was)
    const lastDay = allDays[lastIdx];
    const secondLastDay = lastIdx > 0 ? allDays[lastIdx - 1] : null;

    const lastDayActive = lastDay && lastDay.contributionCount > 0;
    const secondLastActive = secondLastDay && secondLastDay.contributionCount > 0;

    if (lastDayActive || secondLastActive) {
      // Start tracing backwards from the last active day
      let traceIdx = lastDayActive ? lastIdx : lastIdx - 1;
      while (traceIdx >= 0 && allDays[traceIdx].contributionCount > 0) {
        currentStreak++;
        traceIdx--;
      }
    }
  }

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mt-6 px-4" 
      id="streak-card"
    >
      {/* Current Streak */}
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-5 flex items-center justify-between shadow-sm">
        <div className="flex flex-col">
          <span className="text-sm dark:text-[#8B949E] text-gray-500 font-medium">
            Current Streak
          </span>
          <span className="text-3xl font-extrabold tracking-tight mt-1 text-gray-900 dark:text-white flex items-center gap-2">
            {currentStreak.toLocaleString()} {currentStreak === 1 ? 'day' : 'days'}
            {currentStreak > 7 && (
              <span className="text-2xl animate-bounce" title="On fire! 🔥">🔥</span>
            )}
          </span>
        </div>
        <div className="p-3 bg-orange-500/10 text-orange-500 dark:text-orange-400 rounded-full">
          {/* Flame Icon */}
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" className="hidden" />
            <path d="M12 2.25c0 .69-.07 1.37-.2 2.03-.22 1.09-.7 2.08-1.39 2.92a6.974 6.974 0 00-1.4 2.87 6.953 6.953 0 00.32 3.82c.16.4.38.77.66 1.1.28.32.61.59.98.8.44.24.93.36 1.43.36.42 0 .84-.08 1.23-.24.39-.16.74-.4 1.03-.7.29-.3.51-.66.66-1.05.15-.39.22-.8.22-1.22 0-.84-.27-1.65-.77-2.31a6.93 6.93 0 00-2.02-1.9c-.31-.19-.58-.45-.79-.76a3.24 3.24 0 01-.46-1.12c-.08-.4-.08-.8 0-1.2.14-.71.51-1.35 1.05-1.81.42-.36.93-.61 1.48-.72.55-.11 1.11-.08 1.65.1.75.25 1.41.72 1.88 1.34s.74 1.36.78 2.13c.04.77-.14 1.54-.52 2.2a6.974 6.974 0 01-2.22 2.5 7.027 7.027 0 01-3.69 1.08c-.6 0-1.19-.07-1.76-.2a6.96 6.96 0 01-3-1.63 7.027 7.027 0 01-2-3.14c-.16-.57-.24-1.17-.24-1.77 0-1.22.31-2.41.9-3.47a6.974 6.974 0 012.44-2.52c.98-.6 2.11-.91 3.26-.91.56 0 1.11.08 1.63.23a6.93 6.93 0 012.75 1.58c.24.22.45.47.63.74.18.27.31.57.39.88.08.31.11.63.09.95a3.24 3.24 0 01-.43 1.48c-.28.45-.67.81-1.14 1.04-.47.23-1 .33-1.52.29a3.24 3.24 0 01-1.74-.75 3.21 3.21 0 01-.96-1.64c-.09-.54-.03-1.1.18-1.6.21-.5.56-.93 1.01-1.24z" />
          </svg>
        </div>
      </div>

      {/* Longest Streak */}
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-5 flex items-center justify-between shadow-sm">
        <div className="flex flex-col">
          <span className="text-sm dark:text-[#8B949E] text-gray-500 font-medium">
            Longest Streak
          </span>
          <span className="text-3xl font-extrabold tracking-tight mt-1 text-gray-900 dark:text-white">
            {longestStreak.toLocaleString()} {longestStreak === 1 ? 'day' : 'days'}
          </span>
        </div>
        <div className="p-3 bg-blue-500/10 text-blue-500 dark:text-blue-400 rounded-full">
          {/* Trophy Icon */}
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
