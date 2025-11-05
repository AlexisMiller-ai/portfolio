"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/sobre", label: "Sobre" },
    { href: "/experiencia-academica", label: "Acadêmico" },
    { href: "/experiencia-profissional", label: "Profissional" },
    { href: "/projetos", label: "Projetos" },
  ];

  return (
    <header className="topbar">
      <div className="container topbar-content">
        <h1 className="logo">Alexis Gonçalves</h1>
        <nav className="nav">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "active-link" : ""}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
