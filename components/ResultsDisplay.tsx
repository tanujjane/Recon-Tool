
import React, { useState, useMemo } from 'react';
import type { Vulnerability } from '../types';
import { Severity } from '../types';
import { VulnerabilityCard } from './VulnerabilityCard';
import { SEVERITY_ORDER } from '../constants';

interface ResultsDisplayProps {
  vulnerabilities: Vulnerability[];
  isLoading: boolean;
}

const severityOrder = [Severity.Critical, Severity.High, Severity.Medium, Severity.Low, Severity.Info];

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ vulnerabilities, isLoading }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sortedVulnerabilities = useMemo(() => {
    return [...vulnerabilities].sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
  }, [vulnerabilities]);

  const groupedVulnerabilities = useMemo(() => {
    const groups = new Map<Severity, Vulnerability[]>();
    severityOrder.forEach(s => groups.set(s, []));
    sortedVulnerabilities.forEach(v => {
      groups.get(v.severity)?.push(v);
    });
    return groups;
  }, [sortedVulnerabilities]);

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-[600px] flex flex-col">
      <h2 className="text-xl font-bold text-gray-200 mb-4 border-b border-gray-700 pb-2">Findings</h2>
      <div className="flex-grow overflow-y-auto">
        {vulnerabilities.length === 0 && !isLoading && (
            <div className="flex items-center justify-center h-full text-gray-500">
                <p>No vulnerabilities found yet. Start a scan to see results.</p>
            </div>
        )}
        {isLoading && vulnerabilities.length === 0 && (
             <div className="flex items-center justify-center h-full text-gray-400">
                <p>Scanning in progress...</p>
            </div>
        )}
        {Array.from(groupedVulnerabilities.entries()).map(([severity, vulns]) => (
          vulns.length > 0 && (
            <div key={severity} className="mb-4">
              <h3 className="text-lg font-semibold text-gray-300 mb-2">{severity} ({vulns.length})</h3>
              <div className="space-y-2">
                {vulns.map((vuln, index) => (
                  <VulnerabilityCard
                    key={`${vuln.template}-${index}`}
                    vulnerability={vuln}
                    isExpanded={expandedId === `${vuln.template}-${index}`}
                    onToggle={() => handleToggle(`${vuln.template}-${index}`)}
                  />
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
};
