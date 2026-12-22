import { metadataFor, contact } from "../../data/site";
import { Head, Channels, Whats, Go } from "../../components/ui";
export const metadata = metadataFor(5);
export default function Page() {
  return (
    <>
      <Head id={5} title="Fale conosco" />
      <section id="canais" className="wrap split">
        <div>
          <small>Atendimento</small>
          <h2>O que você precisa?</h2>
          <p>
            Para consultar uma peça, tenha em mãos a referência ou uma foto da
            etiqueta. Para manutenção, informe o modelo do veículo e descreva o
            problema.
          </p>
          {contact.whatsapp ? (
            <Whats />
          ) : (
            <>
              <p>O número oficial de WhatsApp ainda não foi cadastrado.</p>
              <Go to="/estoque">Consultar catálogo</Go>
            </>
          )}
        </div>
        <Channels />
      </section>
    </>
  );
}
