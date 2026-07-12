import type { Project, ProjectCategory } from "@/lib/types";

export const categoryLabels: Record<ProjectCategory, string> = {
  backend: "Back-end",
  dados: "Dados & BI",
  fullstack: "Full-stack",
  "baixo-nivel": "Baixo nível",
};

export const projects: Project[] = [
  {
    slug: "decendio-de-graos",
    name: "Decêndio de Grãos",
    category: "dados",
    context: "Copasul",
    description:
      "Substitui o processo manual e desestruturado com que os agrônomos lançavam os decêndios de grãos. Hoje é uma aplicação própria que alimenta BIs para a diretoria: qual produtor entregou qual grão em qual unidade, a evolução daquele grão e a estimativa de plantio e colheita.",
    stack: ["Java", "Spring Boot", "Oracle", "Qlik Sense"],
  },
  {
    slug: "gflow",
    name: "GFlow",
    category: "backend",
    context: "Copasul",
    description:
      "Comunicação entre a guarita e a balança no processo de embarque e desembarque, substituindo o rádio usado anteriormente. Reduz ruído operacional e dá rastreabilidade ao fluxo de caminhões no pátio.",
    stack: ["Java", "Spring Boot", "Oracle EBS", "WhatsApp API"],
  },
  {
    slug: "nossa-safra-copasul",
    name: "Nossa Safra",
    category: "dados",
    context: "Copasul",
    description:
      "Ferramenta de BI focada na expedição e no recebimento de grãos em tempo real. Centraliza, trata e disponibiliza dados operacionais para suportar decisões rápidas, garantindo visibilidade e rastreabilidade da cadeia.",
    stack: ["Talend", "Java", "Spring Boot"],
  },
  {
    slug: "estacioneja",
    name: "EstacioneJá",
    category: "fullstack",
    context: "Projeto acadêmico — IFMT",
    description:
      "Controle de estacionamentos empresariais fechados, com inteligência de disposição de vagas usando IA e sistemas embarcados para abrir guaritas e portões automaticamente.",
    stack: ["Java", "Spring Boot", "JavaScript", "IoT"],
    repo: "https://github.com/LuanSilva9/estacioneja",
  },
  {
    slug: "koopper",
    name: "Koopper",
    category: "backend",
    context: "Projeto pessoal",
    description:
      "Wiki corporativa: permite que empresas documentem processos e métodos, distribuindo conhecimento e melhorando a comunicação entre times.",
    stack: ["Java", "Spring Boot", "PostgreSQL"],
    repo: "https://github.com/LuanSilva9/koopper-backend",
  },
  {
    slug: "eventos-ifms",
    name: "Eventos IFMS",
    category: "fullstack",
    context: "Parceria acadêmica",
    description:
      "Desenvolvido junto a um professor do Instituto Federal para cadastrar, distribuir e avaliar eventos dentro da universidade.",
    stack: ["TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    slug: "garbage-collector",
    name: "Garbage Collector",
    category: "baixo-nivel",
    context: "Estudo",
    description:
      "Implementação de um coletor de lixo em C, para entender na prática como a memória é rastreada e liberada em runtimes de linguagens gerenciadas.",
    stack: ["C"],
    repo: "https://github.com/LuanSilva9/Garbage-collector",
  },
  {
    slug: "estrutura-de-dados",
    name: "Estruturas de Dados do zero",
    category: "baixo-nivel",
    context: "Estudo",
    description:
      "Reimplementação em C de estruturas de dados clássicas, sem bibliotecas — foco em alocação, ponteiros e complexidade.",
    stack: ["C"],
    repo: "https://github.com/LuanSilva9/estrutura_de_dados",
  },
  {
    slug: "crud-go-gin",
    name: "CRUD com Go e Gin",
    category: "backend",
    context: "Estudo",
    description:
      "API REST em Go com o framework Gin, explorando organização de camadas e performance fora da stack JVM.",
    stack: ["Go", "Gin"],
    repo: "https://github.com/LuanSilva9/crud-go-gin",
  },
  {
    slug: "encurtador-de-url",
    name: "Encurtador de URL",
    category: "backend",
    context: "Estudo",
    description:
      "Encurtador de URLs escrito em 30 minutos com Spring Boot — um exercício de quanto dá pra entregar com uma stack bem dominada.",
    stack: ["Java", "Spring Boot"],
    repo: "https://github.com/LuanSilva9/encurtador_de_url",
  },
];
