"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function About() {
  return (
    <section id="sobre" className="section-padding bg-sand/50">
      <div className="mx-auto max-w-6xl">
        <Reveal
          delay={0.1}
          className="overflow-hidden rounded-softer bg-cream shadow-soft lg:grid lg:grid-cols-2"
        >
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80"
              alt="Retrato profissional representando Isadora Poggetti, imagem placeholder até foto real"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
            <p className="eyebrow">Sobre</p>
            <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
              Isadora Poggetti
            </h2>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-terracotta">
              Psicóloga Clínica · CRP 07/41867
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              Psicóloga clínica com prática baseada em evidências e formação em
              Terapia Cognitivo Comportamental. Atendo adolescentes e adultos em
              psicoterapia, além de conduzir Avaliação Psicológica para crianças,
              adolescentes e adultos. Atendimento presencial em Canoas/RS e online
              para todo o mundo.
            </p>
            <blockquote className="mt-6 border-l-2 border-terracotta/30 pl-4">
              <p className="font-display text-base italic leading-relaxed text-ink-muted md:text-lg">
                &ldquo;O essencial é que as perguntas estejam certas.&rdquo;
              </p>
              <footer className="mt-2 text-sm text-ink-muted/80">
                — Mario Quintana
              </footer>
            </blockquote>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.agendar)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8 self-start"
            >
              Agendar Consulta
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
