import { metadataFor } from "../../data/site";
import { Head } from "../../components/ui";
import { Values, CTA } from "../../components/sections";
import { Years } from "../../components/interactive";
export const metadata = metadataFor(4);
export default function Page() {
  return (
    <>
      <Head id={4} title="Por que escolher a Zequinha Refrigeração?" />
      <section className="wrap split">
        <Years />
        <Values />
      </section>
      <section className="dark">
        <div className="wrap split">
          <div>
            <h2>Conforto na cabine</h2>
            <p>
              Para a instalação ou manutenção do ar-condicionado, informe o
              modelo do caminhão, da van ou do ônibus e o que você percebeu
              durante a viagem.
            </p>
          </div>
          <div>
            <h2>Cuidado com a carga</h2>
            <p>
              O que você transporta e qual é a temperatura necessária? Essas
              informações ajudam a orientar a conversa sobre a refrigeração do
              baú.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
