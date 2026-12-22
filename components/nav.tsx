"use client";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { pages } from "../data/site";
import { Logo, Whats } from "./ui";
export default function Nav() {
  const path = usePathname(),
    [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap bar">
        <Logo />
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {pages.map(([url, label]) => (
            <Link
              key={url}
              href={"/" + url}
              onClick={() => set(false)}
              aria-current={path === "/" + url ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Whats />
      </div>
    </header>
  );
}
