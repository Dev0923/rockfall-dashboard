'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, AlertTriangle, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { mockAlerts } from '@/data/mockData';
import { Alert, RiskLevel } from '@/types';

export default function AlertsPage() {
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [filteredAlerts, setFilteredAlerts] = useState<Alert[]>(mockAlerts);
  const [filters, setFilters] = useState({
    searchQuery: '',
    riskLevels: ['safe', 'moderate', 'high', 'critical'] as RiskLevel[],
    statuses: ['monitoring', 'alert-sent', 'evacuated'],
    timeRange: 'all'
  });
  const [sortBy, setSortBy] = useState<'time' | 'risk' | 'site'>('time');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const filtered = alerts.filter(alert => {
      const matchesSearch = alert.siteName.toLowerCase().includes(filters.searchQuery.toLowerCase());
      const matchesRiskLevel = filters.riskLevels.includes(alert.riskLevel);
      const matchesStatus = filters.statuses.includes(alert.status);
      
      let matchesTime = true;
      if (filters.timeRange !== 'all') {
        const alertTime = new Date(alert.timestamp);
        const now = new Date();
        const diffHours = (now.getTime() - alertTime.getTime()) / (1000 * 60 * 60);
        
        switch (filters.timeRange) {
          case '1h':
            matchesTime = diffHours <= 1;
            break;
          case '24h':
            matchesTime = diffHours <= 24;
            break;
          case '7d':
            matchesTime = diffHours <= 168;
            break;
        }
      }
      
      return matchesSearch && matchesRiskLevel && matchesStatus && matchesTime;
    });

    // Sort alerts
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'time':
          comparison = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
          break;
        case 'risk':
          comparison = a.riskPercentage - b.riskPercentage;
          break;
        case 'site':
          comparison = a.siteName.localeCompare(b.siteName);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredAlerts(filtered);
  }, [alerts, filters, sortBy, sortOrder]);

  const handleRiskLevelToggle = (level: RiskLevel) => {
    setFilters(prev => ({
      ...prev,
      riskLevels: prev.riskLevels.includes(level)
        ? prev.riskLevels.filter(l => l !== level)
        : [...prev.riskLevels, level]
    }));
  };

  const handleStatusToggle = (status: string) => {
    setFilters(prev => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter(s => s !== status)
        : [...prev.statuses, status]
    }));
  };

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'alert-sent':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'monitoring':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'evacuated':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <XCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'alert-sent':
        return 'text-red-500';
      case 'monitoring':
        return 'text-yellow-500';
      case 'evacuated':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    
    if (diffHours > 24) {
      return `${Math.floor(diffHours / 24)} days ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hours ago`;
    } else {
      return `${diffMinutes} minutes ago`;
    }
  };

  return (
    <div className="bg-[var(--background)] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Alert Management</h1>
          <p className="text-gray-400">Monitor and manage rockfall risk alerts across all sites</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] sticky top-6">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </h2>

              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search alerts..."
                    value={filters.searchQuery}
                    onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                    className="w-full pl-10 pr-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              {/* Risk Level Filters */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Risk Level</h3>
                <div className="space-y-2">
                  {[
                    { level: 'critical' as RiskLevel, label: 'Critical', color: 'text-red-500' },
                    { level: 'high' as RiskLevel, label: 'High', color: 'text-orange-500' },
                    { level: 'moderate' as RiskLevel, label: 'Moderate', color: 'text-yellow-500' },
                    { level: 'safe' as RiskLevel, label: 'Safe', color: 'text-green-500' }
                  ].map(({ level, label, color }) => (
                    <label key={level} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.riskLevels.includes(level)}
                        onChange={() => handleRiskLevelToggle(level)}
                        className="w-4 h-4 text-[var(--accent)] bg-[var(--background)] border-[var(--border)] rounded focus:ring-[var(--accent)]"
                      />
                      <span className={`ml-2 text-sm ${color}`}>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Status Filters */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Status</h3>
                <div className="space-y-2">
                  {[
                    { status: 'alert-sent', label: 'Alert Sent' },
                    { status: 'monitoring', label: 'Monitoring' },
                    { status: 'evacuated', label: 'Evacuated' }
                  ].map(({ status, label }) => (
                    <label key={status} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.statuses.includes(status)}
                        onChange={() => handleStatusToggle(status)}
                        className="w-4 h-4 text-[var(--accent)] bg-[var(--background)] border-[var(--border)] rounded focus:ring-[var(--accent)]"
                      />
                      <span className="ml-2 text-sm text-gray-300">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Time Range */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Time Range</h3>
                <select
                  value={filters.timeRange}
                  onChange={(e) => setFilters(prev => ({ ...prev, timeRange: e.target.value }))}
                  className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="all">All Time</option>
                  <option value="1h">Last Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                </select>
              </div>

              {/* Sort Options */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Sort By</h3>
                <div className="space-y-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'time' | 'risk' | 'site')}
                    className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)] mb-2"
                  >
                    <option value="time">Time</option>
                    <option value="risk">Risk Level</option>
                    <option value="site">Site Name</option>
                  </select>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                    className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="desc">Descending</option>
                    <option value="asc">Ascending</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Alerts Table */}
          <div className="lg:col-span-3">
            <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] overflow-hidden">
              {/* Table Header */}
              <div className="px-6 py-4 border-b border-[var(--border)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">
                    Alerts ({filteredAlerts.length})
                  </h2>
                  <div className="text-sm text-gray-400">
                    Last updated: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--background)]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Site
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Risk Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Action Taken
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {filteredAlerts.map((alert) => (
                      <tr key={alert.id} className="hover:bg-[var(--background)]/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-white">{alert.siteName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full ${getRiskBgColor(alert.riskLevel)} mr-2`}></div>
                            <span className={`text-sm font-semibold ${getRiskColor(alert.riskLevel)}`}>
                              {alert.riskLevel.toUpperCase()} ({alert.riskPercentage}%)
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-300">
                            {new Date(alert.timestamp).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-400">
                            {getTimeAgo(alert.timestamp)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getStatusIcon(alert.status)}
                            <span className={`ml-2 text-sm font-medium ${getStatusColor(alert.status)}`}>
                              {alert.status.replace('-', ' ').toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-300 max-w-xs truncate">
                            {alert.actionTaken}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button className="inline-flex items-center px-3 py-1 bg-[var(--accent)] text-white text-xs font-medium rounded-md hover:bg-[var(--border)] transition-colors">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State */}
              {filteredAlerts.length === 0 && (
                <div className="text-center py-12">
                  <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-300 mb-2">No alerts found</h3>
                  <p className="text-gray-400">Try adjusting your filters to see more results.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
