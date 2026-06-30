export type ModuleItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const modules: ModuleItem[] = [
  {
    id: "tributario",
    title: "Tributário",
    description:
      "Controle total das receitas facilitando a fiscalização e otimizando o atendimento aos contribuintes.",
    icon: "coins",
  },
  {
    id: "nfe",
    title: "Nota Fiscal Eletrônica",
    description:
      "Facilita a emissão pelo contribuinte, tornando a fiscalização e o incremento da arrecadação mais eficiente.",
    icon: "receipt",
  },
  {
    id: "financeiro",
    title: "Financeiro",
    description:
      "Controle orçamentário e contábil de forma ágil e confiável, principalmente no que tange as prestações de contas para os órgãos fiscalizadores.",
    icon: "chart",
  },
  {
    id: "rh",
    title: "RH",
    description:
      "Toda legislação vigente e parametrizável em uma única área integrada.",
    icon: "users",
  },
  {
    id: "patrimonial",
    title: "Patrimonial",
    description:
      "Workflow completo desde o módulo de compras, licitações, almoxarifado, patrimônio, veículos e ouvidoria.",
    icon: "building",
  },
  {
    id: "educacao",
    title: "Educação",
    description:
      "Controle total da secretaria e das escolas, incluindo ambiente virtual de avaliação, matrícula on line e portal do aluno.",
    icon: "book",
  },
  {
    id: "saude",
    title: "Saúde",
    description:
      "Controle total das unidades de saúde e integrações com programas de governo.",
    icon: "health",
  },
  {
    id: "assistencia",
    title: "Assistência Social",
    description:
      "Acolhendo as demandas da secretaria e integrações com programas de governo.",
    icon: "heart",
  },
  {
    id: "bimachine",
    title: "BIMACHINE",
    description:
      "Transformação de dados em direcionamentos de todas as áreas da administração, facilitando a tomada de decisões.",
    icon: "analytics",
  },
  {
    id: "geo",
    title: "Geoprocessamento",
    description:
      "Integrado ao cadastro técnico municipal, o aplicativo proporciona fiscalização analítica para o incremento de arrecadação.",
    icon: "map",
  },
  {
    id: "portais",
    title: "Portais",
    description:
      "Acessos intuitivos ao contribuinte facilitando todos os tipos de microserviços ao cidadão.",
    icon: "portal",
  },
];

export const methodology = [
  {
    title: "Metodologia eficaz",
    description:
      "A Libre trabalha com a metodologia Agile Scrum, onde através de seus colaboradores extremamente capacitados, emprega as melhores práticas do mercado em todos os seus processos!",
  },
  {
    title: "Desenvolvimento",
    description:
      "Realizamos as atividades de melhorias contínuas de ordem legal e de ordem tecnológica, de acordo com as necessidades do cliente.",
  },
  {
    title: "Migração",
    description:
      "Todos os dados legados são convertidos para um banco de dados único, sem redundância de informações.",
  },
  {
    title: "Treinamento",
    description:
      "Capacitamos com excelência todos os servidores de acordo com os perfis determinados pela a administração. Cada um no seu devido ritmo.",
  },
  {
    title: "Suporte",
    description:
      "Orientamos de forma remota ou presencial sempre que preciso, documentando e gerando conteúdo para minimizar os problemas. Proatividade é tudo!",
  },
  {
    title: "Manutenção",
    description:
      "Diariamente estamos monitorando os problemas e a evolução tecnológica e legal, prestando manutenção contínua.",
  },
  {
    title: "Consultoria",
    description:
      "Dispomos de um time com alta capacidade técnica disponível para auxilar toda a administração.",
  },
];

export const offices = [
  {
    region: "Rio Grande do Sul",
    address:
      "Praça XV de Novembro, 66, sala 406 Centro Histórico – Cep: 90.020-080 Porto Alegre",
  },
  {
    region: "Rio de Janeiro",
    address:
      "Rua Luiz Alberto Ramos Machado (antiga Rua K), 140 – Lote 5 – Quadra K Centro – Cep: 24901-060 Maricá",
  },
  {
    region: "Bahia",
    address:
      "Rua Manuel Fernandes de Almeida, 154, Sala 02 Centro – Cep: 45.810-000 Porto Seguro",
  },
];
