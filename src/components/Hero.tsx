"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-cream pt-28 md:pt-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-28 md:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink md:text-5xl lg:text-[3.35rem]">
            Um espaço de escuta para você se encontrar
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg">
            Psicoterapia de orientação psicanalítica para crianças, adolescentes
            e adultos. Há 17 anos ajudando pessoas a compreenderem sua própria
            história, com ética, acolhimento e profundidade.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.agendar)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Falar no WhatsApp
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="text-sm font-medium text-ink-muted underline-offset-4 transition-colors hover:text-terracotta hover:underline"
            >
              Ligar: {WHATSAPP_DISPLAY}
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-2.5 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 shrink-0 text-terracotta" aria-hidden />
              <span>Centro, Novo Hamburgo, RS</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-ink-muted">
              <Clock className="h-4 w-4 shrink-0 text-terracotta" aria-hidden />
              <span>Atendimento presencial e online</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="absolute -right-4 top-8 h-[78%] w-[78%] rounded-full bg-[#D4A48A]/45 md:-right-8 md:top-6"
            aria-hidden
          />
          <div
            className="absolute -left-6 bottom-10 h-32 w-32 rounded-full bg-sage/20 md:-left-10"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-softer shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
              alt="Retrato profissional de psicóloga em tom acolhedor, placeholder até foto real de Ceres Baumgarten Rost"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
