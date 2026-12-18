import { useEffect, useState } from 'react';
import { engine, type BuildingStats } from '@/core/engine';
import type { Device } from '@/core/types';

export function useEngineTick(): number {
  const [, setTick] = useState(0);
  useEffect(() => {
    return engine.subscribe(() => setTick((t) => t + 1));
  }, []);
  return 0;
}

export function useEngineStats(): BuildingStats {
  useEngineTick();
  return engine.stats();
}

export function useDevices(): Device[] {
  useEngineTick();
  return engine.devices;
}
