
import React, { useState } from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface DomainInputProps {
  onScan: (domain: string) => void;
  isLoading: boolean;
}

export const DomainInput: React.FC<DomainInputProps> = ({ onScan, isLoading }) => {
  const [domain, setDomain] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onScan(domain.trim());
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-grow w-full">
            <label htmlFor="domain-input" className="sr-only">Domain Name</label>
            <input
            id="domain-input"
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="e.g., example.com"
            className="w-full px-4 py-3 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-150 ease-in-out placeholder-gray-400"
            disabled={isLoading}
            />
        </div>
        <button
          type="submit"
          disabled={isLoading || !domain}
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition duration-150 ease-in-out"
        >
          {isLoading ? (
            <>
              <SpinnerIcon />
              Scanning...
            </>
          ) : (
            'Start Scan'
          )}
        </button>
      </form>
    </div>
  );
};
