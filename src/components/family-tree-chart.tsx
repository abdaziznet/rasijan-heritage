'use client';

import React, { useRef, useEffect } from 'react';
import { OrgChart } from 'd3-org-chart';
import type { FamilyMember } from '@/lib/data';

interface FamilyTreeChartProps {
  data: FamilyMember[];
}

export function FamilyTreeChart({ data }: FamilyTreeChartProps) {
  const d3Container = useRef<HTMLDivElement>(null);
  const chartRef = useRef<OrgChart | null>(null);

  useEffect(() => {
    if (data && d3Container.current) {
      if (!chartRef.current) {
        chartRef.current = new OrgChart();
      }
      
      const chart = chartRef.current;
      chart
        .container(d3Container.current as any)
        .data(data)
        .nodeWidth(() => 250)
        .nodeHeight(() => 120)
        .nodeContent((d: any) => `
          <div style="background-color:white; border-radius:10px; border: 1px solid #E5E7EB; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:15px; width:100%; height:100%;">
            <img src="${d.data.avatarUrl}" style="width:50px; height:50px; border-radius:50%; object-fit:cover; margin-bottom:10px;" />
            <div style="font-size:16px; font-weight:bold; color:#1F2937;">${d.data.name}</div>
            <div style="font-size:12px; color:#6B7280;">${d.data.role || ''}</div>
          </div>
        `)
        .render();
        
      // Ensure the chart fits the container
      setTimeout(() => chart.fit(), 20);
    }
  }, [data]);

  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.fit();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={d3Container} style={{ width: '100%', height: '100%' }} />
  );
}
