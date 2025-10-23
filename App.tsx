
import React, { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { DomainInput } from './components/DomainInput';
import { ScanStatus } from './components/ScanStatus';
import { ResultsDisplay } from './components/ResultsDisplay';
import { findSubdomains, findVulnerabilities } from './services/geminiService';
import type { Vulnerability } from './types';
import { ScanStep } from './types';
import { SUBDOMAIN_TOOLS } from './constants';

const App: React.FC = () => {
  const [domain, setDomain] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [scanStep, setScanStep] = useState<ScanStep>(ScanStep.Idle);
  
  const addLog = useCallback((message: string) => {
    setScanLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  }, []);

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const handleScan = async (targetDomain: string) => {
    if (!targetDomain) return;

    setDomain(targetDomain);
    setIsLoading(true);
    setScanLogs([]);
    setVulnerabilities([]);
    setScanStep(ScanStep.SubdomainScan);

    try {
      addLog(`🚀 Starting reconnaissance for ${targetDomain}...`);
      await sleep(500);

      addLog(`🔎 Finding subdomains using popular tools...`);
      const subdomains = await findSubdomains(targetDomain);
      if (subdomains.length === 0) {
        addLog('❌ No subdomains found. Stopping scan.');
        setScanStep(ScanStep.Done);
        setIsLoading(false);
        return;
      }
      
      for(const tool of SUBDOMAIN_TOOLS) {
        addLog(`[${tool}] Discovering subdomains...`);
        await sleep(300);
      }

      addLog(`✅ Found ${subdomains.length} subdomains.`);
      subdomains.forEach(sub => addLog(`   - ${sub}`));
      await sleep(1000);
      
      setScanStep(ScanStep.VulnerabilityScan);
      addLog(`💥 Starting vulnerability scan on discovered subdomains...`);
      
      for (const subdomain of subdomains) {
        addLog(`   - Scanning ${subdomain} with Nuclei...`);
        try {
          const foundVulnerabilities = await findVulnerabilities(subdomain);
          if (foundVulnerabilities.length > 0) {
            setVulnerabilities(prev => [...prev, ...foundVulnerabilities]);
            foundVulnerabilities.forEach(vuln => {
              addLog(`      [${vuln.template}] [${vuln.severity}] ${vuln.name}`);
            });
          } else {
             addLog(`      No vulnerabilities found on ${subdomain}.`);
          }
        } catch (error) {
          addLog(`      Error scanning ${subdomain}: ${(error as Error).message}`);
        }
        await sleep(500); 
      }
      
      addLog('🎉 Reconnaissance complete!');
      setScanStep(ScanStep.Done);

    } catch (error) {
      console.error('An error occurred during the scan:', error);
      addLog(`❌ An unexpected error occurred: ${(error as Error).message}`);
      setScanStep(ScanStep.Idle);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main>
          <DomainInput onScan={handleScan} isLoading={isLoading} />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScanStatus logs={scanLogs} step={scanStep} />
            <ResultsDisplay vulnerabilities={vulnerabilities} isLoading={isLoading} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
