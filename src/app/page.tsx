'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Shield, TrendingUp } from 'lucide-react';

export default function Home() {
  const [animatedSites] = useState([
    { id: 1, x: 20, y: 30, risk: 'critical', delay: 0 },
    { id: 2, x: 60, y: 50, risk: 'moderate', delay: 1000 },
    { id: 3, x: 40, y: 70, risk: 'high', delay: 2000 },
    { id: 4, x: 80, y: 40, risk: 'safe', delay: 3000 },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-500';
      case 'safe': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'moderate': return 'bg-yellow-500';
      case 'safe': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--background)] via-[var(--card-bg)] to-[var(--background)]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 animate-fadeIn">
              Rockfall Risk Monitoring Platform
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-3xl mx-auto animate-fadeIn">
              Real-time AI-powered site risk prediction with actionable insights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeIn">
              <Link
                href="/dashboard"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[var(--accent)] to-[var(--border)] text-white font-semibold rounded-xl hover:from-[var(--border)] hover:to-[var(--accent)] transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Go to Dashboard
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/simulator"
                className="inline-flex items-center px-8 py-4 border-2 border-[var(--border)] text-white font-semibold rounded-xl hover:bg-[var(--border)] transition-all duration-300"
              >
                Try Simulator
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Map Preview */}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] shadow-2xl hover-lift">
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">
              Live Risk Monitoring
            </h3>
            <div className="relative h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden group cursor-pointer">
              {/* Map-like background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-yellow-900/20 to-red-900/20 group-hover:from-green-900/30 group-hover:via-yellow-900/30 group-hover:to-red-900/30 transition-all duration-500"></div>
              
              {/* Animated site markers */}
              {animatedSites.map((site) => (
                <div
                  key={site.id}
                  className={`absolute w-4 h-4 rounded-full ${getRiskBgColor(site.risk)} animate-pulse-red hover-scale cursor-pointer group/marker`}
                  style={{
                    left: `${site.x}%`,
                    top: `${site.y}%`,
                    animationDelay: `${site.delay}ms`,
                  }}
                >
                  <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs font-semibold ${getRiskColor(site.risk)} whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity duration-300`}>
                    Site {site.id}
                  </div>
                  {/* Hover effect */}
                  <div className={`absolute inset-0 rounded-full ${getRiskBgColor(site.risk)} opacity-0 group-hover/marker:opacity-50 group-hover/marker:scale-150 transition-all duration-300`}></div>
                </div>
              ))}

              {/* Grid lines for map effect */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="absolute w-full h-px bg-gray-600" style={{ top: `${i * 10}%` }} />
                ))}
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="absolute h-full w-px bg-gray-600" style={{ left: `${i * 10}%` }} />
                ))}
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 hover-lift">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1 group/legend">
                    <div className="w-3 h-3 bg-green-500 rounded-full group-hover/legend:scale-110 transition-transform"></div>
                    <span className="text-white group-hover/legend:text-green-300 transition-colors">Safe</span>
                  </div>
                  <div className="flex items-center space-x-1 group/legend">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full group-hover/legend:scale-110 transition-transform"></div>
                    <span className="text-white group-hover/legend:text-yellow-300 transition-colors">Moderate</span>
                  </div>
                  <div className="flex items-center space-x-1 group/legend">
                    <div className="w-3 h-3 bg-orange-500 rounded-full group-hover/legend:scale-110 transition-transform"></div>
                    <span className="text-white group-hover/legend:text-orange-300 transition-colors">High</span>
                  </div>
                  <div className="flex items-center space-x-1 group/legend">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse group-hover/legend:scale-110 transition-transform"></div>
                    <span className="text-white group-hover/legend:text-red-300 transition-colors">Critical</span>
                  </div>
                </div>
              </div>

              {/* Click to explore overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-[var(--accent)]/90 text-white px-6 py-3 rounded-full font-semibold animate-bounce">
                  Click to Explore Dashboard →
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 hover-lift group">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4 group-hover:animate-bounce">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">Real-time Monitoring</h3>
            <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
              Continuous monitoring of multiple sites with live sensor data and AI-powered risk assessment.
            </p>
            <div className="mt-4 flex items-center text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Learn more →</span>
            </div>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 hover-lift group">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4 group-hover:animate-bounce">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">Predictive Analytics</h3>
            <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
              Advanced AI algorithms predict potential rockfall risks before they become critical threats.
            </p>
            <div className="mt-4 flex items-center text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Learn more →</span>
            </div>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 hover-lift group">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4 group-hover:animate-bounce">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">Actionable Insights</h3>
            <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
              Get specific recommendations and automated alerts to take immediate preventive actions.
            </p>
            <div className="mt-4 flex items-center text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Learn more →</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[var(--card-bg)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-[var(--accent)] mb-2">24/7</div>
              <div className="text-gray-300">Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[var(--accent)] mb-2">5+</div>
              <div className="text-gray-300">Active Sites</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[var(--accent)] mb-2">99.9%</div>
              <div className="text-gray-300">Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[var(--accent)] mb-2">&lt;1s</div>
              <div className="text-gray-300">Response Time</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[var(--background)] border-t border-[var(--border)] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 RockfallAI. All rights reserved. | Last updated: {currentTime.toLocaleTimeString()}
          </p>
        </div>
      </footer>
    </div>
  );
}