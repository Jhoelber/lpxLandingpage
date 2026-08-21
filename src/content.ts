export type NumberedItem = {
  number: string;
  title: string;
  body: string;
};

export const problems: NumberedItem[] = [
  {
    number: "01",
    title: "Orientações repetitivas",
    body: "Informações simples deixam de depender exclusivamente do atendimento no balcão.",
  },
  {
    number: "02",
    title: "Serviços espalhados",
    body: "Portais, documentos e sistemas podem ser organizados em uma única interface.",
  },
  {
    number: "03",
    title: "Dependência de atendimento",
    body: "O cidadão conclui sozinho aquilo que não exige intervenção humana.",
  },
];

export const pillars: NumberedItem[] = [
  {
    number: "01 / Hardware",
    title: "Totem preparado para operação pública",
    body: "Estrutura física desenvolvida para pontos de atendimento, recepções e ambientes institucionais.",
  },
  {
    number: "02 / Software",
    title: "Experiência criada para cada instituição",
    body: "Menus, serviços, documentos, atalhos e fluxos organizados conforme a realidade de cada projeto.",
  },
  {
    number: "03 / Gestão",
    title: "Operação e atualização remotas",
    body: "A equipe responsável administra a experiência dos equipamentos sem depender de alterações presenciais a cada ajuste.",
  },
];

export const workflow: NumberedItem[] = [
  {
    number: "01",
    title: "O cidadão encontra o serviço",
    body: "Categorias e ações claras substituem a procura por vários canais diferentes.",
  },
  {
    number: "02",
    title: "A plataforma direciona o fluxo",
    body: "Sistemas, portais, documentos, orientações e aplicações são organizados no mesmo ponto.",
  },
  {
    number: "03",
    title: "O atendimento é concluído ou encaminhado",
    body: "Quando possível, o cidadão finaliza sozinho. Quando precisa de apoio humano, chega ao setor mais orientado.",
  },
];

export const softwareExperiences = [
  "SINE",
  "Sala do Empreendedor",
  "Arrecadação",
  "Aplicações institucionais",
  "Projetos personalizados",
];

export const managementFeatures = [
  "Atualização de atalhos",
  "Organização das aplicações",
  "Atualização de conteúdos",
  "Configuração por equipamento",
  "Acompanhamento da operação",
  "Gerenciamento centralizado",
  "Personalização por instituição",
];

export const operationalFeatures = [
  {
    title: "Interface personalizada",
    body: "Menus, fluxos e identidade adaptados ao projeto.",
  },
  {
    title: "Serviços digitais centralizados",
    body: "Portais, sistemas, documentos e orientações em um único ponto.",
  },
  {
    title: "Gestão remota",
    body: "Atualizações realizadas sem intervenção física constante.",
  },
  {
    title: "Modo kiosk",
    body: "Navegação controlada e adequada ao uso público.",
  },
  {
    title: "Impressão",
    body: "Geração de documentos e comprovantes quando o fluxo exigir.",
  },
  {
    title: "Estrutura modular",
    body: "Equipamentos e recursos adaptáveis à necessidade do projeto.",
  },
];

export const audiences = [
  "Prefeituras",
  "Secretarias municipais",
  "SINE",
  "Salas do Empreendedor",
  "Arrecadação",
  "Recepções institucionais",
  "Pontos de atendimento ao cidadão",
];

export const implementationSteps: NumberedItem[] = [
  {
    number: "01",
    title: "Diagnóstico",
    body: "Entendimento do setor, dos serviços e do fluxo de atendimento.",
  },
  {
    number: "02",
    title: "Personalização",
    body: "Definição do equipamento, das aplicações e da experiência.",
  },
  {
    number: "03",
    title: "Implantação",
    body: "Configuração e instalação da solução no ponto de atendimento.",
  },
  {
    number: "04",
    title: "Operação",
    body: "Suporte, gerenciamento e evolução contínua do projeto.",
  },
];
