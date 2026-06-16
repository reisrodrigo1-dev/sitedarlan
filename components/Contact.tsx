import { site } from "@/lib/content";
import Reveal from "./Reveal";
import { WhatsApp, Mail, Pin, ArrowUpRight } from "./icons";

export default function Contact() {
  const channels = [
    {
      icon: WhatsApp,
      label: "WhatsApp",
      value: site.whatsapp.display,
      href: `https://wa.me/${site.whatsapp.link}`,
      cta: "Conversar agora",
      external: true,
    },
    {
      icon: Mail,
      label: "E-mail",
      value: site.email,
      href: `mailto:${site.email}`,
      cta: "Enviar e-mail",
      external: false,
    },
    {
      icon: Pin,
      label: "Localização",
      value: site.location,
      href: "",
      cta: "",
      external: false,
    },
  ];

  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="glass overflow-hidden rounded-[2rem] px-7 py-14 sm:px-14 sm:py-20">
          {/* Brilho */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(232,163,61,0.2), transparent 70%)" }}
            aria-hidden
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="kicker justify-center before:hidden">Contato</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-grad sm:text-5xl">
                Vamos conversar sobre o seu <span className="accent">caso</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-base leading-relaxed text-paper/60">
                Atendimento direto e estratégico. Envie sua mensagem e retornarei
                o mais breve possível.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <a
                href={`https://wa.me/${site.whatsapp.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow mt-9"
              >
                <WhatsApp className="h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Reveal>
          </div>

          <div className="relative mt-14 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {channels.map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <div className="glass glass-hover flex h-full min-w-0 flex-col rounded-2xl p-6 text-left">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber/10 text-amber">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-xs uppercase tracking-[0.18em] text-paper/40">
                    {c.label}
                  </p>
                  <p className="mt-1 break-words font-serif text-base text-paper sm:text-lg">
                    {c.value}
                  </p>
                  {c.cta && (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-amber">
                      {c.cta}
                      <ArrowUpRight />
                    </span>
                  )}
                </div>
              );

              return (
                <Reveal key={c.label} delay={i * 100} className="h-full">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="block h-full"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
