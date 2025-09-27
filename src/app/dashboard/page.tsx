'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Filter, Search, MapPin, AlertTriangle, Clock, ChevronDown } from 'lucide-react';
import { mockSites, getRiskColor, getRiskIcon } from '@/data/mockData';
import { Site, RiskLevel, SiteType, TimeRange } from '@/types';

// Dynamically import the map component to avoid SSR issues
const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[var(--card-bg)] rounded-xl flex items-center justify-center">
      <div className="text-gray-400">Loading map...</div>
    </div>
  )
});

export default function Dashboard() {
  const [selectedSite, setSelectedSite] = useState<Site | null>(null);
  const [filteredSites, setFilteredSites] = useState<Site[]>(mockSites);
  const [filters, setFilters] = useState({
    riskLevels: ['safe', 'moderate', 'high', 'critical'] as RiskLevel[],
    siteTypes: ['Tunnel', 'Slope', 'Road-cut', 'Bridge', 'Mine'] as SiteType[],
    timeRange: '24h' as TimeRange,
    searchQuery: ''
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Filter sites based on current filters
  useEffect(() => {
    const filtered = mockSites.filter(site => {
      const matchesRiskLevel = filters.riskLevels.includes(site.riskLevel);
      const matchesSiteType = filters.siteTypes.includes(site.type);
      const matchesSearch = site.name.toLowerCase().includes(filters.searchQuery.toLowerCase());
      return matchesRiskLevel && matchesSiteType && matchesSearch;
    });
    setFilteredSites(filtered);
  }, [filters]);

  const handleRiskLevelToggle = (level: RiskLevel) => {
    setFilters(prev => ({
      ...prev,
      riskLevels: prev.riskLevels.includes(level)
        ? prev.riskLevels.filter(l => l !== level)
        : [...prev.riskLevels, level]
    }));
  };

  const handleSiteTypeToggle = (type: SiteType) => {
    setFilters(prev => ({
      ...prev,
      siteTypes: prev.siteTypes.includes(type)
        ? prev.siteTypes.filter(t => t !== type)
        : [...prev.siteTypes, type]
    }));
  };

  const getRiskLevelCount = (level: RiskLevel) => {
    return mockSites.filter(site => site.riskLevel === level).length;
  };

  return (
    <div className="bg-[var(--background)]">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[var(--card-bg)] border-b border-[var(--border)] p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-white">Risk Dashboard</h1>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 text-gray-400 hover:text-white"
          >
            <ChevronDown className={`w-5 h-5 transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-screen lg:h-[calc(100vh-56px)]">
        {/* Left Sidebar */}
        <div className={`
          ${sidebarCollapsed ? 'h-0 lg:h-full lg:w-16' : 'h-auto lg:h-full lg:w-80'} 
          bg-[var(--card-bg)] border-r border-[var(--border)] 
          transition-all duration-300 flex flex-col overflow-hidden
          ${sidebarCollapsed ? 'lg:block hidden' : 'block'}
        `}>
          {/* Sidebar Header */}
          <div className="p-4 border-b border-[var(--border)] flex-shrink-0">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && (
                <h2 className="text-lg font-semibold text-white">Site Monitoring</h2>
              )}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${sidebarCollapsed ? 'rotate-90' : ''}`} />
              </button>
            </div>
          </div>

          {!sidebarCollapsed && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Search */}
              <div className="p-4 border-b border-[var(--border)] flex-shrink-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search sites..."
                    value={filters.searchQuery}
                    onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                    className="w-full pl-10 pr-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="p-4 border-b border-[var(--border)] flex-shrink-0 overflow-y-auto">
                <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </h3>

                {/* Risk Level Filters */}
                <div className="mb-4">
                  <h4 className="text-xs font-medium text-gray-400 mb-2">Risk Level</h4>
                  <div className="space-y-2">
                    {[
                      { level: 'critical' as RiskLevel, label: 'Critical', color: 'text-red-500', count: getRiskLevelCount('critical') },
                      { level: 'high' as RiskLevel, label: 'High', color: 'text-orange-500', count: getRiskLevelCount('high') },
                      { level: 'moderate' as RiskLevel, label: 'Moderate', color: 'text-yellow-500', count: getRiskLevelCount('moderate') },
                      { level: 'safe' as RiskLevel, label: 'Safe', color: 'text-green-500', count: getRiskLevelCount('safe') }
                    ].map(({ level, label, color, count }) => (
                      <label key={level} className="flex items-center justify-between cursor-pointer group">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.riskLevels.includes(level)}
                            onChange={() => handleRiskLevelToggle(level)}
                            className="w-4 h-4 text-[var(--accent)] bg-[var(--background)] border-[var(--border)] rounded focus:ring-[var(--accent)] focus:ring-2 transition-all"
                          />
                          <span className={`ml-2 text-sm ${color} group-hover:opacity-80 transition-opacity`}>{label}</span>
                        </div>
                        <span className="text-xs text-gray-400 bg-[var(--background)] px-2 py-1 rounded-full">{count}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Site Type Filters */}
                <div className="mb-4">
                  <h4 className="text-xs font-medium text-gray-400 mb-2">Site Type</h4>
                  <div className="space-y-2">
                    {['Tunnel', 'Slope', 'Road-cut', 'Bridge', 'Mine'].map((type) => (
                      <label key={type} className="flex items-center cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={filters.siteTypes.includes(type as SiteType)}
                          onChange={() => handleSiteTypeToggle(type as SiteType)}
                          className="w-4 h-4 text-[var(--accent)] bg-[var(--background)] border-[var(--border)] rounded focus:ring-[var(--accent)] focus:ring-2 transition-all"
                        />
                        <span className="ml-2 text-sm text-gray-300 group-hover:text-white transition-colors">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Time Range */}
                <div>
                  <h4 className="text-xs font-medium text-gray-400 mb-2">Time Range</h4>
                  <select
                    value={filters.timeRange}
                    onChange={(e) => setFilters(prev => ({ ...prev, timeRange: e.target.value as TimeRange }))}
                    className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                  >
                    <option value="24h">Last 24 hours</option>
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                  </select>
                </div>
              </div>

              {/* Site List */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    Sites ({filteredSites.length})
                  </h3>
                  <div className="space-y-2">
                    {filteredSites.length === 0 ? (
                      <div className="text-center py-8">
                        <AlertTriangle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-400">No sites match your filters</p>
                      </div>
                    ) : (
                      filteredSites.map((site) => (
                        <div
                          key={site.id}
                          onClick={() => setSelectedSite(site)}
                          className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 group ${
                            selectedSite?.id === site.id
                              ? 'border-[var(--accent)] bg-[var(--accent)]/10 shadow-lg'
                              : 'border-[var(--border)] hover:border-[var(--accent)]/50 hover:bg-[var(--background)] hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center min-w-0 flex-1">
                              <span className="text-lg mr-2 flex-shrink-0">{getRiskIcon(site.riskLevel)}</span>
                              <Link 
                                href={`/site/${site.id}`}
                                className="text-sm font-medium text-white truncate hover:text-[var(--accent)] transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {site.name}
                              </Link>
                            </div>
                            <span className={`text-xs font-semibold ${getRiskColor(site.riskLevel)} flex-shrink-0 ml-2`}>
                              {site.riskPercentage}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <span className="truncate">{site.type}</span>
                            <div className="flex items-center flex-shrink-0 ml-2">
                              <Clock className="w-3 h-3 mr-1" />
                              {new Date(site.lastUpdated).toLocaleTimeString()}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Map Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Map Header - Hidden on mobile */}
          <div className="hidden lg:block bg-[var(--card-bg)] border-b border-[var(--border)] p-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-white">Risk Monitoring Dashboard</h1>
                <p className="text-sm text-gray-400">Real-time site monitoring and risk assessment</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-400">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-400">Live</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="flex-1 relative min-h-[400px]">
            <MapComponent
              sites={filteredSites}
              selectedSite={selectedSite}
              onSiteSelect={setSelectedSite}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
