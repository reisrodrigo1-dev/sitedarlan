import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Areas from "@/components/Areas";
import Books from "@/components/Books";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";
import { site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: "+5511913082946",
  jobTitle: "Advogado, Professor e Autor de Obras Jurídicas",
  areaServed: "Brasil",
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  knowsAbout: [
    "Direito Civil",
    "Direito Processual Civil",
    "Consultoria Jurídica",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Pontifícia Universidade Católica de São Paulo (PUC/SP)",
  },
  sameAs: [site.social.linkedin, site.social.facebook, site.social.meucurso].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Areas />
        <Books />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
