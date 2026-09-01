"use client";

import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function Approach() {
  return (
    <section className="section-padding bg-cream">
      <Reveal className="mx-auto max-w-4xl rounded-softer bg-sand px-8 py-14 text-center shadow-card md:px-16 md:py-20">
        <p className="eyebrow">Como eu trabalho</p>
        <h2 className="heading-display mx-auto max-w-2xl text-balance">
          Prática baseada em evidências, cuidado baseado em você
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
          Cada processo terapêutico é construído com metas claras e acompanhamento
          do seu progresso — sem perder o essencial: um espaço seguro, empático e
          sem julgamentos. Uso ferramentas validadas cientificamente para te ajudar
          a chegar, com mais clareza, aonde você precisa ir.
        </p>
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.agendar)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8"
        >
          Agendar Consulta
        </a>
      </Reveal>
    </section>
  );
}
