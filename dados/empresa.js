const contact = {
  get whatsapp() { return "55" + this.phone.replace(/\D/g, ""); },
  message: "Olá, Zequinha! Gostaria de saber mais sobre ",
  phone: "(49) 3324-3428",
  address: "Av. Leopoldo Sander, 550 - Eldorado, Chapecó - SC, 89810-168",
  hours: "Segunda a sexta: 07:56–12:00 e 13:30–17:50\nSábados, domingos e feriados: fechado.",
  instagram: "https://www.instagram.com/zequinha.refrigeracao/",
  googleRating: "4,7",
  googleReviews: 79,
  market: "",
  cnpj: "00.079.229/0001-63",
};
const intro =
  "A Zequinha Refrigeração trabalha com instalação e manutenção de ar-condicionado em caminhões, vans e ônibus e com refrigeração de cargas.";
const identity = {
  "Missão": "Garantir a temperatura adequada em caminhões e ônibus, oferecendo soluções em refrigeração e ar-condicionado, com uma equipe preparada para atuar com eficiência e confiança.",
  "Visão": "Ser reconhecida na Região Sul do país até 2030 como a escolha mais confiável em serviços de refrigeração e ar-condicionado, destacando-se pela excelência no atendimento, pela qualidade, eficiência e oferta de soluções inteligentes.",
  "Propósito": "Honrar DEUS. Cuidar da FAMÍLIA. Prosperar no TRABALHO."
};
// Nome, definição e aplicação no dia a dia.
const principles = [
  [
    "Confiança",
    "Construir relações duradouras, cumprindo o que foi prometido e transmitindo segurança em cada entrega.",
    "Confiança é cumprir o combinado."
  ],
  [
    "Integridade",
    "Agir com base em princípios éticos, respeito e responsabilidade em todas as situações.",
    "Integridade é fazer o certo mesmo quando ninguém está olhando."
  ],
  [
    "Honestidade",
    "Apresentar diagnósticos e serviços transparentes, recomendar o que é necessário e sugerir melhorias eficientes.",
    "Honestidade é não vender um serviço desnecessário."
  ],
  [
    "Competência",
    "Ter uma equipe técnica qualificada para realizar diagnósticos e entregar soluções com eficiência.",
    "Competência é buscar conhecimento e entregar soluções."
  ],
  [
    "Qualidade",
    "Executar e conferir cada serviço com cuidado, buscando segurança e confiabilidade.",
    "Qualidade é não deixar um serviço sair sem conferência."
  ],
  [
    "Inovação",
    "Aprimorar os processos com aprendizado contínuo e tecnologias atualizadas.",
    "Inovação é estar disposto a aprender e melhorar."
  ]
];
const gallery = [
  ["Fachada", ""],
  ["Ambiente interno", ""],
  ["Estoque", ""],
  ["Equipe", ""],
];
