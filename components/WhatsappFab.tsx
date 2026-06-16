"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { WhatsApp } from "./icons";

export default function WhatsappFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${site.whatsapp.link}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-amber text-ink shadow-lg transition-all duration-300 hover:bg-amber-light ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ boxShadow: "0 10px 30px -6px rgba(232,163,61,0.6)" }}
    >
      <WhatsApp className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber/40" />
    </a>
  );
}
