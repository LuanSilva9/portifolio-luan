import type { NavItem } from "@/lib/types";

export const profile = {
  name: "Luan Alves",
  fullName: "Luan Freire Alves da Silva",
  role: "Desenvolvedor Back-end e Engenheiro de Dados",
  degree: "Analista e Desenvolvedor de Sistemas",
  company: "Copasul",
  location: "Naviraí, MS — Brasil",
  email: "contato@luanstack.dev",
  github: "https://github.com/LuanSilva9",
  linkedin: "https://www.linkedin.com/in/luan-alves-0706a5282",
  /** Anos programando/estudando desenvolvimento — nao confundir com tempo de carreira. */
  yearsProgramming: 6,
  /** Inicio da atuacao profissional (Copasul, fev/2025). */
  careerStart: "2025",
  availability: "Aberto a oportunidades remotas, inclusive fora do Brasil",
  headline: "Bem-vindo ao meu portfólio.",
  intro:
    "Sou Luan Alves, desenvolvedor back-end e engenheiro de dados na Copasul. Programo há 6 anos e atuo profissionalmente desde 2025, com foco no ecossistema Java e em plataformas de dados corporativas.",
  summary:
    "Desenvolvedor back-end e Analista e Desenvolvedor de Sistemas formado pelo IFMS. Programo há cerca de 6 anos, período em que construí minha base técnica entre a formação e projetos próprios, e atuo profissionalmente na área desde 2025, quando entrei na Copasul. Minha stack principal é o ecossistema Java — Spring Boot e Quarkus — no desenvolvimento de APIs REST, microsserviços e integrações entre sistemas corporativos. Também trabalho com Go (Gin e Fiber) quando o requisito é performance com simplicidade operacional.",
  summarySecondary:
    "Na Copasul, atuo sobre sistemas críticos das áreas financeira, logística e produtiva, com forte integração ao Oracle E-Business Suite e desenvolvimento em PL/SQL sobre Oracle Database. Sou um dos criadores do Data Warehouse da cooperativa: participei da estruturação do setor de Dados desde o início, defini processos de ingestão e padronização, implementei pipelines de ETL com Talend e DBT e sou líder técnico do BI de Faturamento em Qlik Sense.",
  interests:
    "Tenho interesse em sistemas de baixo nível e arquitetura de computadores, o que me levou a reimplementar do zero, em C, coisas como garbage collectors e estruturas de dados — um exercício que melhora diretamente as decisões que tomo em produção.",
} as const;

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Conversação, escrita e escuta avançado" },
] as const;

/** Destaques da home. */
export const facts = [
  { value: "6 anos", label: "programando — estudo e projetos próprios" },
  { value: "Java", label: "Spring Boot, Quarkus e ecossistema JVM" },
  { value: "Oracle EBS", label: "integrações e PL/SQL sobre Oracle Database" },
  { value: "Data Warehouse", label: "um dos criadores do DW da Copasul" },
];

export const navItems: NavItem[] = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/experiencia", label: "Experiência" },
  { href: "/projetos", label: "Projetos" },
  { href: "/certificados", label: "Certificados" },
  { href: "/contato", label: "Contato" },
];
