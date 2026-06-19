import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

interface ProductivityChartProps {
  commitsByDay: Record<string, number>;
  peakDay: string;
  peakHour: string;
}

export default function ProductivityChart({ commitsByDay, peakDay, peakHour }: ProductivityChartProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const daysOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
  const chartData = daysOrder.map((day) => ({
    name: day.slice(0, 3), // "Mon", "Tue"...
    fullName: day,
    commits: commitsByDay[day] || 0,
  }));

  const peakColor = isDark ? '#58A6FF' : '#0969DA';
  const normalColor = isDark ? '#30363D' : '#D0D7DE';
  const gridColor = isDark ? '#21262d' : '#e6e8eb';

  return (
    <div 
      className="bg-[#161B22] dark:bg-[#161B22] bg-[#F6F8FA] border border-[#30363D] dark:border-[#30363D] border-[#D0D7DE] rounded-[8px] p-6 max-w-4xl mx-auto mt-6 text-[#E6EDF3] dark:text-[#E6EDF3] text-[#1F2328]" 
      id="productivity-chart-card"
    >
      <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">
        Productivity Analyzer
      </h3>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <h4 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Most active on {peakDay}s
          </h4>
          <p className="text-sm text-gray-500 dark:text-[#8B949E] mt-1">
            Commit activity peaks between {peakHour} local time.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded" style={{ backgroundColor: peakColor }} />
            <span className="text-gray-700 dark:text-[#E6EDF3]">Peak Day</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded" style={{ backgroundColor: normalColor }} />
            <span className="text-gray-700 dark:text-[#E6EDF3]">Other Days</span>
          </div>
        </div>
      </div>

      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              stroke={isDark ? '#8b949e' : '#656D76'} 
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke={isDark ? '#8b949e' : '#656D76'} 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <Tooltip 
              cursor={{ fill: gridColor, opacity: 0.5 }}
              contentStyle={{
                backgroundColor: isDark ? '#161B22' : '#FFFFFF',
                borderColor: isDark ? '#30363D' : '#D0D7DE',
                color: isDark ? '#E6EDF3' : '#1F2328',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              labelFormatter={(label) => {
                const day = chartData.find(d => d.name === label);
                return day ? day.fullName : label;
              }}
              formatter={(value: any) => [`${value} commit${value === 1 ? '' : 's'}`, 'Activity']}
            />
            <Bar dataKey="commits" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.fullName === peakDay ? peakColor : normalColor} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
