import React from 'react';
import { GithubProfile } from '../types/github.types';

interface ShareableCardProps {
  profile: GithubProfile;
  totalStars: number;
  languages: Record<string, number>;
}

export default function ShareableCard({ profile, totalStars, languages }: ShareableCardProps) {
  // Extract top 3 languages
  const topLanguages = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name);

  return (
    <div
      id="shareable-profile-card"
      style={{ width: '600px', height: '300px' }}
      className="bg-[#0D1117] text-[#E6EDF3] border border-[#30363D] rounded-xl p-8 flex flex-col justify-between font-sans relative overflow-hidden select-none"
    >
      {/* Decorative Grid Effect in background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#58A6FF_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Main card body */}
      <div className="flex gap-8 items-start relative z-10">
        {/* Left Side: Avatar, Name, Bio */}
        <div className="w-[240px] flex flex-col items-center text-center">
          <img
            src={profile.avatar_url}
            alt={profile.name || 'User Avatar'}
            className="w-24 h-24 rounded-full border-2 border-[#58A6FF] object-cover shadow-lg shadow-[#58A6FF]/10 mb-3"
            crossOrigin="anonymous"
          />
          <h4 className="text-lg font-bold text-white tracking-wide truncate max-w-full">
            {profile.name || profile.login}
          </h4>
          <p className="text-[10px] text-[#8B949E] font-semibold mb-2">
            @{profile.login}
          </p>
          <p className="text-[11px] text-[#8B949E] italic line-clamp-3 leading-snug px-1">
            {profile.bio || 'No biography available.'}
          </p>
        </div>

        {/* Vertical divider */}
        <div className="w-[1px] h-[180px] bg-[#30363D]" />

        {/* Right Side: Stats Grid and Languages */}
        <div className="flex-1 flex flex-col justify-between h-[180px]">
          {/* Stats Row */}
          <div>
            <span className="text-[10px] text-[#8B949E] uppercase tracking-wider font-bold">Key Stats</span>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-2.5 text-center flex flex-col justify-center">
                <span className="text-base font-extrabold text-[#3FB950] leading-none">
                  {totalStars.toLocaleString()}
                </span>
                <span className="text-[9px] text-[#8B949E] mt-1 font-semibold">Stars</span>
              </div>
              <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-2.5 text-center flex flex-col justify-center">
                <span className="text-base font-extrabold text-[#58A6FF] leading-none">
                  {profile.public_repos.toLocaleString()}
                </span>
                <span className="text-[9px] text-[#8B949E] mt-1 font-semibold">Repos</span>
              </div>
              <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-2.5 text-center flex flex-col justify-center">
                <span className="text-base font-extrabold text-[#D2A8FF] leading-none">
                  {profile.followers.toLocaleString()}
                </span>
                <span className="text-[9px] text-[#8B949E] mt-1 font-semibold">Followers</span>
              </div>
            </div>
          </div>

          {/* Languages Section */}
          <div>
            <span className="text-[10px] text-[#8B949E] uppercase tracking-wider font-bold block mb-2">
              Top Tech Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {topLanguages.length > 0 ? (
                topLanguages.map((lang, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#58A6FF]/10 text-[#58A6FF] border border-[#58A6FF]/20"
                  >
                    {lang}
                  </span>
                ))
              ) : (
                <span className="text-[10px] text-[#8B949E] italic">No language data found.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="flex items-center justify-between border-t border-[#30363D]/50 pt-3 relative z-10">
        <span className="text-[9px] text-[#8B949E] font-medium">
          Generated via DevBoard GitHub Dashboard
        </span>
        <div className="flex items-center gap-1 text-[#58A6FF]">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          <span className="text-[10px] font-extrabold tracking-tight">DevBoard</span>
        </div>
      </div>
    </div>
  );
}
