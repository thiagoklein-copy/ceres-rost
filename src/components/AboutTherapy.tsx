"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function AboutTherapy() {
  return (
    <section className="section-padding bg-cream" id="sobre-terapia">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="absolute -left-4 top-10 h-[70%] w-[70%] rounded-full bg-[#D4A48A]/35"
            aria-hidden
          />
          <div className="relative aspect-square overflow-hidden rounded-full shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&q=80"
              alt="Ambiente acolhedor de consultório psicológico com luz natural e tons quentes"
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="eyebrow">Sobre a terapia</p>
          <h2 className="heading-display text-balance">
            Terapia com método, não com achismo.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Trabalho com Terapia Cognitivo Comportamental, uma abordagem prática,
            baseada em evidências científicas, que ajuda a entender os padrões de
            pensamento por trás do que você sente — e a construir, passo a passo,
            formas mais saudáveis de lidar com eles. Cuidado técnico e acolhimento
            humano, sempre juntos.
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
      </div>
    </section>
  );
}
