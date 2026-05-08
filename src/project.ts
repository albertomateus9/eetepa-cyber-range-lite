export type ProjectType = 'subnet' | 'packet' | 'etl' | 'serial' | 'helpdesk' | 'inventory' | 'schedule' | 'cyber';

export type ProjectConfig = {
  slug: string;
  title: string;
  type: ProjectType;
  deploy: boolean;
  description: string;
  tagline: string;
  accent: string;
  secondary: string;
  topics: string[];
};

export const project: ProjectConfig = {
  "slug": "eetepa-cyber-range-lite",
  "title": "EETEPA Cyber Range Lite",
  "type": "cyber",
  "deploy": false,
  "description": "Mini cyber-awareness range for networks, passwords, phishing logs, and simple risk scoring.",
  "tagline": "Mini cyber-awareness range for networks, passwords, phishing logs, and risk scoring.",
  "accent": "#61518f",
  "secondary": "#b1663d",
  "topics": [
    "eetepa",
    "cybersecurity",
    "networking",
    "security-awareness",
    "logs",
    "react",
    "typescript"
  ]
};
