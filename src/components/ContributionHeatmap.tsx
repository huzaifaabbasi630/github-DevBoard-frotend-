import React, { useEffect, useState, useRef } from 'react';
import { fetchContributions } from '../api/github.api';
import { ContributionData, ContributionWeek, ContributionDay } from '../types/github.types';
import { useTheme } from '../context/ThemeContext';

interface ContributionHeatmapProps {
  username: string;
  onWeeksLoaded?: (weeks: ContributionWeek[]) => void;
}

export default function ContributionHeatmap({ username, onWeeksLoaded }: ContributionHeatmapProps) {
  const [data, setData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();
  
  // Custom tooltip state
  const [tooltip, setTooltip] = useState<{
    text: string;
    visible: boolean;
    x: number;
    y: number;
  }>({ text: '', visible: false, x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    
    fetchContributions(username)
      .then((res) => {
        if (active) {
          setData(res);
          setLoading(false);
          if (onWeeksLoaded && res.weeks) {
            onWeeksLoaded(res.weeks);
          }
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Failed to load contributions');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (loading) {
    return (
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-center animate-pulse">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 w-1/3 mx-auto mb-4 rounded"></div>
        <div className="h-28 bg-gray-200 dark:bg-gray-800 w-full rounded"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-center text-red-500">
        {error || 'Error loading contribution data'}
      </div>
    );
  }

  const { totalContributions, weeks } = data;
  const isDark = theme === 'dark';

  // Get color based on contribution count and dark/light theme
  const getContributionColor = (count: number) => {
    if (isDark) {
      if (count === 0) return '#161B22';
      if (count <= 3) return '#0E4429';
      if (count <= 6) return '#006D32';
      if (count <= 9) return '#26A641';
      return '#39D353';
    } else {
      if (count === 0) return '#EBEDF0';
      if (count <= 3) return '#9BE9A8';
      if (count <= 6) return '#40C463';
      if (count <= 9) return '#30A14E';
      return '#216E39';
    }
  };

  // Format date for tooltip: "X contributions on Month Day, Year"
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, day: ContributionDay) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();
    
    if (containerRect) {
      // Calculate position relative to the container
      const x = rect.left - containerRect.left + rect.width / 2;
      const y = rect.top - containerRect.top - 38; // Show 38px above cell
      
      const countText = day.contributionCount === 0 ? 'No' : day.contributionCount;
      const contributionWord = day.contributionCount === 1 ? 'contribution' : 'contributions';
      
      setTooltip({
        text: `${countText} ${contributionWord} on ${formatDate(day.date)}`,
        visible: true,
        x,
        y
      });
    }
  };

  const handleMouseLeave = () => {
    setTooltip(prev => ({ ...prev, visible: false }));
  };

  // Generate month labels by identifying when the month changes between weeks
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthLabels: { text: string; colIndex: number }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, wIdx) => {
    // Find the first valid day in the week to check its month
    const validDay = week.contributionDays.find(d => d.date);
    if (validDay) {
      const date = new Date(validDay.date);
      const currentMonth = date.getMonth();
      if (currentMonth !== lastMonth) {
        monthLabels.push({ text: monthNames[currentMonth], colIndex: wIdx });
        lastMonth = currentMonth;
      }
    }
  });

  return (
    <div 
      ref={containerRef}
      className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328] relative" 
      id="contribution-heatmap-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <h3 className="text-lg font-semibold dark:text-white text-gray-900">
          GitHub Contributions
        </h3>
        <span className="text-sm dark:text-[#8B949E] text-gray-500 font-medium">
          {totalContributions.toLocaleString()} contributions in the last year
        </span>
      </div>

      <div className="relative overflow-x-auto pb-2 flex select-none">
        {/* Day labels column */}
        <div className="flex flex-col justify-between text-[10px] dark:text-[#8B949E] text-gray-500 pr-2 pb-1.5 pt-6 h-[106px] w-[26px]">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>

        {/* Grid wrapper */}
        <div className="flex flex-col flex-grow">
          {/* Month labels row */}
          <div className="h-6 relative text-[10px] dark:text-[#8B949E] text-gray-500 font-medium min-w-[624px]">
            {monthLabels.map((lbl, idx) => {
              // Approx width of columns: 10px box + 2px gap = 12px
              const leftOffset = lbl.colIndex * 12;
              return (
                <span 
                  key={idx} 
                  className="absolute"
                  style={{ left: `${leftOffset}px` }}
                >
                  {lbl.text}
                </span>
              );
            })}
          </div>

          {/* Grid of squares */}
          <div className="flex gap-[2px] min-w-[624px] overflow-hidden">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[2px]">
                {week.contributionDays.map((day, dIdx) => (
                  <div
                    key={dIdx}
                    className="w-[10px] h-[10px] rounded-[2px] transition-colors duration-150 cursor-pointer"
                    style={{ backgroundColor: getContributionColor(day.contributionCount) }}
                    onMouseEnter={(e) => handleMouseEnter(e, day)}
                    onMouseLeave={handleMouseLeave}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Custom floating tooltip */}
        {tooltip.visible && (
          <div 
            className="absolute z-50 bg-gray-900 text-white text-[11px] px-2.5 py-1.5 rounded shadow-xl border border-gray-700 pointer-events-none transform -translate-x-1/2 transition-opacity duration-150 font-medium whitespace-nowrap"
            style={{ 
              left: `${tooltip.x}px`, 
              top: `${tooltip.y}px` 
            }}
          >
            {tooltip.text}
            {/* Tooltip Arrow */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-gray-900" />
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end text-[10px] dark:text-[#8B949E] text-gray-500 mt-4 gap-1.5 font-medium">
        <span>Less</span>
        <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: getContributionColor(0) }} />
        <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: getContributionColor(2) }} />
        <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: getContributionColor(5) }} />
        <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: getContributionColor(8) }} />
        <div className="w-[10px] h-[10px] rounded-[2px]" style={{ backgroundColor: getContributionColor(12) }} />
        <span>More</span>
      </div>
    </div>
  );
}
