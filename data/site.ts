export const pages = [
  [
    "",
    "Início",
    "Refrigeração para transportes pesados e cargas. Instalação e manutenção de ar-condicionado em caminhões, vans e ônibus.",
  ],
  [
    "estoque",
    "Estoque",
    "Consulte peças para refrigeração e confira os anúncios da Zequinha no Mercado Livre.",
  ],
  [
    "historia",
    "Nossa História",
    "Conheça o marco de 30 anos da Zequinha Refrigeração e a história por trás da marca.",
  ],
  [
    "sobre",
    "Sobre Nós",
    "Conheça a equipe e os princípios que orientam o atendimento a caminhoneiros, agricultores e transportadoras.",
  ],
  [
    "experiencia",
    "Experiência",
    "Veja como a Zequinha cuida da climatização da cabine e da refrigeração de cargas.",
  ],
  [
    "contato",
    "Contato",
    "Fale com a Zequinha sobre peças, instalação ou manutenção para o seu veículo.",
  ],
];
export const company = "Zequinha Refrigeração";
export const base = process.env.SITE_URL || "http://localhost:3000";
export const contact = {
  whatsapp: "",
  message: "Olá, Zequinha! Gostaria de saber mais sobre ",
  phone: "",
  email: "",
  address: "",
  hours: "",
  instagram: "",
  facebook: "",
  market: "",
  cnpj: "",
};
export const intro =
  "A Zequinha Refrigeração trabalha com instalação e manutenção de ar-condicionado em caminhões, vans e ônibus e com refrigeração de cargas.";
export const principles = [
  [
    "Transparência",
    "Uma conversa direta sobre o que o veículo precisa, em linguagem simples.",
  ],
  [
    "Agilidade",
    "Para quem vive na estrada, tempo parado faz diferença. Por isso, agilidade é uma prioridade no atendimento.",
  ],
  [
    "Segurança",
    "O cuidado com a temperatura acompanha todo o trajeto, do conforto de quem dirige à conservação da carga.",
  ],
];
export const identity = {
  Missão: "",
  Visão: "",
  Valores: "",
  Equipe: "",
  Estrutura: "",
};
export const milestones = [
  {
    date: "30 anos",
    title: "Três décadas na estrada",
    text: "O selo comemorativo da Zequinha registra três décadas de atuação em refrigeração para transportes pesados e cargas.",
    photo: "/marca/19.webp",
  },
];
export const gallery = [
  ["Fachada", ""],
  ["Ambiente interno", ""],
  ["Estoque", ""],
  ["Equipe", ""],
  ["Outdoor · projeto de marca", "/marca/14.webp"],
  ["Boné · projeto de marca", "/marca/15.webp"],
  ["Camiseta · projeto de marca", "/marca/16.webp"],
];
export function metadataFor(i: number) {
  const [path, name, desc] = pages[i],
    title =
      (i ? name : "Refrigeração para transportes pesados e cargas") +
      " | " +
      company,
    url = base + "/" + path,
    description =
      desc + (contact.address ? " Atendimento em " + contact.address : "");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: "pt_BR",
      images: [base + "/empresa/estrada.webp"],
    },
  };
}
