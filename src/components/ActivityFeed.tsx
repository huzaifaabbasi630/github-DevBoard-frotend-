import React, { useEffect, useState } from 'react';
import { fetchActivity } from '../api/github.api';
import { ActivityItem } from '../types/github.types';

interface ActivityFeedProps {
  username: string;
}

export default function ActivityFeed({ username }: ActivityFeedProps) {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchActivity(username)
      .then((data) => {
        if (active) {
          setActivities(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Failed to load activity');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [username]);

  const timeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    // Fallback if local clocks differ slightly
    if (seconds < 0) return 'just now';

    let interval = Math.floor(seconds / 31536000);
    if (interval >= 1) return `${interval} year${interval > 1 ? 's' : ''} ago`;
    
    interval = Math.floor(seconds / 2592000);
    if (interval >= 1) return `${interval} month${interval > 1 ? 's' : ''} ago`;
    
    interval = Math.floor(seconds / 86400);
    if (interval >= 1) return `${interval} day${interval > 1 ? 's' : ''} ago`;
    
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) return `${interval} hour${interval > 1 ? 's' : ''} ago`;
    
    interval = Math.floor(seconds / 60);
    if (interval >= 1) return `${interval} minute${interval > 1 ? 's' : ''} ago`;
    
    return seconds < 10 ? 'just now' : `${seconds} second${seconds !== 1 ? 's' : ''} ago`;
  };

  const getEventStyles = (type: string) => {
    switch (type) {
      case 'PushEvent':
        return {
          bgColor: 'bg-blue-500/10 dark:bg-blue-500/15',
          textColor: 'text-blue-600 dark:text-blue-400',
          borderColor: 'border-blue-500/30',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          ),
        };
      case 'CreateEvent':
        return {
          bgColor: 'bg-green-500/10 dark:bg-green-500/15',
          textColor: 'text-green-600 dark:text-green-400',
          borderColor: 'border-green-500/30',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
      case 'WatchEvent':
        return {
          bgColor: 'bg-amber-500/10 dark:bg-amber-500/15',
          textColor: 'text-amber-600 dark:text-amber-400',
          borderColor: 'border-amber-500/30',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ),
        };
      case 'ForkEvent':
        return {
          bgColor: 'bg-purple-500/10 dark:bg-purple-500/15',
          textColor: 'text-purple-600 dark:text-purple-400',
          borderColor: 'border-purple-500/30',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7a3 3 0 100-6 3 3 0 000 6zM8 7v7a4 4 0 004 4h4m0 0a3 3 0 100-6 3 3 0 000 6zm0-6V7a3 3 0 10-6 0v7" />
            </svg>
          ),
        };
      default:
        return {
          bgColor: 'bg-gray-500/10 dark:bg-gray-500/15',
          textColor: 'text-gray-600 dark:text-gray-400',
          borderColor: 'border-gray-500/30',
          icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
        };
    }
  };

  if (loading) {
    return (
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-center animate-pulse">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 w-1/4 mb-4 rounded"></div>
        <div className="space-y-3">
          <div className="h-10 bg-gray-200 dark:bg-gray-800 w-full rounded"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-800 w-full rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div 
      className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328]" 
      id="activity-feed-card"
    >
      <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-6">
        Recent Activity
      </h3>

      {activities.length === 0 ? (
        <div className="text-center py-6 italic text-gray-500 dark:text-[#8B949E] text-sm">
          No recent activity found
        </div>
      ) : (
        <div className="relative pl-6 border-l-2 border-gray-200 dark:border-[#30363D] space-y-6">
          {activities.map((act, index) => {
            const styles = getEventStyles(act.type);
            return (
              <div key={index} className="relative flex items-start gap-4">
                {/* Colored Timeline Dot */}
                <div 
                  className={`absolute -left-[35px] top-1 flex items-center justify-center w-[18px] h-[18px] rounded-full border bg-white dark:bg-[#0D1117] ${styles.bgColor} ${styles.textColor} ${styles.borderColor}`}
                >
                  {styles.icon}
                </div>

                {/* Event Description */}
                <div className="flex-grow">
                  <div className="text-sm font-medium">
                    <span className="text-gray-900 dark:text-white">{act.description}</span>{' '}
                    <span className="text-[#0969DA] dark:text-[#58A6FF] font-semibold break-all">
                      {act.repoName}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-500 dark:text-[#8B949E] mt-0.5 block">
                    {timeAgo(act.createdAt)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
