'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: number; // positive or negative percentage
  colorType?: 'primary' | 'success' | 'warning' | 'info';
  delay?: number;
}

const colorMap = {
  primary: 'text-primary bg-primary/10 border-primary/20',
  success: 'text-success bg-success/10 border-success/20',
  warning: 'text-warning bg-warning/10 border-warning/20',
  info: 'text-info bg-info/10 border-info/20',
};

export function KPICard({ title, value, subtitle, icon: Icon, trend, colorType = 'primary', delay = 0 }: KPICardProps) {
  const iconColorClass = colorMap[colorType];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-card-bg border border-border-color rounded-xl p-5 hover:border-primary/40 transition-all duration-300 group flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-secondary-text text-sm font-medium font-sans">{title}</h3>
        <div className={`p-2 rounded-lg border transition-colors ${iconColorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-display font-bold text-primary-text tracking-tight">
            {value}
          </span>
          {trend !== undefined && (
            <span className={`text-xs font-medium font-mono px-1.5 py-0.5 rounded ${
              trend >= 0 ? 'text-success bg-success/10' : 'text-danger bg-danger/10'
            }`}>
              {trend >= 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-secondary-text mt-1 font-mono">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}
