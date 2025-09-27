'use client';

import { useState } from 'react';
import { Download, FileText, Search, Filter, Eye } from 'lucide-react';
import { mockSites } from '@/data/mockData';

interface Report {
  id: string;
  siteId: string;
  siteName: string;
  generatedAt: string;
  riskLevel: string;
  riskPercentage: number;
  type: 'daily' | 'weekly' | 'monthly' | 'incident';
  status: 'completed' | 'generating' | 'failed';
}

export default function ReportsPage() {
  const [reports] = useState<Report[]>([
    {
      id: '1',
      siteId: '1',
      siteName: 'NH-5 Tunnel Exit',
      generatedAt: '2024-01-15T10:30:00Z',
      riskLevel: 'critical',
      riskPercentage: 85,
      type: 'incident',
      status: 'completed'
    },
    {
      id: '2',
      siteId: '2',
      siteName: 'Slope-3 Ridge Line',
      generatedAt: '2024-01-15T09:00:00Z',
      riskLevel: 'moderate',
      riskPercentage: 42,
      type: 'daily',
      status: 'completed'
    },
    {
      id: '3',
      siteId: '3',
      siteName: 'Mountain Pass Road-cut',
      generatedAt: '2024-01-14T18:00:00Z',
      riskLevel: 'high',
      riskPercentage: 68,
      type: 'weekly',
      status: 'completed'
    },
    {
      id: '4',
      siteId: '4',
      siteName: 'Valley Bridge Approach',
      generatedAt: '2024-01-14T17:30:00Z',
      riskLevel: 'safe',
      riskPercentage: 15,
      type: 'daily',
      status: 'completed'
    },
    {
      id: '5',
      siteId: '5',
      siteName: 'Mine Shaft Entrance',
      generatedAt: '2024-01-14T16:45:00Z',
      riskLevel: 'moderate',
      riskPercentage: 38,
      type: 'monthly',
      status: 'generating'
    }
  ]);

  // const [filters, setFilters] = useState({
  //   searchQuery: '',
  //   type: 'all',
  //   status: 'all',
  //   riskLevel: 'all'
  // });

  // const [filteredReports, setFilteredReports] = useState<Report[]>(reports);

  // const generateNewReport = (siteId: string, type: 'daily' | 'weekly' | 'monthly' | 'incident') => {
  //   // Simulate report generation
  //   console.log(`Generating ${type} report for site ${siteId}`);
  //   // In a real app, this would trigger an API call
  // };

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-500';
      case 'generating': return 'text-yellow-500';
      case 'failed': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  // const getTypeColor = (type: string) => {
  //   switch (type) {
  //     case 'incident': return 'text-red-500';
  //     case 'daily': return 'text-blue-500';
  //     case 'weekly': return 'text-purple-500';
  //     case 'monthly': return 'text-green-500';
  //     default: return 'text-gray-500';
  //   }
  // };

  return (
    <div className="bg-[var(--background)] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-gray-400">Generate and download detailed risk assessment reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Generate Report Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)] sticky top-6">
              <h2 className="text-lg font-semibold text-white mb-6">Generate Report</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Select Site</label>
                  <select className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)]">
                    <option value="">Choose a site...</option>
                    {mockSites.map(site => (
                      <option key={site.id} value={site.id}>{site.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Report Type</label>
                  <select className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white text-sm focus:outline-none focus:border-[var(--accent)]">
                    <option value="daily">Daily Report</option>
                    <option value="weekly">Weekly Report</option>
                    <option value="monthly">Monthly Report</option>
                    <option value="incident">Incident Report</option>
                  </select>
                </div>

                <button className="w-full inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-[var(--accent)] to-[var(--border)] text-white font-semibold rounded-lg hover:from-[var(--border)] hover:to-[var(--accent)] transition-all duration-300">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </button>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-6 border-t border-[var(--border)]">
                <h3 className="text-sm font-semibold text-gray-300 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Reports:</span>
                    <span className="text-white font-semibold">{reports.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">This Month:</span>
                    <span className="text-white font-semibold">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Critical Alerts:</span>
                    <span className="text-red-500 font-semibold">3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reports List */}
          <div className="lg:col-span-3">
            <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[var(--border)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Recent Reports</h2>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search reports..."
                        className="pl-10 pr-4 py-2 bg-[var(--background)] border border-[var(--border)] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[var(--accent)] text-sm"
                      />
                    </div>
                    <button className="p-2 text-gray-400 hover:text-white">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Reports Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--background)]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Report
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Site
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Risk Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Generated
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {reports.map((report) => (
                      <tr key={report.id} className="hover:bg-[var(--background)]/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <FileText className="w-5 h-5 text-[var(--accent)] mr-3" />
                            <div>
                              <div className="text-sm font-medium text-white">
                                {report.type.charAt(0).toUpperCase() + report.type.slice(1)} Report
                              </div>
                              <div className="text-xs text-gray-400">
                                ID: {report.id}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-white">{report.siteName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full ${getRiskBgColor(report.riskLevel)} mr-2`}></div>
                            <span className={`text-sm font-semibold ${getRiskColor(report.riskLevel)}`}>
                              {report.riskLevel.toUpperCase()} ({report.riskPercentage}%)
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-300">
                            {new Date(report.generatedAt).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-400">
                            {new Date(report.generatedAt).toLocaleTimeString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                            {report.status === 'generating' && (
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current mr-1"></div>
                            )}
                            {report.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button className="inline-flex items-center px-3 py-1 bg-[var(--accent)] text-white text-xs font-medium rounded-md hover:bg-[var(--border)] transition-colors">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </button>
                            {report.status === 'completed' && (
                              <button className="inline-flex items-center px-3 py-1 border border-[var(--border)] text-gray-300 text-xs font-medium rounded-md hover:bg-[var(--background)] transition-colors">
                                <Download className="w-3 h-3 mr-1" />
                                Download
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 border-t border-[var(--border)]">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-400">
                    Showing 1 to {reports.length} of {reports.length} results
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="px-3 py-1 border border-[var(--border)] text-gray-300 text-sm rounded-md hover:bg-[var(--background)] transition-colors">
                      Previous
                    </button>
                    <button className="px-3 py-1 bg-[var(--accent)] text-white text-sm rounded-md">
                      1
                    </button>
                    <button className="px-3 py-1 border border-[var(--border)] text-gray-300 text-sm rounded-md hover:bg-[var(--background)] transition-colors">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
