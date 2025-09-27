import { Site, Alert, RiskTimeline } from '@/types';

export const mockSites: Site[] = [
  {
    id: '1',
    name: 'NH-5 Tunnel Exit',
    type: 'Tunnel',
    coordinates: [28.6139, 77.2090],
    riskLevel: 'critical',
    riskPercentage: 85,
    lastUpdated: '2024-01-15T09:45:00Z',
    status: 'alert-sent',
    contributingFactors: {
      rainfall: 85,
      slope: 92,
      vibration: 78,
      soilMoisture: 88,
      temperature: 65
    },
    recommendations: [
      'Immediate evacuation recommended',
      'Restrict all vehicle access',
      'Deploy emergency response team',
      'Monitor continuously for changes'
    ],
    sensorData: {
      temperature: 28.5,
      vibration: 4.2,
      rainfall: 45.2,
      soilMoisture: 88
    }
  },
  {
    id: '2',
    name: 'Slope-3 Ridge Line',
    type: 'Slope',
    coordinates: [28.6149, 77.2100],
    riskLevel: 'moderate',
    riskPercentage: 42,
    lastUpdated: '2024-01-15T08:30:00Z',
    status: 'monitoring',
    contributingFactors: {
      rainfall: 45,
      slope: 38,
      vibration: 25,
      soilMoisture: 52,
      temperature: 40
    },
    recommendations: [
      'Continue monitoring',
      'Reduce vehicle speed limit',
      'Check drainage systems',
      'Prepare for potential escalation'
    ],
    sensorData: {
      temperature: 26.8,
      vibration: 1.8,
      rainfall: 12.5,
      soilMoisture: 52
    }
  },
  {
    id: '3',
    name: 'Mountain Pass Road-cut',
    type: 'Road-cut',
    coordinates: [28.6129, 77.2080],
    riskLevel: 'high',
    riskPercentage: 68,
    lastUpdated: '2024-01-15T10:15:00Z',
    status: 'monitoring',
    contributingFactors: {
      rainfall: 72,
      slope: 85,
      vibration: 45,
      soilMoisture: 78,
      temperature: 55
    },
    recommendations: [
      'Increase monitoring frequency',
      'Prepare evacuation procedures',
      'Alert nearby communities',
      'Consider temporary closure'
    ],
    sensorData: {
      temperature: 27.2,
      vibration: 2.9,
      rainfall: 28.7,
      soilMoisture: 78
    }
  },
  {
    id: '4',
    name: 'Valley Bridge Approach',
    type: 'Bridge',
    coordinates: [28.6159, 77.2110],
    riskLevel: 'safe',
    riskPercentage: 15,
    lastUpdated: '2024-01-15T11:00:00Z',
    status: 'monitoring',
    contributingFactors: {
      rainfall: 20,
      slope: 15,
      vibration: 8,
      soilMoisture: 25,
      temperature: 12
    },
    recommendations: [
      'Continue routine monitoring',
      'Maintain current safety protocols',
      'Regular maintenance scheduled'
    ],
    sensorData: {
      temperature: 25.1,
      vibration: 0.8,
      rainfall: 3.2,
      soilMoisture: 25
    }
  },
  {
    id: '5',
    name: 'Mine Shaft Entrance',
    type: 'Mine',
    coordinates: [28.6119, 77.2070],
    riskLevel: 'moderate',
    riskPercentage: 38,
    lastUpdated: '2024-01-15T09:20:00Z',
    status: 'monitoring',
    contributingFactors: {
      rainfall: 35,
      slope: 42,
      vibration: 28,
      soilMoisture: 45,
      temperature: 32
    },
    recommendations: [
      'Monitor worker safety',
      'Check structural integrity',
      'Review evacuation routes',
      'Update safety protocols'
    ],
    sensorData: {
      temperature: 26.5,
      vibration: 1.5,
      rainfall: 8.9,
      soilMoisture: 45
    }
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    siteId: '1',
    siteName: 'NH-5 Tunnel Exit',
    riskLevel: 'critical',
    riskPercentage: 85,
    timestamp: '2024-01-15T09:45:00Z',
    status: 'alert-sent',
    actionTaken: 'Emergency alert sent to all personnel'
  },
  {
    id: '2',
    siteId: '2',
    siteName: 'Slope-3 Ridge Line',
    riskLevel: 'moderate',
    riskPercentage: 42,
    timestamp: '2024-01-15T08:30:00Z',
    status: 'monitoring',
    actionTaken: 'Increased monitoring frequency'
  },
  {
    id: '3',
    siteId: '3',
    siteName: 'Mountain Pass Road-cut',
    riskLevel: 'high',
    riskPercentage: 68,
    timestamp: '2024-01-15T10:15:00Z',
    status: 'monitoring',
    actionTaken: 'Prepared evacuation procedures'
  },
  {
    id: '4',
    siteId: '4',
    siteName: 'Valley Bridge Approach',
    riskLevel: 'safe',
    riskPercentage: 15,
    timestamp: '2024-01-15T11:00:00Z',
    status: 'monitoring',
    actionTaken: 'Routine monitoring continued'
  },
  {
    id: '5',
    siteId: '5',
    siteName: 'Mine Shaft Entrance',
    riskLevel: 'moderate',
    riskPercentage: 38,
    timestamp: '2024-01-15T09:20:00Z',
    status: 'monitoring',
    actionTaken: 'Safety protocols updated'
  }
];

export const mockTimelineData: RiskTimeline[] = [
  { date: '2024-01-08', riskPercentage: 25, rainfall: 5.2, temperature: 24.5 },
  { date: '2024-01-09', riskPercentage: 32, rainfall: 8.7, temperature: 25.1 },
  { date: '2024-01-10', riskPercentage: 28, rainfall: 3.1, temperature: 23.8 },
  { date: '2024-01-11', riskPercentage: 45, rainfall: 15.3, temperature: 26.2 },
  { date: '2024-01-12', riskPercentage: 52, rainfall: 22.8, temperature: 27.5 },
  { date: '2024-01-13', riskPercentage: 38, rainfall: 12.4, temperature: 25.9 },
  { date: '2024-01-14', riskPercentage: 68, rainfall: 35.6, temperature: 28.1 },
  { date: '2024-01-15', riskPercentage: 85, rainfall: 45.2, temperature: 28.5 }
];

export const getRiskColor = (level: string): string => {
  switch (level) {
    case 'safe': return '#22c55e';
    case 'moderate': return '#f59e0b';
    case 'high': return '#f97316';
    case 'critical': return '#ef4444';
    default: return '#6b7280';
  }
};

export const getRiskIcon = (level: string): string => {
  switch (level) {
    case 'safe': return '🟢';
    case 'moderate': return '🟡';
    case 'high': return '🟠';
    case 'critical': return '🔴';
    default: return '⚪';
  }
};
