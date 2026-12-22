export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  model: string;
  photos: string[];
  description: string;
  specs: Record<string, string>;
  price?: number;
  status: "Disponível" | "Indisponível" | "Sob consulta";
  url: string;
  featured: boolean;
  demo?: boolean;
};
const sample = {
  brand: "",
  model: "",
  photos: [],
  description:
    "Ficha de exemplo. Imagem, especificações e disponibilidade aguardam confirmação.",
  specs: {},
  status: "Sob consulta",
  url: "",
  featured: true,
  demo: true,
} as const;
export const products: Product[] = [
  "Compressor",
  "Condensador",
  "Filtro de cabine",
  "Evaporador",
].map((name, i) => ({
  ...sample,
  photos: [],
  name,
  id: "ex-" + i,
  category: i === 2 ? "Filtros" : "Climatização",
  featured: i < 3,
}));
