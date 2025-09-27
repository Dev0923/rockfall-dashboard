'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Download, AlertTriangle, Thermometer, Vibrate, Droplets, CloudRain } from 'lucide-react';
import { mockSites, mockTimelineData } from '@/data/mockData';
import { Site } from '@/types';
import RiskGauge from '@/components/RiskGauge';
import ContributingFactorsChart from '@/components/ContributingFactorsChart';
import TimelineChart from '@/components/TimelineChart';

export default function SiteDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundSite = mockSites.find(s => s.id === params.id);
    if (foundSite) {
      setSite(foundSite);
    }
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-400">Loading site details...</div>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">Site Not Found</h2>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--border)] transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-500';
      case 'safe': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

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
    <div className="bg-[var(--background)]">
      {/* Header */}
      <div className="bg-[var(--card-bg)] border-b border-[var(--border)] p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">{site.name}</h1>
                <p className="text-gray-400">{site.type} • Last updated: {new Date(site.lastUpdated).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full ${getRiskBgColor(site.riskLevel)} text-white font-semibold`}>
                {site.riskLevel.toUpperCase()} - {site.riskPercentage}%
              </div>
              <button className="inline-flex items-center px-4 py-2 bg-[var(--accent)] text-white font-semibold rounded-lg hover:bg-[var(--border)] transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Risk Gauge and Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Risk Gauge */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Risk Assessment</h2>
              <div className="flex justify-center">
                <RiskGauge
                  value={site.riskPercentage}
                  riskLevel={site.riskLevel}
                  size={200}
                />
              </div>
            </div>

            {/* Contributing Factors Chart */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Contributing Factors</h2>
              <ContributingFactorsChart data={site.contributingFactors} />
            </div>

            {/* Timeline Chart */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Risk Trend (7 Days)</h2>
              <TimelineChart data={mockTimelineData} />
            </div>
          </div>

          {/* Right Column - Sensor Data and Recommendations */}
          <div className="space-y-6">
            {/* Sensor Panel */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Live Sensor Data</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center">
                    <Thermometer className="w-5 h-5 text-orange-500 mr-3" />
                    <span className="text-gray-300">Temperature</span>
                  </div>
                  <span className="text-white font-semibold">{site.sensorData.temperature}°C</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center">
                    <Vibrate className="w-5 h-5 text-blue-500 mr-3" />
                    <span className="text-gray-300">Vibration</span>
                  </div>
                  <span className="text-white font-semibold">{site.sensorData.vibration} Hz</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center">
                    <CloudRain className="w-5 h-5 text-blue-400 mr-3" />
                    <span className="text-gray-300">Rainfall</span>
                  </div>
                  <span className="text-white font-semibold">{site.sensorData.rainfall} mm</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[var(--background)] rounded-lg">
                  <div className="flex items-center">
                    <Droplets className="w-5 h-5 text-cyan-500 mr-3" />
                    <span className="text-gray-300">Soil Moisture</span>
                  </div>
                  <span className="text-white font-semibold">{site.sensorData.soilMoisture}%</span>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-[var(--accent)]" />
                AI Recommendations
              </h2>
              <div className="space-y-3">
                {site.recommendations.map((recommendation, index) => (
                  <div key={index} className="p-3 bg-[var(--background)] rounded-lg border-l-4 border-[var(--accent)]">
                    <p className="text-gray-300 text-sm">{recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Site Information */}
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-semibold text-white mb-6">Site Information</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Site ID:</span>
                  <span className="text-white">{site.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{site.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Coordinates:</span>
                  <span className="text-white">{site.coordinates[0]}, {site.coordinates[1]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={`capitalize ${getRiskColor(site.riskLevel)}`}>{site.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Updated:</span>
                  <span className="text-white">{new Date(site.lastUpdated).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
