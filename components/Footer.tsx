import { nav, site } from "@/lib/content";
import { LinkedIn, Facebook, WhatsApp, Mail } from "./icons";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-white/10 py-14">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#inicio" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-amber/40 font-serif text-lg font-semibold text-amber">
                DB
              </span>
              <span className="font-serif text-lg text-paper">Darlan Barroso</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/45">
              Advogado, professor e autor de obras jurídicas. Direito Civil,
              Processual Civil e Consultoria.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {site.social.linkedin && (
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-amber/60 hover:text-amber"
                >
                  <LinkedIn />
                </a>
              )}
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-amber/60 hover:text-amber"
                >
                  <Facebook />
                </a>
              )}
              <a
                href={`https://wa.me/${site.whatsapp.link}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-amber/60 hover:text-amber"
              >
                <WhatsApp className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-paper/40">Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-paper/65 transition-colors hover:text-amber"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-paper/40">Contato</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-paper/65 transition-colors hover:text-amber"
                >
                  <WhatsApp className="h-4 w-4" />
                  {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-sm text-paper/65 transition-colors hover:text-amber"
                >
                  <Mail className="h-4 w-4" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hr-amber my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-paper/40 sm:flex-row">
          <p>© {year} Darlan Barroso — Todos os direitos reservados.</p>
          <p>
            Feito com técnica e cuidado · <span className="text-paper/55">São Paulo · SP</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
