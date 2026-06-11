'use client';

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useFleetStore } from '@/store/useFleetStore';
import { motion } from 'framer-motion';

export function PerformanceChart() {
  const chartData = useFleetStore(state => state.chartData);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card-bg border border-border-color rounded-xl p-6 h-full flex flex-col"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-primary-text font-display font-medium text-lg">Delivery Performance</h3>
          <p className="text-secondary-text text-sm">Completed deliveries over time</p>
        </div>
      </div>
      
      <div className="flex-1 w-full h-[250px] min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDeliveries" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0D5C45" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#0D5C45" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A3A32" vertical={false} />
            <XAxis dataKey="time" stroke="#8A9A8F" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8A9A8F" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1A1F1D', borderColor: '#2A3A32', borderRadius: '8px' }}
              itemStyle={{ color: '#E8EDE9' }}
            />
            <Area 
              type="monotone" 
              dataKey="deliveries" 
              stroke="#0D5C45" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorDeliveries)" 
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
