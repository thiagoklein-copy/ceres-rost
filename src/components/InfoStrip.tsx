"use client";

import { Clock, CalendarDays, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const cards = [
  {
    icon: Clock,
    title: "Horário de Atendimento",
    body: "Seg. a Sex., conforme agenda",
    action: null,
  },
  {
    icon: CalendarDays,
    title: "Agendar Sessão",
    body: "Reserve seu horário com comodidade",
    action: {
      label: "Agendar agora",
      href: buildWhatsAppUrl(WHATSAPP_MESSAGES.agendar),
    },
  },
  {
    icon: Phone,
    title: "Primeiro Contato",
    body: "Tire suas dúvidas antes de agendar",
    action: {
      label: "Chamar no WhatsApp",
      href: buildWhatsAppUrl(WHATSAPP_MESSAGES.primeiroContato),
    },
  },
] as const;

export default function InfoStrip() {
  return (
    <section
      className="relative z-10 -mt-16 px-5 md:-mt-20 md:px-8"
      aria-label="Informações rápidas"
    >
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3 md:gap-6">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="rounded-soft bg-sand p-6 shadow-card md:p-7"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-terracotta">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {card.body}
              </p>
              {card.action && (
                <a
                  href={card.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-terracotta transition-colors hover:text-[#a0553c]"
                >
                  {card.action.label} →
                </a>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
