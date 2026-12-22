import { metadataFor, identity, intro } from "../../data/site";
import { Head } from "../../components/ui";
import { CTA, Structure } from "../../components/sections";
export const metadata = metadataFor(3);
export default function Page() {
  return (
    <>
      <Head id={3} />
      <section className="wrap split">
        <div>
          <small>Quem somos</small>
          <h2>Da cabine à carga</h2>
          <p>{intro}</p>
          <p>
            Nosso propósito é ajudar quem transporta pessoas e mercadorias a
            manter a temperatura adequada ao longo da viagem. Uma conversa
            simples, amigável e transparente faz parte desse cuidado.
          </p>
        </div>
        <dl>
          {Object.entries(identity).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v || "Apresentação oficial pendente"}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Structure />
      <CTA />
    </>
  );
}
