"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const services = [
  {
    title: "Psicoterapia Infantil",
    description:
      "Para crianças a partir de 2 anos. Um espaço lúdico e seguro para elaborar sentimentos, medos e fases do desenvolvimento, sempre em conversa com a família.",
    wa: WHATSAPP_MESSAGES.infantil,
  },
  {
    title: "Psicoterapia para Adolescentes",
    description:
      "Escuta sem julgamento para as questões da adolescência: identidade, relações, ansiedade e as transformações dessa fase.",
    wa: WHATSAPP_MESSAGES.adolescente,
  },
  {
    title: "Psicoterapia para Adultos",
    description:
      "Atendimento individual de orientação psicanalítica para quem busca autoconhecimento, elaboração de conflitos e mais qualidade de vida emocional.",
    wa: WHATSAPP_MESSAGES.adulto,
  },
] as const;

export default function Services() {
  return (
    <section id="atendimentos" className="section-padding bg-sand/50">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Atendimentos</p>
          <h2 className="heading-display">
            Psicoterapia para cada momento da vida
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-softer bg-cream p-7 shadow-card md:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted md:text-[0.95rem]">
                {service.description}
              </p>
              <div className="mt-6 border-t border-ink/8 pt-5">
                <a
                  href={buildWhatsAppUrl(service.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-terracotta transition-colors hover:text-[#a0553c]"
                >
                  Saiba mais →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
