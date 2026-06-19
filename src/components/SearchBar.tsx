import React, { useState } from 'react';

interface HistoryItem {
  username: string;
  avatarUrl: string;
}

interface SearchBarProps {
  onSearch: (username: string) => void;
  loading: boolean;
  history: HistoryItem[];
  onRemoveHistory: (username: string) => void;
}

export default function SearchBar({ onSearch, loading, history, onRemoveHistory }: SearchBarProps) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  const handleChipClick = (name: string) => {
    setUsername(name);
    onSearch(name);
  };

  return (
    <div className="w-full max-w-lg mx-auto mt-8 px-4" id="search-bar-container">
      <form onSubmit={handleSubmit} id="github-search-form">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {/* GitHub Icon */}
              <svg className="h-5 w-5 text-gray-400 dark:text-[#8B949E]" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </div>
            <input
              type="text"
              id="username-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full bg-white dark:bg-[#161B22] text-gray-900 dark:text-[#E6EDF3] placeholder-gray-400 dark:placeholder-[#8B949E] border border-gray-300 dark:border-[#30363D] rounded-[8px] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF] transition-all text-sm font-semibold shadow-sm"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            id="search-button"
            disabled={loading || !username.trim()}
            className="bg-[#0969DA] dark:bg-[#2188ff] hover:bg-[#0256b4] dark:hover:bg-[#0070f3] disabled:bg-gray-300 dark:disabled:bg-[#1f242c] disabled:text-gray-400 dark:disabled:text-[#8B949E] disabled:border-transparent dark:disabled:border-[#30363D] text-white font-semibold px-6 py-2.5 rounded-[8px] transition-all flex justify-center items-center gap-2 text-sm shadow-md"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Loading...</span>
              </>
            ) : (
              'Analyze'
            )}
          </button>
        </div>
      </form>

      {/* Search History Chips */}
      {history.length > 0 && (
        <div className="mt-4" id="search-history-chips">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-[#8B949E] block mb-2">
            Recent Searches
          </span>
          <div className="flex flex-wrap gap-2">
            {history.map((item) => (
              <div
                key={item.username}
                onClick={() => handleChipClick(item.username)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-[#161B22] dark:hover:bg-[#30363D] border border-gray-300 dark:border-[#30363D] text-xs font-semibold text-gray-700 dark:text-[#E6EDF3] transition-all cursor-pointer hover:scale-[1.02] shadow-sm select-none"
              >
                <img
                  src={item.avatarUrl}
                  alt={item.username}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>{item.username}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Avoid triggering chip search click
                    onRemoveHistory(item.username);
                  }}
                  className="p-0.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ml-0.5"
                  aria-label={`Remove ${item.username} from history`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
