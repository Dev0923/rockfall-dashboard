'use client';

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Line } from 'recharts';

interface TimelineChartProps {
  data: Array<{
    date: string;
    riskPercentage: number;
    rainfall: number;
    temperature: number;
  }>;
}

export default function TimelineChart({ data }: TimelineChartProps) {
  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold mb-2">{label ? new Date(label).toLocaleDateString() : ''}</p>
          <div className="space-y-1">
            <p className="text-[var(--accent)]">
              Risk: {payload[0]?.value}%
            </p>
            <p className="text-blue-400">
              Rainfall: {payload[1]?.value}mm
            </p>
            <p className="text-orange-400">
              Temperature: {payload[2]?.value}°C
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e94560" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#e94560" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="rainfallGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="date" 
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          />
          <YAxis 
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            yAxisId="left"
          />
          <YAxis 
            orientation="right"
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            yAxisId="right"
          />
          <Tooltip content={<CustomTooltip />} />
          
          {/* Risk Percentage Area */}
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="riskPercentage"
            stroke="#e94560"
            strokeWidth={3}
            fill="url(#riskGradient)"
            name="Risk %"
          />
          
          {/* Rainfall Line */}
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="rainfall"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            name="Rainfall (mm)"
          />
          
          {/* Temperature Line */}
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="temperature"
            stroke="#f97316"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
            name="Temperature (°C)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
