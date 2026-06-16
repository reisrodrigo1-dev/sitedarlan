import Image from "next/image";
import { books, site, type Book } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, ArrowRight } from "./icons";

function BookCover({ book }: { book: Book }) {
  if (book.cover) {
    return (
      <div className="relative flex h-full items-center justify-center bg-gradient-to-b from-ink-soft to-[#15110b] p-5">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(circle at 50% 25%, rgba(232,163,61,0.14), transparent 65%)" }}
          aria-hidden
        />
        <Image
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          width={400}
          height={520}
          className="relative h-full w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </div>
    );
  }

  // Capa-placeholder desenhada — substitua definindo `cover` em lib/content.ts
  return (
    <div className="relative flex h-full flex-col justify-between bg-gradient-to-b from-ink-soft to-[#15110b] p-5">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(232,163,61,0.14), transparent 65%)" }}
      />
      <div className="relative">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber/80">
          {book.publisher}
        </span>
      </div>
      <div className="relative">
        <p className="font-serif text-lg leading-snug text-paper">{book.title}</p>
        {book.edition && (
          <p className="mt-1 text-xs text-amber-light">{book.edition}</p>
        )}
      </div>
      <div className="relative flex items-end justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-amber/30 font-serif text-xs text-amber">
          DB
        </span>
        <span className="font-serif text-sm text-paper/50">{book.year}</span>
      </div>
      {/* Lombada */}
      <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-amber/70 to-amber-deep/60" />
    </div>
  );
}

export default function Books() {
  return (
    <section id="obras" className="relative py-24 sm:py-32">
      {/* Faixa de fundo sutil */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px hr-amber" />
      </div>

      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="kicker">Obras</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 font-serif text-3xl font-semibold leading-tight text-grad sm:text-5xl">
                Livros que viram <span className="accent">referência</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-base leading-relaxed text-paper/60">
                Obras adotadas por estudantes e profissionais em todo o país,
                publicadas pelas Editoras Jus Podivm e Saraiva.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {books.map((book, i) => (
            <Reveal key={book.title} delay={i * 90} as="article" className="h-full">
              <div className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="aspect-[3/4] overflow-hidden">
                  <BookCover book={book} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-lg leading-snug text-paper">{book.title}</h3>
                  <p className="mt-1.5 text-xs text-paper/45">
                    {book.publisher} · {book.year}
                    {book.edition ? ` · ${book.edition}` : ""}
                  </p>
                  {book.description && (
                    <p className="mt-3 text-sm leading-relaxed text-paper/60">
                      {book.description}
                    </p>
                  )}
                  <a
                    href={book.link ?? "#contato"}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-amber transition-colors hover:text-amber-light"
                  >
                    Adquirir obra
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12 flex justify-center">
          <a
            href={`https://wa.me/${site.whatsapp.link}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Ver todas as obras
            <ArrowRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
