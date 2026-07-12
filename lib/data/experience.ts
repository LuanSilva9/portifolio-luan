import type { Education, Experience } from "@/lib/types";

export const experiences: Experience[] = [
  {
    role: "Engenheiro de Dados",
    company: "Copasul — Cooperativa Agrícola Sul-Mato-Grossense",
    period: "jan 2026 — presente",
    current: true,
    summary:
      "Um dos criadores do Data Warehouse da cooperativa. Participei da estruturação do setor de Dados desde o início, definindo processos e a arquitetura inicial da área.",
    highlights: [
      "Modelagem e construção do Data Warehouse corporativo, incluindo a definição das camadas de ingestão, padronização, sanitização e normalização dos dados.",
      "Implementação e manutenção de pipelines de ETL com Talend Studio e DBT, integrando dados do Oracle E-Business Suite e demais sistemas corporativos.",
      "Participação no kick-off e na implantação da plataforma de BI Qlik, estruturando as camadas de dados dos dashboards analíticos.",
      "Líder técnico do BI de Faturamento no Qlik Sense: modelagem dimensional (esquema estrela — fatos e dimensões) e suporte às áreas de negócio na análise de indicadores financeiros.",
    ],
    stack: [
      "Talend Studio",
      "DBT",
      "Qlik Sense",
      "PySpark",
      "Oracle Database",
      "PL/SQL",
    ],
  },
  {
    role: "Desenvolvedor de Software Interno — N3",
    company: "Copasul — Cooperativa Agrícola Sul-Mato-Grossense",
    period: "jul 2025 — presente",
    current: true,
    summary:
      "Desenvolvimento de sistemas críticos para as áreas financeira, logística e produtiva, com forte integração ao Oracle E-Business Suite e desenvolvimento em PL/SQL sobre Oracle Database.",
    highlights: [
      "Projeto e desenvolvimento do zero do sistema de evolução e estimativa de grãos, uma das aplicações mais essenciais da Copasul — acompanha a produção da assistência agronômica até a entrega do grão, substituindo um processo inteiro baseado em planilhas.",
      "Sistema de controle de filas de caminhões no pátio, com integração ao WhatsApp e ao Oracle E-Business Suite, melhorando a organização logística e a comunicação com motoristas.",
      "Testes de segurança (pentest) no aplicativo do produtor e no portal do cooperado, identificando vulnerabilidades antes da disponibilização pública.",
    ],
    stack: ["Java", "Spring Boot", "Node.js", "React", "Oracle EBS", "PL/SQL"],
  },
  {
    role: "Estagiário de Desenvolvimento — TI",
    company: "Copasul — Cooperativa Agrícola Sul-Mato-Grossense",
    period: "fev 2025 — jul 2025",
    current: false,
    summary:
      "Desenvolvimento de relatórios e sistemas satélites integrados ao ERP principal da cooperativa.",
    highlights: [
      "Módulo de geração e impressão de PDFs em Python, substituindo o modelo anterior baseado no módulo OCI — reduziu custos operacionais e simplificou a configuração.",
      "A solução segue em uso pela empresa para relatórios de posição financeira e informes de rendimento.",
      "Contribuição no desenvolvimento de aplicações internas, reduzindo a dependência de consultoria externa.",
    ],
    stack: ["Python", "Oracle EBS", "Oracle APEX", "PL/SQL"],
  },
];

export const education: Education[] = [
  {
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    school: "IFMS — Instituto Federal de Mato Grosso do Sul",
    period: "2023 — 2026 · Concluído",
    details:
      "Formado como Analista e Desenvolvedor de Sistemas. Linguagem principal do curso: Java. Atividades extracurriculares em sistemas operacionais, circuitos integrados, computação quântica, algoritmos de ordenação e garbage collection.",
  },
  {
    course: "Técnico em Informática para Internet",
    school: "IFMS — Instituto Federal de Mato Grosso do Sul",
    period: "2020 — 2022 · Concluído",
    details: "Base em desenvolvimento web, JavaScript e SQL.",
  },
];
