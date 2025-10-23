
import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center mb-8">
    <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-tight">
      Bug Bounty Recon Tool
    </h1>
    <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-400">
      Automate your reconnaissance process. Enter a domain to discover subdomains and scan for vulnerabilities.
    </p>
  </header>
);
