"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function About() {
  return (
    <section id="sobre" className="section-padding bg-sand/50">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center md:mb-16">
          <p className="eyebrow">Sobre</p>
          <h2 className="heading-display">Conheça a profissional</h2>
        </Reveal>

        <Reveal
          delay={0.1}
          className="overflow-hidden rounded-softer bg-cream shadow-soft lg:grid lg:grid-cols-2"
        >
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80"
              alt="Retrato profissional representando Ceres Baumgarten Rost, imagem placeholder até foto real"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
            <h3 className="font-display text-3xl font-semibold text-ink md:text-4xl">
              Ceres Baumgarten Rost
            </h3>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-terracotta">
              Psicóloga Clínica · CRP 07/16792
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              Com 17 anos de atuação clínica, sou especialista em Psicoterapia de
              Orientação Psicanalítica, formada pela Unisinos com formação
              complementar pelo Ipsi. Integro a equipe da Unipsico Vale dos Sinos
              e atendo crianças, adolescentes e adultos em Novo Hamburgo.
            </p>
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
