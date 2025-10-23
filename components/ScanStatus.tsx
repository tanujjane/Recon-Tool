
import React, { useEffect, useRef } from 'react';
import { ScanStep } from '../types';

interface ScanStatusProps {
  logs: string[];
  step: ScanStep;
}

const getStepColor = (currentStep: ScanStep, targetStep: ScanStep): string => {
    const stepsOrder = [ScanStep.Idle, ScanStep.SubdomainScan, ScanStep.VulnerabilityScan, ScanStep.Done];
    const currentIndex = stepsOrder.indexOf(currentStep);
    const targetIndex = stepsOrder.indexOf(targetStep);
    
    if (targetIndex < currentIndex) return 'text-cyan-400';
    if (targetIndex === currentIndex) return 'text-yellow-400 animate-pulse';
    return 'text-gray-500';
};


export const ScanStatus: React.FC<ScanStatusProps> = ({ logs, step }) => {
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-[600px] flex flex-col">
        <h2 className="text-xl font-bold text-gray-200 mb-4 border-b border-gray-700 pb-2">Scan Status</h2>
        <div className="flex justify-between text-sm font-semibold mb-4 px-2">
            <span className={getStepColor(step, ScanStep.SubdomainScan)}>1. Find Subdomains</span>
            <span className="text-gray-600">→</span>
            <span className={getStepColor(step, ScanStep.VulnerabilityScan)}>2. Scan CVEs</span>
            <span className="text-gray-600">→</span>
            <span className={getStepColor(step, ScanStep.Done)}>3. Done</span>
        </div>
        <div className="flex-grow bg-black rounded-md p-4 overflow-y-auto font-mono text-sm text-green-400 leading-6">
            {logs.map((log, index) => (
            <div key={index} className="whitespace-pre-wrap break-words">{log}</div>
            ))}
            <div ref={logsEndRef} />
        </div>
    </div>
  );
};
