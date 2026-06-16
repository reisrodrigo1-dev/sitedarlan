import { about } from "@/lib/content";
import Reveal from "./Reveal";
import { Check } from "./icons";

export default function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <span className="kicker">{about.kicker}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-serif text-3xl font-semibold leading-tight text-grad sm:text-5xl">
              {about.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 font-accent text-xl italic text-amber-light sm:text-2xl">
              {about.lead}
            </p>
          </Reveal>

          <div className="mt-8 space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={200 + i * 80}>
                <p className="text-base leading-relaxed text-paper/65">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Coluna de credenciais */}
        <Reveal delay={200} className="lg:pt-16">
          <div className="glass rounded-3xl p-8 sm:p-10">
            <p className="font-serif text-xl text-paper">Formação & Atuação</p>
            <div className="hr-amber my-6" />
            <ul className="space-y-4">
              {about.credentials.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber/15 text-amber">
                    <Check />
                  </span>
                  <span className="text-sm leading-relaxed text-paper/80">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
