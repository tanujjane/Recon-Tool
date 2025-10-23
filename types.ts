
export enum Severity {
  Critical = 'Critical',
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
  Info = 'Info',
}

export interface Vulnerability {
  name: string;
  template: string;
  severity: Severity;
  description: string;
  subdomain: string;
}

export enum ScanStep {
    Idle = 'Idle',
    SubdomainScan = 'Finding Subdomains',
    VulnerabilityScan = 'Scanning for Vulnerabilities',
    Done = 'Scan Complete'
}
