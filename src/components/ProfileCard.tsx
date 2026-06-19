import React from 'react';
import { GithubProfile } from '../types/github.types';
import useCountUp from '../hooks/useCountUp';

interface ProfileCardProps {
  profile: GithubProfile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  // Animate the three stats counts inside the profile card
  const animatedFollowers = useCountUp(profile.followers);
  const animatedFollowing = useCountUp(profile.following);
  const animatedPublicRepos = useCountUp(profile.public_repos);

  return (
    <div 
      className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-8 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328]" 
      id="profile-card"
    >
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        {/* Avatar */}
        <img
          src={profile.avatar_url}
          alt={profile.name || 'User Avatar'}
          className="w-20 h-20 rounded-full border-2 border-[#D0D7DE] dark:border-[#30363D] object-cover shadow-sm"
          crossOrigin="anonymous" // Helpful for html2canvas
        />

        {/* Content */}
        <div className="flex-grow text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold text-gray-900 dark:text-white hover:text-[#0969DA] dark:hover:text-[#58A6FF] transition-colors"
            >
              {profile.name || 'No Name Provided'}
            </a>
          </div>

          {profile.bio ? (
            <p className="text-gray-500 dark:text-[#8B949E] mt-2 text-sm max-w-2xl font-medium">{profile.bio}</p>
          ) : (
            <p className="text-gray-400 dark:text-[#8B949E] italic mt-2 text-sm">No biography available</p>
          )}

          {profile.location && (
            <div className="flex items-center justify-center md:justify-start gap-1.5 mt-3 text-sm text-gray-500 dark:text-[#8B949E] font-medium">
              {/* Location Pin Icon */}
              <svg className="w-4 h-4 text-gray-400 dark:text-[#8B949E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{profile.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats row inside profile card */}
      <div className="grid grid-cols-3 border-t border-[#D0D7DE] dark:border-[#30363D] mt-6 pt-4 text-center">
        <div>
          <div className="text-xl font-bold text-gray-900 dark:text-white">
            {animatedFollowers.toLocaleString()}
          </div>
          <div className="text-[10px] text-gray-500 dark:text-[#8B949E] uppercase tracking-wider mt-1 font-bold">
            Followers
          </div>
        </div>
        <div>
          <div className="text-xl font-bold text-gray-900 dark:text-white">
            {animatedFollowing.toLocaleString()}
          </div>
          <div className="text-[10px] text-gray-500 dark:text-[#8B949E] uppercase tracking-wider mt-1 font-bold">
            Following
          </div>
        </div>
        <div>
          <div className="text-xl font-bold text-gray-900 dark:text-white">
            {animatedPublicRepos.toLocaleString()}
          </div>
          <div className="text-[10px] text-gray-500 dark:text-[#8B949E] uppercase tracking-wider mt-1 font-bold">
            Public Repos
          </div>
        </div>
      </div>
    </div>
  );
}
