
import { Severity } from "./types";

export const SEVERITY_COLORS: Record<Severity, string> = {
  [Severity.Critical]: 'bg-red-700 text-red-100 border-red-500',
  [Severity.High]: 'bg-orange-600 text-orange-100 border-orange-500',
  [Severity.Medium]: 'bg-yellow-500 text-yellow-900 border-yellow-400',
  [Severity.Low]: 'bg-blue-500 text-blue-100 border-blue-400',
  [Severity.Info]: 'bg-gray-500 text-gray-100 border-gray-400',
};

export const SEVERITY_ORDER: Record<Severity, number> = {
    [Severity.Critical]: 0,
    [Severity.High]: 1,
    [Severity.Medium]: 2,
    [Severity.Low]: 3,
    [Severity.Info]: 4,
};

export const SUBDOMAIN_TOOLS = ['subfinder', 'assetfinder', 'amass', 'findomain'];
