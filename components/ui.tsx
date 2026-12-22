import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company, contact as c, pages } from "../data/site";
export function Logo() {
  return (
    <Link href="/" className="logo">
      <Image
        src="/marca/logo.svg"
        width={196}
        height={36}
        alt={company}
        unoptimized
      />
    </Link>
  );
}
export function Go({
  to,
  children,
  outline = false,
}: {
  to: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link className={"btn " + (outline ? "outline" : "")} href={to}>
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
export function Whats({
  floating = false,
  item = "atendimento.",
}: {
  floating?: boolean;
  item?: string;
}) {
  const number = c.whatsapp.replace(/\D/g, ""),
    label = number
      ? "Conversar pelo WhatsApp"
      : "WhatsApp pendente de cadastro. Ver contatos";
  return (
    <a
      className={floating ? "float" : "btn whats"}
      aria-label={label}
      title={label}
      href={
        number
          ? "https://wa.me/" +
            number +
            "?text=" +
            encodeURIComponent(c.message + item)
          : "/contato#canais"
      }
    >
      <svg
        aria-hidden
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M1 23l1.6-5.7A10.9 10.9 0 1 1 7 21.5zm6.3-3.5a9 9 0 1 0-2.7-2.6l-1 3.5zM8 6.8q1-.4 1.4.5l1 2.3q.2.4-.9 1.7 1.1 2.2 3.8 3.3l1.2-1.4q.3-.3 2.9 1 .6.3.1 1.7-1.2 2.2-4.6.9-4-1.5-6-5.5Q5.5 8.6 8 6.8"
        />
      </svg>
      {!floating &&
        (item === "atendimento." ? "WhatsApp" : "Consultar pelo WhatsApp")}
    </a>
  );
}
export function Head({ id, title }: { id: number; title?: string }) {
  return (
    <section className="dark banner">
      <div className="wrap">
        <small>{company}</small>
        <h1>{title || pages[id][1]}</h1>
        <p>{pages[id][2]}</p>
      </div>
    </section>
  );
}
export function Channels() {
  const rows = [
    [
      "WhatsApp",
      c.whatsapp,
      "https://wa.me/" +
        c.whatsapp.replace(/\D/g, "") +
        "?text=" +
        encodeURIComponent(c.message + "atendimento."),
    ],
    ["Telefone", c.phone, "tel:" + c.phone],
    ["E-mail", c.email, "mailto:" + c.email],
    [
      "Endereço",
      c.address,
      "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(c.address),
    ],
    ["Horário", c.hours],
    ["Instagram", c.instagram, c.instagram],
    ["Facebook", c.facebook, c.facebook],
    ["Mercado Livre", c.market, c.market],
  ];
  return (
    <dl>
      {rows.map(([k, v, h]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            {v && h ? (
              <a href={h} target="_blank" rel="noopener noreferrer">
                {v}
                <ArrowUpRight size={16} />
              </a>
            ) : (
              v || "A confirmar"
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
