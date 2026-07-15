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
              alt="Momento de acolhimento e escuta atenta em ambiente terapêutico"
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="eyebrow">Sobre a terapia</p>
          <h2 className="heading-display text-balance">
            Terapia não é sobre se consertar. É sobre se compreender.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            A psicanálise parte de uma ideia simples: você já carrega dentro de
            si as respostas que procura. Só precisa de espaço, tempo e alguém
            preparado para ajudar a organizá-las. Meu trabalho é construir, com
            cada paciente, um espaço de confiança onde histórias possam ser
            ditas, sentidas e ressignificadas, no tempo de cada um.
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
