import { metadataFor } from "../../data/site";
import { Head } from "../../components/ui";
import { Timeline } from "../../components/interactive";
import { CTA } from "../../components/sections";
export const metadata = metadataFor(2);
export default function Page() {
  return (
    <>
      <Head id={2} />
      <section className="wrap split">
        <div>
          <small>Linha do tempo</small>
          <h2>Resfriando seu trajeto, seja ele qual for!</h2>
          <p>
            Nosso slogan fala de duas necessidades de quem pega a estrada. Na
            cabine, o ar-condicionado traz conforto. No baú, a refrigeração
            ajuda a conservar a carga.
          </p>
          <p>
            Fundação, primeiros anos e acervo histórico aguardam confirmação.
          </p>
        </div>
        <Timeline />
      </section>
      <CTA />
    </>
  );
}
