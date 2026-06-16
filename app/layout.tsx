import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
  style: "italic",
});

export const viewport: Viewport = {
  themeColor: "#070608",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Advogado, Professor e Autor de Obras Jurídicas`,
    template: `%s — ${site.name}`,
  },
  description:
    "Doutor em Processo Civil pela PUC/SP, cofundador do MeuCurso e autor de obras de referência. Atuação em Direito Civil, Processual Civil e Consultoria Jurídica em São Paulo.",
  keywords: [
    "Darlan Barroso",
    "advogado",
    "Direito Civil",
    "Processo Civil",
    "OAB",
    "concursos públicos",
    "Exame de Ordem",
    "PUC/SP",
    "MeuCurso",
    "São Paulo",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Advogado, Professor e Autor de Obras Jurídicas`,
    description:
      "Atuação estratégica em Direito Civil e Processual Civil, com a profundidade de quem ensina e escreve sobre o tema.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Advogado e Professor`,
    description:
      "Direito Civil, Processo Civil e Consultoria Jurídica. Doutor pela PUC/SP e autor de obras de referência.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
