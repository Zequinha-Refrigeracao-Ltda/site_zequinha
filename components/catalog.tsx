"use client";
import { useState } from "react";
import Image from "next/image";
import { ImageIcon, ArrowUpRight } from "lucide-react";
import { products, Product } from "../data/products";
import { Whats } from "./ui";
import { Modal } from "./interactive";
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
function Action({ p }: { p: Product }) {
  return p.url ? (
    <a className="btn" target="_blank" rel="noopener noreferrer" href={p.url}>
      Ver no Mercado Livre <ArrowUpRight size={17} />
    </a>
  ) : (
    <Whats item={p.name + " " + p.model} />
  );
}
function Photo({ p }: { p: Product }) {
  return p.photos.length ? (
    <Image width={500} height={320} src={p.photos[0]} alt={p.name} />
  ) : (
    <div className="placeholder">
      <ImageIcon />
      Foto pendente
    </div>
  );
}
export default function Catalog({
  highlights = false,
}: {
  highlights?: boolean;
}) {
  const [term, search] = useState(""),
    [category, filter] = useState(""),
    [status, set] = useState(""),
    [sort, order] = useState(""),
    [current, show] = useState<Product | null>(null);
  const items = products
    .filter(
      (p) =>
        (!highlights || p.featured) &&
        normalize(p.name).includes(normalize(term.trim())) &&
        (!category || p.category === category) &&
        (!status || p.status === status),
    )
    .sort((a, b) =>
      sort === "az"
        ? a.name.localeCompare(b.name, "pt-BR")
        : sort === "price"
          ? (a.price ?? Infinity) - (b.price ?? Infinity)
          : Number(b.featured) - Number(a.featured),
    );
  return (
    <>
      {products.some((p) => p.demo) && (
        <p>
          Itens de exemplo para demonstrar o catálogo. Estoque real pendente de
          cadastro.
        </p>
      )}
      {!highlights && (
        <div className="filters">
          <input
            aria-label="Buscar por nome"
            type="search"
            placeholder="Buscar por nome"
            value={term}
            onChange={(e) => search(e.target.value)}
          />
          <select
            aria-label="Categoria"
            value={category}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="">Todas as categorias</option>
            {Array.from(new Set(products.map((p) => p.category))).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            aria-label="Disponibilidade"
            value={status}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">Disponibilidade</option>
            <option>Disponível</option>
            <option>Indisponível</option>
            <option>Sob consulta</option>
          </select>
          <select
            aria-label="Ordenação"
            value={sort}
            onChange={(e) => order(e.target.value)}
          >
            <option value="">Destaques</option>
            <option value="az">Nome A–Z</option>
            <option value="price">Menor preço</option>
          </select>
        </div>
      )}
      <div role="status">
        {!items.length
          ? "Nenhum produto encontrado."
          : !highlights && items.length + " resultado(s)"}
      </div>
      <div className="grid">
        {items.slice(0, highlights ? 3 : undefined).map((p) => (
          <div key={p.id}>
            <Photo p={p} />
            <small>
              {p.demo ? "Exemplo · " : ""}
              {p.featured ? "Destaque · " : ""}
              {p.category}
            </small>
            <h3>{p.name}</h3>
            <p>
              {p.status}{" "}
              {p.price != null &&
                p.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
            </p>
            <button className="details" onClick={() => show(p)}>
              Ver detalhes
            </button>
            <Action p={p} />
          </div>
        ))}
      </div>
      {current && (
        <Modal title={current.name} close={() => show(null)}>
          <h2>{current.name}</h2>
          {current.photos.map((url) => (
            <Image
              className="large"
              key={url}
              src={url}
              width={520}
              height={320}
              alt={current.name}
            />
          ))}
          <p>
            {current.id} · {current.category} · {current.status}
          </p>
          <strong>
            {current.brand} {current.model}
          </strong>
          <p>{current.description}</p>
          {Object.entries(current.specs).map(([k, v]) => (
            <p key={k}>
              {k} — {v}
            </p>
          ))}
          <Action p={current} />
        </Modal>
      )}
    </>
  );
}
