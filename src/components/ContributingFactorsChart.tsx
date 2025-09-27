'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ContributingFactorsChartProps {
  data: {
    rainfall: number;
    slope: number;
    vibration: number;
    soilMoisture: number;
    temperature: number;
  };
}

export default function ContributingFactorsChart({ data }: ContributingFactorsChartProps) {
  const chartData = [
    { name: 'Rainfall', value: data.rainfall, color: '#3b82f6' },
    { name: 'Slope', value: data.slope, color: '#ef4444' },
    { name: 'Vibration', value: data.vibration, color: '#f59e0b' },
    { name: 'Soil Moisture', value: data.soilMoisture, color: '#10b981' },
    { name: 'Temperature', value: data.temperature, color: '#f97316' },
  ];

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{label}</p>
          <p className="text-[var(--accent)]">
            {`Contribution: ${payload[0].value}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="name" 
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="value" 
            radius={[4, 4, 0, 0]}
            fill="#e94560"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
