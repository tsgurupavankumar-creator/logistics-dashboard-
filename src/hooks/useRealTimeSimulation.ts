import { useEffect } from 'react';
import { useFleetStore } from '@/store/useFleetStore';

export function useRealTimeSimulation(intervalMs = 10000) {
  const initializeData = useFleetStore(state => state.initializeData);
  const simulateRealTimeData = useFleetStore(state => state.simulateRealTimeData);

  useEffect(() => {
    initializeData();

    const interval = setInterval(() => {
      simulateRealTimeData();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [initializeData, simulateRealTimeData, intervalMs]);
}
