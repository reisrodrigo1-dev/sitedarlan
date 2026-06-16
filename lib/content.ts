/**
 * Conteúdo central do site. Edite aqui para atualizar textos, obras,
 * contatos e estatísticas sem mexer nos componentes.
 */

export const site = {
  name: "Darlan Barroso",
  role: "Advogado · Professor · Autor de Obras Jurídicas",
  url: "https://darlanbarroso.com.br",
  whatsapp: {
    display: "(11) 91308-2946",
    // Formato internacional, somente dígitos, para o link wa.me
    link: "5511913082946",
  },
  email: "darlan.barroso@me.com",
  location: "São Paulo · SP",
  social: {
    // Atualize/remova conforme os perfis oficiais
    linkedin: "https://br.linkedin.com/in/darlan-barroso-28a78290",
    instagram: "",
    facebook: "https://www.facebook.com/professordarlanbarroso/",
    meucurso: "https://meucurso.com.br/professor/darlanbarroso",
  },
} as const;

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas de Atuação", href: "#areas" },
  { label: "Obras", href: "#obras" },
  { label: "Contato", href: "#contato" },
] as const;

export const hero = {
  kicker: "Direito Civil & Processo Civil",
  titleLead: "Excelência jurídica construída em",
  titleAccent: "duas décadas",
  titleTail: "de prática e ensino.",
  description:
    "Doutor em Processo Civil pela PUC/SP, autor de obras de referência e cofundador do MeuCurso. Atuação estratégica em Direito Civil e Processual Civil, com a mesma profundidade que leva à sala de aula.",
};

export const about = {
  kicker: "Sobre",
  title: "Quem é Darlan Barroso",
  lead:
    "Uma trajetória que une a técnica do tribunal à clareza da docência.",
  paragraphs: [
    "Doutor em Processo Civil pela PUC/SP. Professor em cursos de graduação, pós-graduação e preparatórios para Concursos Públicos e Exame de Ordem.",
    "Cofundador do MeuCurso Educacional. Conselheiro da OAB/SP, Presidente da Comissão de Ensino Jurídico da OAB/SP e membro da Comissão Nacional de Educação Jurídica do CFOAB.",
    "Autor e coordenador de obras jurídicas pelas Editoras Jus Podivm e Saraiva, com títulos adotados por estudantes e profissionais em todo o país.",
  ],
  credentials: [
    "Doutor em Processo Civil — PUC/SP",
    "Cofundador do MeuCurso Educacional",
    "Conselheiro da OAB/SP",
    "Presidente da Comissão de Ensino Jurídico — OAB/SP",
    "Membro da Comissão Nacional de Educação Jurídica — CFOAB",
    "Autor pelas Editoras Jus Podivm e Saraiva",
  ],
};

// Os números abaixo são marcadores — confirme/ajuste com o Darlan.
export const stats = [
  { value: "25", suffix: "+", label: "Anos de atuação", since: "desde 1999" },
  { value: "10", suffix: "+", label: "Obras jurídicas publicadas" },
  { value: "20", suffix: "mil+", label: "Alunos preparados" },
  { value: "15", suffix: "ª", label: "Edição do Vade Mecum" },
];

export const areas = [
  {
    title: "Direito Civil",
    description:
      "Contratos, responsabilidade civil, direito de família, sucessões e obrigações.",
    points: ["Contratos", "Responsabilidade civil", "Família e sucessões"],
  },
  {
    title: "Direito Processual Civil",
    description:
      "Atuação estratégica em litígios, recursos, execuções e tutelas de urgência.",
    points: ["Recursos", "Execuções", "Tutelas de urgência"],
  },
  {
    title: "Consultoria Jurídica",
    description:
      "Assessoria preventiva e pareceres jurídicos para pessoas físicas e jurídicas.",
    points: ["Pareceres", "Assessoria preventiva", "Pessoas físicas e jurídicas"],
  },
];

export type Book = {
  title: string;
  year: string;
  publisher: string;
  edition?: string;
  description?: string;
  // Adicione a capa real em /public/obras e referencie aqui (ex.: "/obras/vade-mecum.jpg")
  cover?: string;
  link?: string;
};

export const books: Book[] = [
  {
    title: "Vade Mecum OAB & Concursos",
    year: "2026",
    publisher: "Jus Podivm",
    description: "Legislação essencial, atualizada e organizada para a prova.",
    cover: "/obras/vade-mecum-oab.webp",
    link: "#contato",
  },
  {
    title: "Vade Mecum Civil e Empresarial",
    year: "2025",
    publisher: "Jus Podivm",
    edition: "15ª edição",
    description: "Referência consolidada para a prática civil e empresarial.",
    cover: "/obras/vade-mecum-civil-empresarial.webp",
    link: "#contato",
  },
  {
    title: "Prática Civil",
    year: "2024",
    publisher: "Jus Podivm",
    description: "Modelos e estratégias para a peça prática do Exame de Ordem.",
    cover: "/obras/pratica-civil.webp",
    link: "#contato",
  },
  {
    title: "Prática no Processo Civil",
    year: "2019",
    publisher: "Saraiva",
    edition: "9ª edição",
    description: "Do conhecimento à execução, com foco na atuação real.",
    cover: "/obras/pratica-processo-civil.webp",
    link: "#contato",
  },
];
