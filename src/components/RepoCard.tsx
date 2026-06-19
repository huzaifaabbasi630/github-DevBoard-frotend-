import React from 'react';
import { GithubRepo } from '../types/github.types';

interface RepoCardProps {
  repos: GithubRepo[];
}

export default function RepoCard({ repos }: RepoCardProps) {
  return (
    <div className="max-w-4xl mx-auto mt-8 px-4 pb-12" id="repo-section">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Top Repositories</h3>
      
      {repos.length === 0 ? (
        <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 text-center text-gray-500 dark:text-[#8B949E] italic shadow-sm">
          No repositories found
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <div 
              key={repo.name} 
              className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-4 flex flex-col justify-between min-h-[140px] shadow-sm hover:scale-[1.01] transition-transform"
            >
              <div>
                <a 
                  href={repo.html_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#0969DA] dark:text-[#58A6FF] hover:underline font-bold text-base break-all inline-block"
                >
                  {repo.name}
                </a>
                
                {repo.description ? (
                  <p className="text-gray-500 dark:text-[#8B949E] text-sm mt-2 line-clamp-2 leading-relaxed">
                    {repo.description}
                  </p>
                ) : (
                  <p className="text-gray-400 dark:text-[#8B949E]/50 text-sm mt-2 italic">
                    No description
                  </p>
                )}
              </div>
              
              <div className="flex items-center justify-between mt-4 text-xs text-gray-500 dark:text-[#8B949E]">
                <div className="flex items-center gap-4">
                  {/* Stars Octicon */}
                  <div className="flex items-center gap-1 font-semibold">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 16 16" aria-label="stars">
                      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97 1.019 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l1.02-4.194L1.12 7.763a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/>
                    </svg>
                    <span>{repo.stargazers_count.toLocaleString()}</span>
                  </div>
                  
                  {/* Forks Octicon */}
                  <div className="flex items-center gap-1 font-semibold">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 16 16" aria-label="forks">
                      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878A2.25 2.25 0 0 0 9.25 3h-2.5A2.25 2.25 0 0 0 4.5 5.25v.122zM5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm8 5.378a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm0 2.122a2.25 2.25 0 1 0-1.5 0v-5.25a2.25 2.25 0 0 0-2.25-2.25h-2.5a2.25 2.25 0 0 0-2.25 2.25v5.25a2.25 2.25 0 1 0 1.5 0v-5.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v5.25c0 1.243-1.007 2.25-2.25 2.25h-4.5a2.25 2.25 0 0 1-2.25-2.25v-.878a2.251 2.251 0 0 0 1.5-2.122v-.122A.75.75 0 0 1 3.25 2h2.5a.75.75 0 0 1 .75.75v.128c0 .248.058.49.167.708l.05.101A.75.75 0 0 1 6.5 4H8v1.372h-1.5c0-.414-.336-.75-.75-.75h-.378a2.251 2.251 0 0 0-1.5-2.122V2h1.5a.75.75 0 0 1 .75.75v.878A2.25 2.25 0 0 0 7.25 6h2.5A2.25 2.25 0 0 0 12 3.75V2h1.5a.75.75 0 0 1 .75.75v5.378a2.25 2.25 0 1 0 1.5 0v-5.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V6c0 1.243-1.007 2.25-2.25 2.25h-4.5a2.25 2.25 0 0 1-2.25-2.25v-.878a2.251 2.251 0 0 0 1.5-2.122z"/>
                    </svg>
                    <span>{repo.forks_count.toLocaleString()}</span>
                  </div>
                </div>
                
                {/* Language Badge */}
                {repo.language && (
                  <span className="bg-[#0969da]/10 dark:bg-[#58a6ff]/10 text-[#0969DA] dark:text-[#58A6FF] border border-[#0969da]/20 dark:border-[#58a6ff]/20 px-2 py-0.5 rounded-full font-bold">
                    {repo.language}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
