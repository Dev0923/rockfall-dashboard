export interface Site {
  id: string;
  name: string;
  type: 'Tunnel' | 'Slope' | 'Road-cut' | 'Bridge' | 'Mine';
  coordinates: [number, number];
  riskLevel: 'safe' | 'moderate' | 'high' | 'critical';
  riskPercentage: number;
  lastUpdated: string;
  status: 'monitoring' | 'alert-sent' | 'evacuated';
  contributingFactors: {
    rainfall: number;
    slope: number;
    vibration: number;
    soilMoisture: number;
    temperature: number;
  };
  recommendations: string[];
  sensorData: {
    temperature: number;
    vibration: number;
    rainfall: number;
    soilMoisture: number;
  };
}

export interface Alert {
  id: string;
  siteId: string;
  siteName: string;
  riskLevel: 'safe' | 'moderate' | 'high' | 'critical';
  riskPercentage: number;
  timestamp: string;
  status: 'monitoring' | 'alert-sent' | 'evacuated';
  actionTaken: string;
}

export interface RiskTimeline {
  date: string;
  riskPercentage: number;
  rainfall: number;
  temperature: number;
}

export interface SimulationParams {
  rainfall: number;
  slopeAngle: number;
  soilMoisture: number;
  vibration: number;
}

export type RiskLevel = 'safe' | 'moderate' | 'high' | 'critical';
export type SiteType = 'Tunnel' | 'Slope' | 'Road-cut' | 'Bridge' | 'Mine';
export type TimeRange = '24h' | '7d' | '30d';
