'use client';

import { useFleetStore } from '@/store/useFleetStore';
import { motion } from 'framer-motion';

export function RegionalOverview() {
  const vehicles = useFleetStore(state => state.vehicles);

  // Group by region
  const regionsData = vehicles.reduce((acc, vehicle) => {
    if (!acc[vehicle.region]) {
      acc[vehicle.region] = {
        name: vehicle.region,
        total: 0,
        active: 0,
        batterySum: 0,
        deliveries: 0,
      };
    }
    acc[vehicle.region].total++;
    if (vehicle.status === 'active') acc[vehicle.region].active++;
    acc[vehicle.region].batterySum += vehicle.batteryLevel;
    acc[vehicle.region].deliveries += vehicle.deliveriesCompleted;
    return acc;
  }, {} as Record<string, { name: string; total: number; active: number; batterySum: number; deliveries: number }>);

  const regionsList = Object.values(regionsData).sort((a, b) => b.deliveries - a.deliveries);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-card-bg border border-border-color rounded-xl p-6 h-full flex flex-col"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-primary-text font-display font-medium text-lg">Regional Overview</h3>
          <p className="text-secondary-text text-sm">Real-time metrics across 12 metropolitan areas</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
        <table className="w-full text-left text-sm text-secondary-text border-separate border-spacing-y-2">
          <thead className="sticky top-0 bg-card-bg z-10 font-mono text-xs uppercase tracking-wider">
            <tr>
              <th className="pb-3 px-2 font-medium">Region</th>
              <th className="pb-3 px-2 font-medium text-center">Active Fleet</th>
              <th className="pb-3 px-2 font-medium text-center">Avg Battery</th>
              <th className="pb-3 px-2 font-medium text-right">Deliveries</th>
            </tr>
          </thead>
          <tbody>
            {regionsList.map((region) => (
              <tr key={region.name} className="bg-dark-bg/50 hover:bg-dark-bg transition-colors group">
                <td className="p-3 rounded-l-lg border-y border-l border-border-color font-medium text-primary-text">
                  {region.name}
                </td>
                <td className="p-3 border-y border-border-color text-center">
                  <span className="text-primary-text font-mono">{region.active}</span>
                  <span className="opacity-50 text-xs"> / {region.total}</span>
                </td>
                <td className="p-3 border-y border-border-color">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-16 h-1.5 bg-card-bg rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-primary transition-all duration-500" 
                        style={{ width: `${Math.round(region.batterySum / region.total)}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono">{Math.round(region.batterySum / region.total)}%</span>
                  </div>
                </td>
                <td className="p-3 rounded-r-lg border-y border-r border-border-color text-right text-primary-text font-mono font-medium">
                  {region.deliveries.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
