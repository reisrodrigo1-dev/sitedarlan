import Image from "next/image";
import { hero, site } from "@/lib/content";
import Reveal from "./Reveal";
import { Book, WhatsApp } from "./icons";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Brilho decorativo de fundo */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(232,163,61,0.18), transparent 70%)" }}
        aria-hidden
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Coluna de texto */}
        <div>
          <Reveal>
            <span className="kicker">{hero.kicker}</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-grad sm:text-6xl">
              {hero.titleLead}{" "}
              <span className="accent text-4xl sm:text-6xl">{hero.titleAccent}</span>{" "}
              {hero.titleTail}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/60 sm:text-lg">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/${site.whatsapp.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow"
              >
                <WhatsApp className="h-4 w-4" />
                Entre em contato
              </a>
              <a href="#obras" className="btn-ghost">
                <Book className="h-4 w-4" />
                Conhecer as obras
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/45">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Doutor pela PUC/SP
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Cofundador do MeuCurso
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Conselheiro da OAB/SP
              </span>
            </div>
          </Reveal>
        </div>

        {/* Coluna do retrato */}
        <Reveal delay={200} className="relative mx-auto w-full max-w-sm">
          <div className="relative">
            {/* Moldura com gradiente dourado */}
            <div
              className="rounded-[2rem] p-[1.5px]"
              style={{ background: "linear-gradient(160deg, rgba(232,163,61,0.7), rgba(232,163,61,0.05) 55%, rgba(192,127,30,0.4))" }}
            >
              {/* Retrato (fundo já recortado). Para trocar a foto: substitua /public/darlan.webp */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.9rem] bg-gradient-to-b from-ink-soft to-ink">
                <div
                  className="absolute inset-0"
                  style={{ background: "radial-gradient(circle at 50% 28%, rgba(232,163,61,0.22), transparent 60%)" }}
                  aria-hidden
                />
                <Image
                  src="/darlan.webp"
                  alt="Darlan Barroso, advogado e professor"
                  width={880}
                  height={1652}
                  priority
                  sizes="(max-width: 1024px) 24rem, 28rem"
                  className="relative h-full w-full object-contain object-bottom"
                />
                {/* Vinheta inferior para fundir a base no cartão */}
                <div
                  className="absolute inset-x-0 bottom-0 h-24"
                  style={{ background: "linear-gradient(to top, rgba(7,6,8,0.95), transparent)" }}
                  aria-hidden
                />
              </div>
            </div>

            {/* Cartões flutuantes */}
            <div className="glass animate-float absolute -left-5 top-10 hidden rounded-xl px-4 py-3 sm:block">
              <p className="font-serif text-lg text-amber">Jus Podivm</p>
              <p className="text-[11px] uppercase tracking-wider text-paper/45">Editora · Autor</p>
            </div>
            <div
              className="glass animate-float absolute -right-4 bottom-12 hidden rounded-xl px-4 py-3 sm:block"
              style={{ animationDelay: "1.5s" }}
            >
              <p className="font-serif text-lg text-amber">25+ anos</p>
              <p className="text-[11px] uppercase tracking-wider text-paper/45">de atuação</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
