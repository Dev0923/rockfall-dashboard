'use client';

import { useEffect, useRef } from 'react';

interface RiskGaugeProps {
  value: number;
  riskLevel: string;
  size?: number;
}

export default function RiskGauge({ value, riskLevel, size = 200 }: RiskGaugeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = (size - 40) / 2;
    const lineWidth = 20;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw background arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI);
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = '#374151';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw progress arc
    const progressAngle = Math.PI + (value / 100) * Math.PI;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, progressAngle);
    ctx.lineWidth = lineWidth;
    
    // Color based on risk level
    let color = '#6b7280';
    switch (riskLevel) {
      case 'safe':
        color = '#22c55e';
        break;
      case 'moderate':
        color = '#f59e0b';
        break;
      case 'high':
        color = '#f97316';
        break;
      case 'critical':
        color = '#ef4444';
        break;
    }
    
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw center text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${value}%`, centerX, centerY - 10);

    // Draw risk level text
    ctx.fillStyle = '#9ca3af';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText(riskLevel.toUpperCase(), centerX, centerY + 15);

  }, [value, riskLevel, size]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="drop-shadow-lg"
      />
      {/* Pulsing effect for critical risk */}
      {riskLevel === 'critical' && (
        <div className="absolute inset-0 rounded-full animate-ping bg-red-500/20"></div>
      )}
    </div>
  );
}
