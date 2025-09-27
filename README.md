# 🌐 Rockfall Risk Prediction Dashboard

A comprehensive AI-powered rockfall risk monitoring and prediction platform built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

### 🏠 Landing Page
- Clean hero section with animated map preview
- Real-time blinking site markers showing different risk levels
- Feature highlights and statistics
- Responsive design with smooth animations

### 🗺️ Main Dashboard
- **Interactive Map**: Full-screen Leaflet map with custom risk markers
- **Collapsible Sidebar**: Filters for risk levels, site types, and time ranges
- **Site List**: Scrollable list with mini risk badges and real-time updates
- **Live Monitoring**: Real-time status indicators and last updated timestamps

### 📊 Site Detail Pages
- **Risk Gauge**: Circular percentage meter with color-coded risk levels
- **Contributing Factors Chart**: Bar chart showing top-5 risk factors
- **Timeline Graph**: 7-day risk trend with rainfall and temperature data
- **Sensor Panel**: Live feed of temperature, vibration, rainfall, and soil moisture
- **AI Recommendations**: Actionable insights based on current risk assessment

### 🎮 What-If Simulator
- **Interactive Sliders**: Adjust rainfall, slope angle, soil moisture, and vibration
- **Real-time Risk Calculation**: AI-powered risk assessment with instant updates
- **Live Recommendations**: Dynamic suggestions based on simulation parameters
- **Export Functionality**: Download simulation results and reports

### 🚨 Alerts Management
- **Comprehensive Table**: Site, risk level, time, status, and action taken
- **Advanced Filtering**: Search, risk level, status, and time range filters
- **Sorting Options**: Sort by time, risk level, or site name
- **Real-time Updates**: Live status indicators and time stamps

### 📈 Reports & Analytics
- **Report Generation**: Create daily, weekly, monthly, and incident reports
- **Download System**: PDF export functionality for all reports
- **Report History**: Complete audit trail of all generated reports
- **Quick Stats**: Overview of total reports and critical alerts

## 🎨 Design System

### Color Palette
- **Background**: Dark charcoal/blue-grey (`#1a1a2e`)
- **Cards**: Rounded corners with soft shadows (`#16213e`)
- **Risk Colors**: 
  - 🟢 Safe: `#22c55e`
  - 🟡 Moderate: `#f59e0b`
  - 🟠 High: `#f97316`
  - 🔴 Critical: `#ef4444`

### Animations
- **Pulsing Red Markers**: Critical sites pulse with red animation
- **Smooth Transitions**: Risk percentage changes animate smoothly
- **Fade In Effects**: Page elements fade in on load
- **Hover States**: Interactive elements have smooth hover transitions

### Responsive Design
- **Mobile First**: Optimized for all screen sizes
- **Collapsible Sidebar**: Transforms to bottom drawer on mobile
- **Touch Friendly**: Large touch targets for mobile interaction

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom CSS variables
- **Maps**: Leaflet with React-Leaflet
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **State Management**: React hooks and local state

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rockfall-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Pages & Routes

- `/` - Landing page with hero section and animated map
- `/dashboard` - Main dashboard with interactive map and site list
- `/site/[id]` - Individual site detail pages with risk assessment
- `/simulator` - What-if simulator with interactive controls
- `/alerts` - Alert management with filtering and sorting
- `/reports` - Report generation and download system
- `/about` - About page with company information

## 🎯 Key Components

### MapComponent
- Interactive Leaflet map with custom markers
- Real-time risk level visualization
- Popup cards with site information
- Responsive design for all screen sizes

### RiskGauge
- Custom circular progress indicator
- Color-coded risk levels
- Smooth animations and transitions
- Pulsing effect for critical risks

### Charts
- **ContributingFactorsChart**: Bar chart for risk factors
- **TimelineChart**: Area chart for risk trends over time
- Responsive design with custom tooltips

## 🔧 Customization

### Adding New Risk Levels
1. Update the `RiskLevel` type in `src/types/index.ts`
2. Add colors to the CSS variables in `src/app/globals.css`
3. Update the `getRiskColor` and `getRiskIcon` functions in `src/data/mockData.ts`

### Adding New Site Types
1. Update the `SiteType` type in `src/types/index.ts`
2. Add the new type to the filter options in dashboard components

### Customizing Colors
Update the CSS variables in `src/app/globals.css`:
```css
:root {
  --background: #1a1a2e;
  --card-bg: #16213e;
  --border: #0f3460;
  --accent: #e94560;
  /* Risk colors */
  --safe: #22c55e;
  --moderate: #f59e0b;
  --high: #f97316;
  --critical: #ef4444;
}
```

## 📊 Data Structure

### Site Object
```typescript
interface Site {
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
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Leaflet for the interactive mapping functionality
- Recharts for the data visualization components
- Lucide React for the beautiful icon set
- Tailwind CSS for the utility-first styling approach

---

**Built with ❤️ for rockfall risk prevention and safety**