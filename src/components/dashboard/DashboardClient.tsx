'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { KPICard } from '@/components/dashboard/KPICard';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { RegionalOverview } from '@/components/dashboard/RegionalOverview';
import { OperationalAlerts } from '@/components/dashboard/OperationalAlerts';
import { VehicleHealth } from '@/components/dashboard/VehicleHealth';
import { useRealTimeSimulation } from '@/hooks/useRealTimeSimulation';
import { useFleetStore } from '@/store/useFleetStore';
import { Truck, Package, Leaf, DollarSign } from 'lucide-react';

export function DashboardClient() {
  useRealTimeSimulation(10000); // Refresh every 10 seconds

  const stats = useFleetStore(state => state.stats);

  const carbonProgress = Math.round((stats.carbonSavingsKg / stats.carbonTargetKg) * 100);

  return (
    <div className="min-h-screen bg-dark-bg flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <TopBar />
        <main id="dashboard-content" className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto space-y-6">
            
            {/* Header */}
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-3xl font-display font-bold text-primary-text mb-1 tracking-tight">Fleet Operations Command Center</h1>
                <p className="text-secondary-text">Real-time monitoring across 12 metropolitan regions.</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-mono text-secondary-text uppercase tracking-widest mb-1">System Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-success rounded-full animate-pulse shadow-[0_0_8px_rgba(46,139,87,0.8)]"></span>
                  <span className="text-primary-text font-medium text-sm">Optimal</span>
                </div>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard 
                title="Active Fleet" 
                value={`${stats.activeVehicles} / ${stats.totalVehicles}`} 
                subtitle="Vehicles currently on route"
                icon={Truck} 
                colorType="primary"
                delay={0}
              />
              <KPICard 
                title="Delivery Performance" 
                value={stats.deliveriesCompleted.toLocaleString()} 
                subtitle={`Of ${stats.deliveriesTotal.toLocaleString()} daily target`}
                icon={Package} 
                colorType="info"
                trend={12.5}
                delay={0.1}
              />
              <KPICard 
                title="Carbon Savings" 
                value={`${(stats.carbonSavingsKg / 1000).toFixed(1)}k kg`} 
                subtitle={`${carbonProgress}% of 2027 goal`}
                icon={Leaf} 
                colorType="success"
                trend={4.2}
                delay={0.2}
              />
              <KPICard 
                title="Revenue Run Rate" 
                value={`$${Math.round(stats.revenue).toLocaleString()}`} 
                subtitle={`Avg ${stats.driverEfficiency.toFixed(1)}% efficiency`}
                icon={DollarSign} 
                colorType="warning"
                trend={8.4}
                delay={0.3}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
              <div className="col-span-1 lg:col-span-2 h-full">
                <PerformanceChart />
              </div>
              <div className="col-span-1 h-full">
                <OperationalAlerts />
              </div>
            </div>

            {/* Bottom Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px] pb-8">
              <div className="col-span-1 lg:col-span-2 h-full">
                <RegionalOverview />
              </div>
              <div className="col-span-1 h-full">
                <VehicleHealth />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
