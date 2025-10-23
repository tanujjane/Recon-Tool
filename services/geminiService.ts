
import { GoogleGenAI, Type } from "@google/genai";
import type { Vulnerability } from '../types';
import { Severity } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const findSubdomains = async (domain: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a realistic list of 10-15 common subdomains for the domain "${domain}". Examples include 'www', 'api', 'blog', 'dev', 'staging', 'mail', 'vpn', 'shop', 'support'. Return the list as a JSON array of strings.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        },
      }
    });

    const subdomains: string[] = JSON.parse(response.text);
    return subdomains;
  } catch (error) {
    console.error("Error finding subdomains:", error);
    // Fallback to a small list if API fails
    return ['www.' + domain, 'api.' + domain, 'blog.' + domain];
  }
};

export const findVulnerabilities = async (subdomain: string): Promise<Vulnerability[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a security tool simulator. For the subdomain "${subdomain}", simulate a nuclei scan and generate a list of 0 to 3 potential web vulnerabilities. For each vulnerability, provide a name, a realistic-looking nuclei template ID (e.g., "http/cves/2021/CVE-2021-44228.yaml"), a severity ('Critical', 'High', 'Medium', 'Low', 'Info'), and a brief, one-sentence description. Return the result as a JSON array of objects, where each object has "name", "template", "severity", and "description" keys. If no vulnerabilities are found, return an empty array.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              template: { type: Type.STRING },
              severity: { 
                type: Type.STRING,
                enum: Object.values(Severity)
              },
              description: { type: Type.STRING },
            }
          }
        }
      }
    });

    const results: Omit<Vulnerability, 'subdomain'>[] = JSON.parse(response.text);
    return results.map(vuln => ({ ...vuln, subdomain }));
  } catch (error) {
    console.error(`Error finding vulnerabilities for ${subdomain}:`, error);
    return [];
  }
};
