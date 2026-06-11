import { create } from 'zustand';

// Types
export interface Vehicle {
  id: string;
  name: string;
  status: 'active' | 'charging' | 'idle' | 'maintenance';
  batteryLevel: number;
  location: [number, number]; // [longitude, latitude]
  region: string;
  driver: string;
  deliveriesCompleted: number;
  deliveriesPending: number;
}

export interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  message: string;
  timestamp: string;
  vehicleId?: string;
}

export interface KPIStats {
  activeVehicles: number;
  totalVehicles: number;
  deliveriesCompleted: number;
  deliveriesTotal: number;
  carbonSavingsKg: number;
  carbonTargetKg: number;
  revenue: number;
  driverEfficiency: number; // percentage
}

export interface ChartDataPoint {
  time: string;
  deliveries: number;
  efficiency: number;
}

interface FleetStore {
  vehicles: Vehicle[];
  alerts: Alert[];
  stats: KPIStats;
  chartData: ChartDataPoint[];
  lastUpdated: string;
  simulateRealTimeData: () => void;
  initializeData: () => void;
}

// Helper to generate random coordinates (rough bounding box for US)
const getRandomLocation = (): [number, number] => [
  -122.4194 + (Math.random() * 40 - 20), // Longitude
  37.7749 + (Math.random() * 10 - 5)     // Latitude
];

const regions = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville'];

const generateVehicles = (count: number): Vehicle[] => {
  return Array.from({ length: count }, (_, i) => {
    const batteryLevel = Math.floor(Math.random() * 100);
    let status: Vehicle['status'] = 'active';
    if (batteryLevel < 15) status = 'charging';
    else if (batteryLevel < 5) status = 'maintenance';
    else if (Math.random() > 0.8) status = 'idle';

    return {
      id: `V-${1000 + i}`,
      name: `EV-${i + 1}`,
      status,
      batteryLevel,
      location: getRandomLocation(),
      region: regions[i % regions.length],
      driver: `Driver ${i + 1}`,
      deliveriesCompleted: Math.floor(Math.random() * 200),
      deliveriesPending: Math.floor(Math.random() * 50),
    };
  });
};

export const useFleetStore = create<FleetStore>((set, get) => ({
  vehicles: [],
  alerts: [],
  stats: {
    activeVehicles: 0,
    totalVehicles: 85,
    deliveriesCompleted: 0,
    deliveriesTotal: 15000,
    carbonSavingsKg: 0,
    carbonTargetKg: 50000,
    revenue: 0,
    driverEfficiency: 92,
  },
  chartData: [],
  lastUpdated: new Date().toISOString(),

  initializeData: () => {
    const vehicles = generateVehicles(85);
    const initialChartData = Array.from({ length: 12 }, (_, i) => {
      const d = new Date();
      d.setHours(d.getHours() - (11 - i));
      return {
        time: `${d.getHours()}:00`,
        deliveries: 1000 + Math.floor(Math.random() * 500),
        efficiency: 85 + Math.random() * 10,
      };
    });

    const initialAlerts: Alert[] = [
      { id: '1', type: 'danger', message: 'V-1012 reported battery failure', timestamp: new Date().toISOString(), vehicleId: 'V-1012' },
      { id: '2', type: 'warning', message: 'Heavy traffic in Los Angeles region', timestamp: new Date().toISOString() },
    ];

    set({
      vehicles,
      chartData: initialChartData,
      alerts: initialAlerts,
      stats: calculateStats(vehicles),
      lastUpdated: new Date().toISOString(),
    });
  },

  simulateRealTimeData: () => {
    const { vehicles, chartData } = get();
    
    // Update vehicles
    const updatedVehicles = vehicles.map(v => {
      // Simulate movement and battery drain
      const newBattery = Math.max(0, v.batteryLevel - (Math.random() * 0.5));
      const isCharging = v.status === 'charging' || newBattery < 10;
      
      let newCompleted = v.deliveriesCompleted;
      let newPending = v.deliveriesPending;

      if (v.status === 'active' && Math.random() > 0.5 && newPending > 0) {
        newCompleted++;
        newPending--;
      }

      return {
        ...v,
        batteryLevel: isCharging ? Math.min(100, v.batteryLevel + 5) : newBattery,
        status: (isCharging ? 'charging' : (newPending === 0 ? 'idle' : 'active')) as Vehicle['status'],
        location: [
          v.location[0] + (Math.random() * 0.01 - 0.005),
          v.location[1] + (Math.random() * 0.01 - 0.005)
        ] as [number, number],
        deliveriesCompleted: newCompleted,
        deliveriesPending: newPending,
      };
    });

    // Add new chart point, remove oldest
    const d = new Date();
    const newChartPoint = {
      time: `${d.getHours()}:${d.getMinutes()}`,
      deliveries: Math.floor(Math.random() * 200),
      efficiency: 88 + Math.random() * 10,
    };
    const newChartData = [...chartData.slice(1), newChartPoint];

    // Generate random alert
    const newAlerts = [...get().alerts];
    if (Math.random() > 0.8) {
      newAlerts.unshift({
        id: Math.random().toString(),
        type: Math.random() > 0.5 ? 'info' : 'warning',
        message: `New optimization applied to region ${regions[Math.floor(Math.random() * regions.length)]}`,
        timestamp: new Date().toISOString(),
      });
      if (newAlerts.length > 50) newAlerts.pop();
    }

    set({
      vehicles: updatedVehicles,
      chartData: newChartData,
      alerts: newAlerts,
      stats: calculateStats(updatedVehicles),
      lastUpdated: new Date().toISOString(),
    });
  }
}));

function calculateStats(vehicles: Vehicle[]): KPIStats {
  const activeVehicles = vehicles.filter(v => v.status === 'active').length;
  const completed = vehicles.reduce((sum, v) => sum + v.deliveriesCompleted, 0);
  const pending = vehicles.reduce((sum, v) => sum + v.deliveriesPending, 0);
  const total = completed + pending;
  
  return {
    activeVehicles,
    totalVehicles: vehicles.length,
    deliveriesCompleted: completed,
    deliveriesTotal: Math.max(total, 15000), // Ensuring we show around 15k
    carbonSavingsKg: 24500 + Math.floor(completed * 1.2), // Mock calculation
    carbonTargetKg: 50000,
    revenue: completed * 15.50, // $15.50 per delivery average
    driverEfficiency: 92 + (Math.random() * 4 - 2),
  };
}
