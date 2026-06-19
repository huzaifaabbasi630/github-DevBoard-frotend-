import React, { useState } from 'react';
import { fetchGithubData } from '../api/github.api';
import { GithubData } from '../types/github.types';
import Loader from './Loader';

export default function CompareMode() {
  const [user1, setUser1] = useState('');
  const [user2, setUser2] = useState('');
  const [data1, setData1] = useState<GithubData | null>(null);
  const [data2, setData2] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user1.trim() || !user2.trim()) return;

    setLoading(true);
    setError(null);
    setData1(null);
    setData2(null);

    try {
      const [res1, res2] = await Promise.all([
        fetchGithubData(user1.trim()),
        fetchGithubData(user2.trim())
      ]);
      setData1(res1);
      setData2(res2);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'One or both GitHub users could not be found.');
    } finally {
      setLoading(false);
    }
  };

  const getWinner = (val1: number, val2: number) => {
    if (val1 > val2) return 1;
    if (val2 > val1) return 2;
    return 0; // Tie
  };

  const WinnerBadge = () => (
    <span className="bg-emerald-500/10 text-emerald-600 dark:text-[#3FB950] border border-emerald-500/20 dark:border-[#3fb950]/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase animate-pulse flex items-center gap-1">
      🏆 Winner
    </span>
  );

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4" id="compare-mode-container">
      {/* Form */}
      <form onSubmit={handleCompare} className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-xl p-6 shadow-sm mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center sm:text-left">
          Compare GitHub Profiles
        </h3>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="w-full relative">
            <input
              type="text"
              placeholder="First username..."
              value={user1}
              onChange={(e) => setUser1(e.target.value)}
              disabled={loading}
              className="w-full bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#E6EDF3] border border-[#D0D7DE] dark:border-[#30363D] rounded-[8px] px-4 py-2.5 focus:outline-none focus:border-[#58A6FF] dark:focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF] transition-all text-sm font-medium"
            />
          </div>
          <span className="text-sm font-bold text-gray-500 dark:text-[#8B949E]">VS</span>
          <div className="w-full relative">
            <input
              type="text"
              placeholder="Second username..."
              value={user2}
              onChange={(e) => setUser2(e.target.value)}
              disabled={loading}
              className="w-full bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#E6EDF3] border border-[#D0D7DE] dark:border-[#30363D] rounded-[8px] px-4 py-2.5 focus:outline-none focus:border-[#58A6FF] dark:focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF] transition-all text-sm font-medium"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !user1.trim() || !user2.trim()}
            className="w-full sm:w-auto bg-[#2188ff] hover:bg-[#0070f3] disabled:bg-gray-300 dark:disabled:bg-[#1f242c] disabled:text-gray-500 text-white font-semibold px-8 py-2.5 rounded-[8px] transition-all text-sm shadow-md flex justify-center items-center shrink-0"
          >
            Compare
          </button>
        </div>
      </form>

      {/* Loading state */}
      {loading && <Loader />}

      {/* Error state */}
      {error && (
        <div className="max-w-lg mx-auto bg-[#2d1215] text-[#ff7b72] border border-[#f85149]/40 rounded-[8px] p-4 text-center text-sm font-semibold flex items-center justify-center gap-2 mb-6">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Comparison Grid */}
      {data1 && data2 && !loading && (
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Card Left User */}
          <div className="flex-1 bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-xl p-6 flex flex-col justify-between text-center">
            <div className="flex flex-col items-center">
              <img
                src={data1.profile.avatar_url}
                alt={data1.profile.name || data1.profile.login}
                className="w-24 h-24 rounded-full border-2 border-gray-300 dark:border-[#30363D] object-cover mb-4 shadow"
              />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white truncate max-w-full">
                {data1.profile.name || 'No Name'}
              </h4>
              <span className="text-sm text-gray-500 dark:text-[#8B949E] font-medium">@{data1.profile.login}</span>
              <p className="text-xs text-gray-500 dark:text-[#8B949E] mt-3 italic line-clamp-3 leading-relaxed">
                {data1.profile.bio || 'No biography available.'}
              </p>
            </div>
            <div className="border-t border-[#D0D7DE] dark:border-[#30363D]/50 mt-6 pt-4 flex flex-col gap-1 text-xs text-gray-500 dark:text-[#8B949E]">
              <span>📍 {data1.profile.location || 'Unknown location'}</span>
              <span>📅 Joined {new Date(data1.profile.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Stats Breakdown Column */}
          <div className="w-full lg:w-[420px] bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-xl p-6 flex flex-col justify-center">
            <h4 className="text-center font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs mb-6">
              Stats Duel
            </h4>
            <div className="space-y-6">
              {/* Stars Duel */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-[#8B949E] font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data1.totalStars.toLocaleString()}</span>
                    {getWinner(data1.totalStars, data2.totalStars) === 1 && <WinnerBadge />}
                  </div>
                  <span>Stars</span>
                  <div className="flex items-center gap-1.5">
                    {getWinner(data1.totalStars, data2.totalStars) === 2 && <WinnerBadge />}
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data2.totalStars.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${(data1.totalStars / (data1.totalStars + data2.totalStars || 1)) * 100}%` }}
                    className="bg-emerald-500 dark:bg-[#3FB950] h-full"
                  />
                  <div
                    style={{ width: `${(data2.totalStars / (data1.totalStars + data2.totalStars || 1)) * 100}%` }}
                    className="bg-indigo-500 dark:bg-[#58A6FF] h-full"
                  />
                </div>
              </div>

              {/* Followers Duel */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-[#8B949E] font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data1.profile.followers.toLocaleString()}</span>
                    {getWinner(data1.profile.followers, data2.profile.followers) === 1 && <WinnerBadge />}
                  </div>
                  <span>Followers</span>
                  <div className="flex items-center gap-1.5">
                    {getWinner(data1.profile.followers, data2.profile.followers) === 2 && <WinnerBadge />}
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data2.profile.followers.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${(data1.profile.followers / (data1.profile.followers + data2.profile.followers || 1)) * 100}%` }}
                    className="bg-emerald-500 dark:bg-[#3FB950] h-full"
                  />
                  <div
                    style={{ width: `${(data2.profile.followers / (data1.profile.followers + data2.profile.followers || 1)) * 100}%` }}
                    className="bg-indigo-500 dark:bg-[#58A6FF] h-full"
                  />
                </div>
              </div>

              {/* Repos Duel */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-[#8B949E] font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data1.profile.public_repos.toLocaleString()}</span>
                    {getWinner(data1.profile.public_repos, data2.profile.public_repos) === 1 && <WinnerBadge />}
                  </div>
                  <span>Repos</span>
                  <div className="flex items-center gap-1.5">
                    {getWinner(data1.profile.public_repos, data2.profile.public_repos) === 2 && <WinnerBadge />}
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data2.profile.public_repos.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${(data1.profile.public_repos / (data1.profile.public_repos + data2.profile.public_repos || 1)) * 100}%` }}
                    className="bg-emerald-500 dark:bg-[#3FB950] h-full"
                  />
                  <div
                    style={{ width: `${(data2.profile.public_repos / (data1.profile.public_repos + data2.profile.public_repos || 1)) * 100}%` }}
                    className="bg-indigo-500 dark:bg-[#58A6FF] h-full"
                  />
                </div>
              </div>

              {/* Languages Duel */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-[#8B949E] font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data1.totalLanguages.toLocaleString()}</span>
                    {getWinner(data1.totalLanguages, data2.totalLanguages) === 1 && <WinnerBadge />}
                  </div>
                  <span>Languages</span>
                  <div className="flex items-center gap-1.5">
                    {getWinner(data1.totalLanguages, data2.totalLanguages) === 2 && <WinnerBadge />}
                    <span className="text-sm text-gray-900 dark:text-white font-extrabold">{data2.totalLanguages.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${(data1.totalLanguages / (data1.totalLanguages + data2.totalLanguages || 1)) * 100}%` }}
                    className="bg-emerald-500 dark:bg-[#3FB950] h-full"
                  />
                  <div
                    style={{ width: `${(data2.totalLanguages / (data1.totalLanguages + data2.totalLanguages || 1)) * 100}%` }}
                    className="bg-indigo-500 dark:bg-[#58A6FF] h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card Right User */}
          <div className="flex-1 bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-xl p-6 flex flex-col justify-between text-center">
            <div className="flex flex-col items-center">
              <img
                src={data2.profile.avatar_url}
                alt={data2.profile.name || data2.profile.login}
                className="w-24 h-24 rounded-full border-2 border-gray-300 dark:border-[#30363D] object-cover mb-4 shadow"
              />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white truncate max-w-full">
                {data2.profile.name || 'No Name'}
              </h4>
              <span className="text-sm text-gray-500 dark:text-[#8B949E] font-medium">@{data2.profile.login}</span>
              <p className="text-xs text-gray-500 dark:text-[#8B949E] mt-3 italic line-clamp-3 leading-relaxed">
                {data2.profile.bio || 'No biography available.'}
              </p>
            </div>
            <div className="border-t border-[#D0D7DE] dark:border-[#30363D]/50 mt-6 pt-4 flex flex-col gap-1 text-xs text-gray-500 dark:text-[#8B949E]">
              <span>📍 {data2.profile.location || 'Unknown location'}</span>
              <span>📅 Joined {new Date(data2.profile.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
