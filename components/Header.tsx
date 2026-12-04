"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { LOGIN_URL, SHOW_PRICING } from "@/lib/site";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/funzionalita", label: "Funzionalità" },
  { href: "/prezzi", label: "Prezzi" },
  { href: "/cambia-gestionale", label: "Cambia gestionale" },
  { href: "/contatti", label: "Contatti" },
].filter((l) => SHOW_PRICING || l.href !== "/prezzi");

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition hover:text-ink ${
                pathname === l.href ? "text-ink font-medium" : "text-muted"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={LOGIN_URL}
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-line transition hover:ring-ink"
          >
            Accedi
          </a>
          <Link
            href="/contatti"
            className="rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-lime-600"
          >
            Richiedi una demo →
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full lg:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-lg"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={LOGIN_URL}
            className="mt-6 block rounded-full py-3 text-center font-semibold text-ink ring-1 ring-line"
          >
            Accedi al gestionale
          </a>
          <Link
            href="/contatti"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-full bg-lime py-3 text-center font-semibold text-ink"
          >
            Richiedi una demo
          </Link>
        </nav>
      )}
    </header>
  );
}
