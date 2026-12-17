'use client';

import React, { useState, useCallback } from 'react';
import { Navbar } from '@/src/components/home/Navbar';
import { HeroSection } from '@/src/components/home/HeroSection';
import { PlainEnglishIntake } from '@/src/components/home/PlainEnglishIntake';
import { WorkloadBuilder } from '@/src/components/home/WorkloadBuilder';
import { TrustFooter } from '@/src/components/home/TrustFooter';
import { Workload } from '@/src/types/workload';

export default function HomePage() {
  const [workloads, setWorkloads] = useState<Workload[]>([]);

  const handleWorkloadsGenerated = useCallback((
    aiWorkloads: Array<Omit<Workload, 'id'>>
  ) => {
    const newWorkloads = aiWorkloads.map(w => ({
      ...w,
      id: crypto.randomUUID(),
    }));
    setWorkloads(prev => [...prev, ...newWorkloads]);
  }, []);

  const handleWorkloadsChange = useCallback((newWorkloads: Workload[]) => {
    setWorkloads(newWorkloads);
  }, []);

  const handleCalculate = useCallback((workloadsToCalculate: Workload[]) => {
    // The WorkloadBuilder will handle showing results internally
    // This callback is just for any parent-level handling if needed
    console.log('Calculating optimization for', workloadsToCalculate.length, 'workloads');
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        {/* <PlainEnglishIntake onWorkloadsGenerated={handleWorkloadsGenerated} /> */}
        <WorkloadBuilder
          initialWorkloads={workloads}
          onWorkloadsChange={handleWorkloadsChange}
          onCalculate={handleCalculate}
        />
      </main>
      <TrustFooter />
    </>
  );
}