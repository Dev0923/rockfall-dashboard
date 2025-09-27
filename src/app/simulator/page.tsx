'use client';

import { useState } from 'react';
import { Play, RotateCcw, Download, AlertTriangle } from 'lucide-react';
import RiskGauge from '@/components/RiskGauge';
import { SimulationParams, RiskLevel } from '@/types';

export default function Simulator() {
  const [simulationParams, setSimulationParams] = useState<SimulationParams>({
    rainfall: 25,
    slopeAngle: 45,
    soilMoisture: 50,
    vibration: 2.5
  });

  const [simulatedRisk, setSimulatedRisk] = useState({
    percentage: 0,
    level: 'safe' as RiskLevel,
    recommendations: [] as string[]
  });

  const [isSimulating, setIsSimulating] = useState(false);

  // AI-powered risk calculation (simplified)
  const calculateRisk = (params: SimulationParams) => {
    const { rainfall, slopeAngle, soilMoisture, vibration } = params;
    
    // Weighted risk calculation
    let riskScore = 0;
    
    // Rainfall contribution (0-40 points)
    riskScore += Math.min(rainfall * 0.4, 40);
    
    // Slope angle contribution (0-30 points)
    riskScore += Math.min((slopeAngle - 20) * 0.6, 30);
    
    // Soil moisture contribution (0-20 points)
    riskScore += Math.min(soilMoisture * 0.2, 20);
    
    // Vibration contribution (0-10 points)
    riskScore += Math.min(vibration * 2, 10);
    
    // Normalize to 0-100
    const percentage = Math.min(Math.max(riskScore, 0), 100);
    
    // Determine risk level
    let level: RiskLevel = 'safe';
    if (percentage >= 80) level = 'critical';
    else if (percentage >= 60) level = 'high';
    else if (percentage >= 30) level = 'moderate';
    
    // Generate recommendations
    const recommendations: string[] = [];
    if (percentage >= 80) {
      recommendations.push('Immediate evacuation recommended');
      recommendations.push('Restrict all access to the area');
      recommendations.push('Deploy emergency response team');
    } else if (percentage >= 60) {
      recommendations.push('Increase monitoring frequency');
      recommendations.push('Prepare evacuation procedures');
      recommendations.push('Alert nearby communities');
    } else if (percentage >= 30) {
      recommendations.push('Continue monitoring');
      recommendations.push('Reduce vehicle speed limit');
      recommendations.push('Check drainage systems');
    } else {
      recommendations.push('Continue routine monitoring');
      recommendations.push('Maintain current safety protocols');
    }
    
    return { percentage: Math.round(percentage), level, recommendations };
  };

  const runSimulation = () => {
    setIsSimulating(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const result = calculateRisk(simulationParams);
      setSimulatedRisk(result);
      setIsSimulating(false);
    }, 1000);
  };

  const resetSimulation = () => {
    setSimulationParams({
      rainfall: 25,
      slopeAngle: 45,
      soilMoisture: 50,
      vibration: 2.5
    });
    setSimulatedRisk({
      percentage: 0,
      level: 'safe',
      recommendations: []
    });
  };

  const handleParamChange = (param: keyof SimulationParams, value: number) => {
    setSimulationParams(prev => ({
      ...prev,
      [param]: value
    }));
  };

  // const getRiskColor = (level: string) => {
  //   switch (level) {
  //     case 'critical': return 'text-red-500';
  //     case 'high': return 'text-orange-500';
  //     case 'moderate': return 'text-yellow-500';
  //     case 'safe': return 'text-green-500';
  //     default: return 'text-gray-500';
  //   }
  // };

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'moderate': return 'bg-yellow-500';
      case 'safe': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-[var(--background)] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">What-If Risk Simulator</h1>
          <p className="text-gray-400">Adjust parameters to see how different conditions affect rockfall risk</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Controls */}
          <div className="space-y-6">
            {/* Parameter Controls */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Simulation Parameters</h2>
              
              <div className="space-y-6">
                {/* Rainfall */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-gray-300 font-medium">Rainfall (mm)</label>
                    <span className="text-[var(--accent)] font-semibold">{simulationParams.rainfall} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={simulationParams.rainfall}
                    onChange={(e) => handleParamChange('rainfall', Number(e.target.value))}
                    className="w-full h-2 bg-[var(--background)] rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0 mm</span>
                    <span>100 mm</span>
                  </div>
                </div>

                {/* Slope Angle */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-gray-300 font-medium">Slope Angle (degrees)</label>
                    <span className="text-[var(--accent)] font-semibold">{simulationParams.slopeAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={simulationParams.slopeAngle}
                    onChange={(e) => handleParamChange('slopeAngle', Number(e.target.value))}
                    className="w-full h-2 bg-[var(--background)] rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0°</span>
                    <span>90°</span>
                  </div>
                </div>

                {/* Soil Moisture */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-gray-300 font-medium">Soil Moisture (%)</label>
                    <span className="text-[var(--accent)] font-semibold">{simulationParams.soilMoisture}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={simulationParams.soilMoisture}
                    onChange={(e) => handleParamChange('soilMoisture', Number(e.target.value))}
                    className="w-full h-2 bg-[var(--background)] rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Vibration */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-gray-300 font-medium">Vibration (Hz)</label>
                    <span className="text-[var(--accent)] font-semibold">{simulationParams.vibration} Hz</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.1"
                    value={simulationParams.vibration}
                    onChange={(e) => handleParamChange('vibration', Number(e.target.value))}
                    className="w-full h-2 bg-[var(--background)] rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0 Hz</span>
                    <span>10 Hz</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 mt-8">
                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-[var(--accent)] to-[var(--border)] text-white font-semibold rounded-lg hover:from-[var(--border)] hover:to-[var(--accent)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSimulating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Run Simulation
                    </>
                  )}
                </button>
                <button
                  onClick={resetSimulation}
                  className="px-6 py-3 border border-[var(--border)] text-gray-300 font-semibold rounded-lg hover:bg-[var(--border)] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current Parameters Summary */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h3 className="text-lg font-semibold text-white mb-4">Current Parameters</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Rainfall:</span>
                  <span className="text-white">{simulationParams.rainfall} mm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Slope:</span>
                  <span className="text-white">{simulationParams.slopeAngle}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Soil Moisture:</span>
                  <span className="text-white">{simulationParams.soilMoisture}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Vibration:</span>
                  <span className="text-white">{simulationParams.vibration} Hz</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {/* Risk Gauge */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Simulated Risk Assessment</h2>
              <div className="flex justify-center">
                <RiskGauge
                  value={simulatedRisk.percentage}
                  riskLevel={simulatedRisk.level}
                  size={200}
                />
              </div>
              <div className="text-center mt-4">
                <div className={`inline-flex items-center px-4 py-2 rounded-full ${getRiskBgColor(simulatedRisk.level)} text-white font-semibold`}>
                  {simulatedRisk.level.toUpperCase()} RISK
                </div>
              </div>
            </div>

            {/* Recommendations */}
            {simulatedRisk.recommendations.length > 0 && (
              <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-[var(--accent)]" />
                  AI Recommendations
                </h3>
                <div className="space-y-3">
                  {simulatedRisk.recommendations.map((recommendation, index) => (
                    <div key={index} className="p-3 bg-[var(--background)] rounded-lg border-l-4 border-[var(--accent)]">
                      <p className="text-gray-300 text-sm">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Export Results */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h3 className="text-lg font-semibold text-white mb-4">Export Results</h3>
              <p className="text-gray-400 text-sm mb-4">
                Download simulation results and recommendations for further analysis.
              </p>
              <button className="inline-flex items-center px-4 py-2 bg-[var(--accent)] text-white font-semibold rounded-lg hover:bg-[var(--border)] transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
