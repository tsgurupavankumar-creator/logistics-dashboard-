'use client';

import { useFleetStore } from '@/store/useFleetStore';
import { motion } from 'framer-motion';
import { Battery, BatteryCharging, BatteryWarning, BatteryFull } from 'lucide-react';

export function VehicleHealth() {
  const vehicles = useFleetStore(state => state.vehicles);
  
  // Sort vehicles by battery level ascending
  const sortedVehicles = [...vehicles].sort((a, b) => a.batteryLevel - b.batteryLevel).slice(0, 6);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-card-bg border border-border-color rounded-xl p-6 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-primary-text font-display font-medium text-lg">Vehicle Health</h3>
        <span className="text-xs text-secondary-text font-mono">Lowest Battery</span>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {sortedVehicles.map((vehicle) => {
          let BatteryIcon = Battery;
          let color = 'text-primary';
          
          if (vehicle.status === 'charging') {
            BatteryIcon = BatteryCharging;
            color = 'text-info';
          } else if (vehicle.batteryLevel <= 15) {
            BatteryIcon = BatteryWarning;
            color = 'text-danger';
          } else if (vehicle.batteryLevel > 80) {
            BatteryIcon = BatteryFull;
            color = 'text-success';
          }

          return (
            <div key={vehicle.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-dark-bg border border-border-color ${color}`}>
                  <BatteryIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary-text font-mono group-hover:text-primary transition-colors">{vehicle.id}</p>
                  <p className="text-xs text-secondary-text">{vehicle.region}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className={`text-sm font-bold font-mono ${color}`}>{Math.round(vehicle.batteryLevel)}%</p>
                <p className="text-xs text-secondary-text capitalize">{vehicle.status}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
