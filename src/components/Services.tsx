"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

/*
 * TODO: substituir "Sob consulta" pelos valores reais assim que Isadora confirmar os preços.
 */
const services = [
  {
    title: "Psicoterapia para Adultos",
    description:
      "Atendimento individual em TCC para quem busca entender padrões de pensamento, lidar com ansiedade, e desenvolver ferramentas práticas para o dia a dia.",
    price: "Sob consulta",
    wa: WHATSAPP_MESSAGES.adulto,
  },
  {
    title: "Psicoterapia para Adolescentes",
    description:
      "Espaço de escuta e desenvolvimento para as questões próprias da adolescência, com abordagem prática e baseada em evidências.",
    price: "Sob consulta",
    wa: WHATSAPP_MESSAGES.adolescente,
  },
  {
    title: "Avaliação Psicológica",
    description:
      "Processo de avaliação para crianças, adolescentes e adultos, com instrumentos validados cientificamente — útil para diagnósticos, laudos e maior clareza sobre questões emocionais e cognitivas.",
    price: "Sob consulta",
    wa: WHATSAPP_MESSAGES.avaliacao,
  },
] as const;

export default function Services() {
  return (
    <section id="atendimentos" className="section-padding bg-sand/50">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Atendimentos</p>
          <h2 className="heading-display">
            Cuidado psicológico com base científica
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
                <p className="text-sm font-medium text-ink">{service.price}</p>
                <a
                  href={buildWhatsAppUrl(service.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-terracotta transition-colors hover:text-[#a0553c]"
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
