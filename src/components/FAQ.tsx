"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  {
    question: "Como funciona a primeira sessão?",
    answer:
      "A primeira sessão é um momento de acolhimento e escuta inicial, onde conversamos sobre o que te trouxe até aqui e como podemos seguir juntos.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Ofereço as duas modalidades: presencial no consultório em Novo Hamburgo ou online, conforme sua preferência e disponibilidade.",
  },
  {
    question: "Você atende crianças pequenas?",
    answer:
      "Sim, atendo crianças a partir de 2 anos, sempre em diálogo próximo com os responsáveis.",
  },
  {
    question: "Como faço para agendar uma consulta?",
    answer:
      "É só chamar no WhatsApp (51) 99664-7039. Respondo o quanto antes para combinarmos o melhor horário.",
  },
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="duvidas" className="section-padding bg-cream">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="heading-display text-balance">
            Perguntas frequentes
          </h2>
          <p className="mt-4 max-w-sm text-ink-muted">
            Tudo o que você precisa saber antes de dar o primeiro passo.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="divide-y divide-ink/8">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              const panelId = `${baseId}-panel-${i}`;
              const buttonId = `${baseId}-button-${i}`;

              return (
                <div key={faq.question} className="py-1">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-lg font-medium text-ink md:text-xl">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-12 text-sm leading-relaxed text-ink-muted md:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
