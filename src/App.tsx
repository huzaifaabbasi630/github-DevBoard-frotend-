import React, { useState, useCallback } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Components
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import StatsRow from './components/StatsRow';
import LanguageChart from './components/LanguageChart';
import RepoCard from './components/RepoCard';
import Loader from './components/Loader';
import ThemeToggle from './components/ThemeToggle';
import ContributionHeatmap from './components/ContributionHeatmap';
import StreakCard from './components/StreakCard';
import ProductivityChart from './components/ProductivityChart';
import ActivityFeed from './components/ActivityFeed';
import GenerateCardButton from './components/GenerateCardButton';
import ExportPDFButton from './components/ExportPDFButton';
import CompareMode from './components/CompareMode';

// Types & API
import { fetchGithubData } from './api/github.api';
import { GithubData, ContributionWeek } from './types/github.types';

// ─── History helpers ────────────────────────────────────────────────────────
interface HistoryItem {
  username: string;
  avatarUrl: string;
}

const HISTORY_KEY = 'devboard-search-history';
const MAX_HISTORY = 5;

function loadHistory(): HistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveHistory(items: HistoryItem[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
}

// ─── Inner App (needs ThemeProvider above) ──────────────────────────────────
function AppInner() {
  const { theme } = useTheme();

  const [activeTab, setActiveTab] = useState<'analyze' | 'compare'>('analyze');
  const [data, setData] = useState<GithubData | null>(null);
  const [currentUsername, setCurrentUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);
  const [contributionWeeks, setContributionWeeks] = useState<ContributionWeek[]>([]);

  // ── Search ─────────────────────────────────────────────────────────────────
  const handleSearch = useCallback(async (username: string) => {
    setLoading(true);
    setError(null);
    setData(null);
    setContributionWeeks([]);
    setCurrentUsername(username);

    try {
      const result = await fetchGithubData(username);
      setData(result);

      // Update search history (deduplicate, newest first, max 5)
      setHistory((prev) => {
        const filtered = prev.filter(
          (h) => h.username.toLowerCase() !== username.toLowerCase()
        );
        const updated = [
          { username, avatarUrl: result.profile.avatar_url },
          ...filtered,
        ].slice(0, MAX_HISTORY);
        saveHistory(updated);
        return updated;
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRemoveHistory = useCallback((username: string) => {
    setHistory((prev) => {
      const updated = prev.filter((h) => h.username !== username);
      saveHistory(updated);
      return updated;
    });
  }, []);

  // ── Theme classes ──────────────────────────────────────────────────────────
  const isDark = theme === 'dark';
  const pageBg = isDark ? 'bg-[#0D1117]' : 'bg-[#FFFFFF]';
  const textPrimary = isDark ? 'text-[#E6EDF3]' : 'text-[#1F2328]';
  const navBg = isDark
    ? 'bg-[#161B22] border-[#30363D]'
    : 'bg-[#F6F8FA] border-[#D0D7DE]';

  // ── Tab styles ─────────────────────────────────────────────────────────────
  const tabActive = isDark
    ? 'bg-[#0D1117] text-white border border-[#30363D] shadow-sm'
    : 'bg-white text-[#1F2328] border border-[#D0D7DE] shadow-sm';
  const tabInactive = isDark
    ? 'text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#21262d]'
    : 'text-[#656D76] hover:text-[#1F2328] hover:bg-[#EAEEF2]';

  return (
    <div className={`min-h-screen ${pageBg} ${textPrimary} transition-colors duration-300`}>

      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <nav
        className={`sticky top-0 z-50 border-b ${navBg} px-4 py-3 flex items-center justify-between`}
        id="devboard-navbar"
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-full border ${isDark ? 'bg-[#0D1117] border-[#30363D]' : 'bg-white border-[#D0D7DE]'} shadow`}
          >
            <svg className="w-5 h-5 text-[#58A6FF]" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h1 className={`text-base font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#1F2328]'}`}>
              DevBoard
            </h1>
            <p className={`text-[10px] font-medium ${isDark ? 'text-[#8B949E]' : 'text-[#656D76]'} hidden sm:block`}>
              GitHub Analytics Dashboard
            </p>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {data && activeTab === 'analyze' && (
            <ExportPDFButton username={currentUsername} />
          )}
          <ThemeToggle />
        </div>
      </nav>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main className="py-8 px-4">

        {/* Tabs */}
        <div className="flex justify-center mb-8" id="mode-tabs">
          <div
            className={`flex gap-1 p-1 rounded-xl border ${isDark ? 'bg-[#161B22] border-[#30363D]' : 'bg-[#F6F8FA] border-[#D0D7DE]'}`}
          >
            <button
              id="tab-analyze"
              onClick={() => setActiveTab('analyze')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'analyze' ? tabActive : tabInactive
              }`}
            >
              🔍 Analyze
            </button>
            <button
              id="tab-compare"
              onClick={() => setActiveTab('compare')}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'compare' ? tabActive : tabInactive
              }`}
            >
              ⚖️ Compare
            </button>
          </div>
        </div>

        {/* ── ANALYZE TAB ─────────────────────────────────────────────────── */}
        {activeTab === 'analyze' && (
          <>
            {/* Search bar with history */}
            <SearchBar
              onSearch={handleSearch}
              loading={loading}
              history={history}
              onRemoveHistory={handleRemoveHistory}
            />

            {/* Error */}
            {error && (
              <div className="max-w-lg mx-auto mt-6 px-4" id="error-message">
                <div
                  className={`rounded-[8px] p-4 text-center text-sm font-semibold flex items-center justify-center gap-2 ${
                    isDark
                      ? 'bg-[#2d1215] text-[#ff7b72] border border-[#f85149]/40'
                      : 'bg-red-50 text-red-700 border border-red-300'
                  }`}
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{error}</span>
                </div>
              </div>
            )}

            {/* Loader */}
            {loading && <Loader />}

            {/* Results */}
            {data && !loading && (
              <div id="devboard-results" className="space-y-0">

                {/* 1. ProfileCard + GenerateCardButton */}
                <div>
                  <ProfileCard profile={data.profile} />
                  <GenerateCardButton
                    profile={data.profile}
                    totalStars={data.totalStars}
                    languages={data.languages}
                  />
                </div>

                {/* 2. Contribution Heatmap */}
                <ContributionHeatmap
                  username={currentUsername}
                  onWeeksLoaded={setContributionWeeks}
                />

                {/* 3. Streak Card (uses heatmap weeks) */}
                {contributionWeeks.length > 0 && (
                  <StreakCard weeks={contributionWeeks} />
                )}

                {/* 4. Stats Row */}
                <StatsRow
                  totalStars={data.totalStars}
                  totalRepos={data.profile.public_repos}
                  followers={data.profile.followers}
                  totalLanguages={data.totalLanguages}
                />

                {/* 5. Productivity Chart */}
                <ProductivityChart
                  commitsByDay={data.commitsByDay}
                  peakDay={data.peakDay}
                  peakHour={data.peakHour}
                />

                {/* 6. Activity Feed */}
                <ActivityFeed username={currentUsername} />

                {/* 7. Language Chart */}
                <LanguageChart languages={data.languages} />

                {/* 8. Repo Cards */}
                <RepoCard repos={data.repos} />
              </div>
            )}

            {/* Empty state — no search yet */}
            {!data && !loading && !error && (
              <div className="flex flex-col items-center justify-center mt-20 gap-4 text-center px-4">
                <div
                  className={`p-6 rounded-full border ${isDark ? 'bg-[#161B22] border-[#30363D]' : 'bg-[#F6F8FA] border-[#D0D7DE]'} shadow-lg`}
                >
                  <svg className="w-14 h-14 text-[#58A6FF]" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#1F2328]'}`}>
                  Search a GitHub profile
                </h2>
                <p className={`text-sm max-w-sm ${isDark ? 'text-[#8B949E]' : 'text-[#656D76]'}`}>
                  Enter any GitHub username above to view detailed analytics — contributions, streaks, productivity patterns, top repos, and more.
                </p>
              </div>
            )}
          </>
        )}

        {/* ── COMPARE TAB ─────────────────────────────────────────────────── */}
        {activeTab === 'compare' && <CompareMode />}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer
        className={`border-t ${isDark ? 'border-[#30363D] text-[#8B949E]' : 'border-[#D0D7DE] text-[#656D76]'} text-center text-xs py-6 mt-4`}
      >
        Built with ❤️ using <span className="font-semibold text-[#58A6FF]">DevBoard</span> — GitHub Analytics Dashboard
      </footer>
    </div>
  );
}

// ─── Root export wrapped in ThemeProvider ────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
