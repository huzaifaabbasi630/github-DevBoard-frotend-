import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

interface LanguageChartProps {
  languages: Record<string, number>;
}

const COLORS = ["#58A6FF", "#3FB950", "#F78166", "#D2A8FF", "#FFA657", "#79C0FF"];

export default function LanguageChart({ languages }: LanguageChartProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const sortedLanguages = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  if (sortedLanguages.length === 0) {
    return (
      <div 
        className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328] px-4 shadow-sm" 
        id="language-chart"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Languages Used</h3>
        <div className="text-gray-500 dark:text-[#8B949E] text-center py-10 italic">No language data available</div>
      </div>
    );
  }

  const chartData = sortedLanguages.map(([name, value]) => ({ name, value }));

  return (
    <div 
      className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328] px-4 shadow-sm" 
      id="language-chart"
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Languages Used</h3>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Pie Chart */}
        <div className="w-full sm:w-1/2 h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]} 
                    stroke={isDark ? "#161B22" : "#F6F8FA"} 
                    strokeWidth={2} 
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="w-full sm:w-1/2 flex flex-col gap-2 justify-center">
          {chartData.map((item, index) => (
            <div 
              key={item.name} 
              className="flex items-center justify-between text-sm py-1.5 border-b border-gray-200 dark:border-[#30363D]/50 last:border-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-full inline-block"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-gray-900 dark:text-[#E6EDF3] font-semibold">{item.name}</span>
              </div>
              <span className="text-gray-500 dark:text-[#8B949E] font-bold">
                {item.value} {item.value === 1 ? 'repo' : 'repos'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
