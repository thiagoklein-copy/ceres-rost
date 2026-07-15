"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";

/*
 * Avaliações públicas do Google (perfil Ceres Baumgarten Rost, 5,0 · 29 avaliações).
 */
const testimonials = [
  {
    quote:
      "Profissional extremamente atenciosa e acolhedora. Demonstra muito conhecimento e sensibilidade no atendimento, criando um espaço seguro e de confiança. Recomendo muito!",
    author: "Doris H.",
  },
  {
    quote:
      "Uma psicóloga extremamente atenta, acolhedora e competente, que conduz o atendimento com ética e sensibilidade.",
    author: "Deise S.",
  },
  {
    quote: "Ótima profissional. Competente, dedicada e acolhedora.",
    author: "Mari K.",
  },
  {
    quote:
      "Faço terapia com a Ceres há 4 anos e posso dizer que ela é uma excelente profissional!",
    author: "Isabella T.",
  },
  {
    quote: "Profissional excelente, comprometida e super gentil.",
    author: "Mariele S.",
  },
  {
    quote: "Respeito. Acolhimento. Profissionalismo.",
    author: "Rosaura A.",
  },
  {
    quote: "Ótima psicóloga, adorei demais, supeeer recomendo!",
    author: "Vitória F.",
  },
  {
    quote: "Uma profissional incrível! Super indico.",
    author: "Josy",
  },
] as const;

const TOTAL = testimonials.length;
const AUTOPLAY_MS = 5500;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const labelId = useId();
  const indexRef = useRef(0);

  indexRef.current = index;

  const goTo = useCallback((next: number, dir: number) => {
    const wrapped = ((next % TOTAL) + TOTAL) % TOTAL;
    setDirection(dir);
    setIndex(wrapped);
  }, []);

  const next = useCallback(() => {
    goTo(indexRef.current + 1, 1);
  }, [goTo]);

  const prev = useCallback(() => {
    goTo(indexRef.current - 1, -1);
  }, [goTo]);

  // Loop infinito automático
  useEffect(() => {
    if (paused) return;

    const id = setInterval(() => {
      goTo(indexRef.current + 1, 1);
    }, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [paused, goTo]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const current = testimonials[index];

  return (
    <section
      id="depoimentos"
      className="section-padding bg-sand/40"
      aria-labelledby={labelId}
    >
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">O que dizem sobre o atendimento</p>
          <h2 id={labelId} className="heading-display">
            Histórias de quem já passou por aqui
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div
            role="region"
            aria-roledescription="carrossel"
            aria-label="Depoimentos de pacientes"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="relative rounded-softer bg-cream p-8 shadow-card outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 md:p-12"
          >
            <Quote
              className="mb-6 h-8 w-8 text-terracotta/40"
              aria-hidden
            />

            <div
              className="relative min-h-[160px] overflow-hidden"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-x-0"
                >
                  <p className="font-display text-xl leading-relaxed text-ink md:text-2xl">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <footer className="mt-6 text-sm font-semibold text-terracotta">
                    {current.author}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
              <p className="invisible font-display text-xl leading-relaxed md:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <p className="invisible mt-6 text-sm font-semibold">
                {current.author}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div
                className="flex gap-2"
                role="tablist"
                aria-label="Selecionar depoimento"
              >
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Depoimento ${i + 1} de ${TOTAL}`}
                    onClick={() => goTo(i, i > index ? 1 : -1)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index
                        ? "w-7 bg-terracotta"
                        : "w-2.5 bg-ink/15 hover:bg-ink/30"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Depoimento anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Próximo depoimento"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
