"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { Menu, Close, WhatsApp } from "./icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Início">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-amber/40 font-serif text-lg font-semibold text-amber transition-colors group-hover:bg-amber group-hover:text-ink">
            DB
          </span>
          <span className="hidden font-serif text-lg tracking-tight text-paper sm:block">
            Darlan Barroso
          </span>
        </a>

        {/* Links desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative text-sm font-medium text-paper/70 transition-colors hover:text-paper after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-amber after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${site.whatsapp.link}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow hidden !px-5 !py-2.5 md:inline-flex"
          >
            <WhatsApp className="h-4 w-4" />
            Fale comigo
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[26rem]" : "max-h-0"
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-4">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base text-paper/80 transition-colors hover:bg-white/5 hover:text-paper"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="px-4 pt-3">
            <a
              href={`https://wa.me/${site.whatsapp.link}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-glow w-full"
            >
              <WhatsApp className="h-4 w-4" />
              Fale comigo
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
