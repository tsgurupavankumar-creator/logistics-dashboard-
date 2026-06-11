'use client';

import { useFleetStore } from '@/store/useFleetStore';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, AlertCircle } from 'lucide-react';

const iconMap = {
  danger: AlertTriangle,
  warning: AlertCircle,
  info: Info,
  success: CheckCircle,
};

const colorMap = {
  danger: 'text-danger bg-danger/10 border-danger/20',
  warning: 'text-warning bg-warning/10 border-warning/20',
  info: 'text-info bg-info/10 border-info/20',
  success: 'text-success bg-success/10 border-success/20',
};

export function OperationalAlerts() {
  const alerts = useFleetStore(state => state.alerts);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-card-bg border border-border-color rounded-xl p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-primary-text font-display font-medium text-lg">Operational Alerts</h3>
        <span className="bg-danger/20 text-danger text-xs px-2 py-1 rounded-full font-bold">
          {alerts.filter(a => a.type === 'danger').length} Critical
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-2" style={{ scrollbarWidth: 'thin' }}>
        <AnimatePresence initial={false}>
          {alerts.slice(0, 15).map((alert) => {
            const Icon = iconMap[alert.type];
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                className={`p-3 rounded-lg border ${colorMap[alert.type]} flex items-start gap-3`}
              >
                <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-primary-text">{alert.message}</p>
                  <div className="flex gap-2 mt-1 items-center">
                    <span className="text-xs opacity-70">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {alert.vehicleId && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-dark-bg border border-border-color font-mono">
                        {alert.vehicleId}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
