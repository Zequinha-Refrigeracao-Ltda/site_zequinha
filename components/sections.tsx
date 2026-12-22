import { Go, Whats } from "./ui";
import { Gallery } from "./interactive";
import { principles } from "../data/site";
export function Values() {
  return (
    <div>
      {principles.map(([k, v], i) => (
        <article key={k}>
          <small>0{i + 1}</small>
          <div>
            <h3>{k}</h3>
            <p>{v}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Structure() {
  return (
    <section className="wrap">
      <small>Universo Zequinha</small>
      <h2>Nossa marca e estrutura</h2>
      <Gallery />
    </section>
  );
}
export function CTA() {
  return (
    <section className="pale">
      <div className="wrap split">
        <h2>Precisa de uma peça ou de manutenção?</h2>
        <div className="actions">
          <Go to="/contato">Fale conosco</Go>
          <Whats />
        </div>
      </div>
    </section>
  );
}
