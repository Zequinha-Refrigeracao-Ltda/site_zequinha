import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "./style.css";
import Link from "next/link";
import { company, pages, base, contact as c } from "../data/site";
import Nav from "../components/nav";
import { Logo, Whats, Channels } from "../components/ui";
export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": c.address ? "LocalBusiness" : "Organization",
    name: company,
    url: base,
    logo: base + "/marca/logo.svg",
    address: c.address || undefined,
    telephone: c.phone || undefined,
    email: c.email || undefined,
    sameAs: [c.instagram, c.facebook, c.market].filter(Boolean),
  };
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          Ir ao conteúdo
        </a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="dark">
          <div className="wrap">
            <div className="foot">
              <div>
                <Logo />
                <p>Refrigeração para transportes pesados e cargas.</p>
              </div>
              <div>
                {pages.map(([p, l]) => (
                  <Link href={"/" + p} key={p}>
                    {l}
                  </Link>
                ))}
              </div>
              <Channels />
            </div>
            <hr />© {company}. Todos os direitos reservados.{" "}
            {c.cnpj && "CNPJ " + c.cnpj}
          </div>
        </footer>
        <Whats floating />
      </body>
    </html>
  );
}
