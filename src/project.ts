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
  "description": "Mini ambiente de conscientizacao em redes, senhas, phishing, logs e analise de risco.",
  "topics": [
    "eetepa",
    "cybersecurity",
    "networking",
    "security-awareness",
    "logs",
    "react",
    "typescript",
    "ciberseguranca",
    "lgpd",
    "github-pages",
    "portugues-brasil",
    "educacao-tecnologica",
    "sala-de-aula"
  ],
  "deploy": true,
  "tagline": "Trilha leve de seguranca para analisar evidencias, riscos e boas praticas digitais.",
  "type": "cyber",
  "accent": "#61518f",
  "secondary": "#b1663d"
};
