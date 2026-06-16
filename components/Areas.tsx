import { areas } from "@/lib/content";
import Reveal from "./Reveal";
import { Scale, Gavel, Shield, Check, ArrowUpRight } from "./icons";

const iconFor = [Scale, Gavel, Shield];

export default function Areas() {
  return (
    <section id="areas" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="kicker">Áreas de Atuação</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-serif text-3xl font-semibold leading-tight text-grad sm:text-5xl">
              Soluções jurídicas com{" "}
              <span className="accent">profundidade técnica</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-base leading-relaxed text-paper/60">
              Atuação concentrada onde a técnica faz diferença — do contrato à
              tutela de urgência, com a clareza de quem ensina o tema.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, i) => {
            const Icon = iconFor[i] ?? Scale;
            return (
              <Reveal key={area.title} delay={i * 100} as="article" className="h-full">
                <div className="glass glass-hover group flex h-full flex-col rounded-2xl p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-ink">
                    <Icon />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-paper">{area.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/60">
                    {area.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {area.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-paper/75">
                        <Check className="text-amber" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-amber transition-colors hover:text-amber-light"
                  >
                    Saiba mais
                    <ArrowUpRight />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
