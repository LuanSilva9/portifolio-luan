import type { SkillGroup } from "@/lib/types";

export const primaryStack = [
  "Java",
  "Spring Boot",
  "Quarkus",
  "Go",
  "Gin",
];

export const supportingStack = [
  "Oracle EBS",
  "PL/SQL",
  "Oracle Database",
  "DBT",
  "Talend",
  "Qlik Sense",
  "PySpark",
  "Python",
  "TypeScript",
  "Docker",
  "AWS",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Ecossistema Java — stack principal",
    primary: true,
    items: [
      "Java",
      "Spring Boot",
      "Spring Data / Security",
      "Quarkus",
      "APIs REST",
      "Microsserviços",
      "JPA / Hibernate",
      "Maven / Gradle",
      "JUnit",
    ],
  },
  {
    title: "Go",
    primary: true,
    items: ["Go", "Gin", "Fiber", "APIs de alta performance", "Concorrência"],
  },
  {
    title: "Arquitetura & Back-end",
    items: [
      "Padrões de microsserviços",
      "Integração entre sistemas",
      "Modelagem de domínio",
      "Otimização de performance",
      "Segurança de aplicações (OWASP)",
    ],
  },
  {
    title: "Engenharia de Dados",
    items: [
      "DBT",
      "Talend Studio",
      "PySpark",
      "Pandas",
      "Modelagem dimensional",
      "ETL / ELT",
      "Data Warehouse",
    ],
  },
  {
    title: "Analytics & BI",
    items: ["Qlik Sense", "Power BI", "Esquema estrela", "PyTorch"],
  },
  {
    title: "Bancos de Dados",
    items: ["Oracle Database", "PL/SQL", "PostgreSQL", "SQL Server", "MongoDB"],
  },
  {
    title: "Cloud & Infraestrutura",
    items: ["Docker", "Kubernetes", "AWS", "Terraform"],
  },
  {
    title: "Sistemas Corporativos",
    items: ["Oracle E-Business Suite", "Oracle APEX", "SAP", "SAP S/4HANA", "ABAP"],
  },
  {
    title: "Outras linguagens & Front-end",
    items: [
      "Python",
      "TypeScript",
      "PHP",
      "C",
      "Node.js (NestJS, Express)",
      "React / Next.js",
      "Flutter",
    ],
  },
  {
    title: "Práticas",
    items: ["Scrum", "Kanban", "Lean", "Git", "Code review"],
  },
];
