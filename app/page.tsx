import { Snowflake, Truck, Wind, Wrench, ArrowDown } from "lucide-react";
import { Go } from "../components/ui";
import { CTA, Structure, Values } from "../components/sections";
import { Years } from "../components/interactive";
import Catalog from "../components/catalog";
import { metadataFor, intro } from "../data/site";
export const metadata = metadataFor(0);
export default function Home() {
  return (
    <>
      <section className="hero dark">
        <div className="wrap">
          <small>
            <Snowflake size={21} />
            Zequinha Refrigeração
          </small>
          <h1>
            Refrigerando seu
            <br />
            trajeto,{" "}
            <em>
              seja ele
              <br />
              qual for!
            </em>
          </h1>
          <p>
            Climatização e refrigeração para transportes pesados e cargas, da
            cabine ao baú.
          </p>
          <div className="actions">
            <Go to="/estoque">Conheça nosso estoque</Go>
            <Go to="/contato" outline>
              Fale conosco
            </Go>
          </div>
          <a href="#empresa" className="down" aria-label="Conheça a empresa">
            <ArrowDown size={19} />
          </a>
          <span className="credit">Imagem ilustrativa</span>
        </div>
      </section>
      <div className="strip wrap">
        <div>
          <Wind />
          Climatização de cabines
        </div>
        <div>
          <Truck />
          Refrigeração de cargas
        </div>
        <div>
          <Wrench />
          Instalação e manutenção
        </div>
      </div>
      <section id="empresa" className="pale">
        <div className="wrap split">
          <div>
            <small>Sobre nós</small>
            <h2>Ao lado de quem vive na estrada</h2>
            <p>{intro}</p>
            <Go to="/sobre">Conheça a Zequinha</Go>
          </div>
          <Years />
        </div>
      </section>
      <section className="wrap">
        <small>Catálogo</small>
        <h2>Destaques do estoque</h2>
        <Catalog highlights />
        <Go to="/estoque">Ver estoque completo</Go>
      </section>
      <section className="dark">
        <div className="wrap split">
          <div>
            <small>Nossa história</small>
            <h2>Três décadas de refrigeração</h2>
            <p>
              O selo de 30 anos celebra o caminho que percorremos com
              caminhoneiros, agricultores e transportadoras.
            </p>
            <Go to="/historia">Ver linha do tempo</Go>
          </div>
          <div
            className="seal"
            role="img"
            aria-label="Selo de 30 anos da Zequinha"
          />
        </div>
      </section>
      <section className="wrap split">
        <div>
          <small>Experiência</small>
          <h2>Por que escolher a Zequinha Refrigeração?</h2>
          <Go to="/experiencia">Nossos diferenciais</Go>
        </div>
        <Values />
      </section>
      <Structure />
      <CTA />
    </>
  );
}
