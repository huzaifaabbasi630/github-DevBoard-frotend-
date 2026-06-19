import React from 'react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-5" id="loader">
      {/* Animated ring spinner */}
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-[#30363D]" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#58A6FF] dark:border-t-[#58A6FF] border-t-[#0969DA] animate-spin" />
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-sm font-semibold text-gray-700 dark:text-[#E6EDF3]">
          Fetching GitHub data...
        </p>
        <p className="text-xs text-gray-400 dark:text-[#8B949E]">
          This may take a moment
        </p>
      </div>
    </div>
  );
}
