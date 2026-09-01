"use client";

import { FormEvent, useState } from "react";
import Reveal from "./Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SEEKING_OPTIONS = [
  "Psicoterapia para Adolescente",
  "Psicoterapia para Adulto",
  "Avaliação Psicológica",
  "Ainda não sei, quero conversar",
] as const;

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 7)
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [seeking, setSeeking] = useState<string>(SEEKING_OPTIONS[3]);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = "Informe seu nome completo.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10)
      nextErrors.phone = "Informe um telefone válido com DDD.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    /*
     * MVP: redireciona para WhatsApp com mensagem pré-preenchida.
     * Futuro: POST em /api/contact para registrar o lead no backend
     * antes (ou além) de abrir o WhatsApp.
     *
     * Exemplo:
     * await fetch("/api/contact", {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify({ name, phone, seeking }),
     * });
     */

    const message = [
      "Olá, Isadora! Vim pelo site e gostaria de agendar uma conversa.",
      "",
      `Nome: ${name.trim()}`,
      `Telefone/WhatsApp: ${phone}`,
      `Busco: ${seeking}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="section-padding bg-cream">
      <div className="mx-auto max-w-xl">
        <Reveal className="text-center">
          <h2 className="heading-display">Vamos conversar?</h2>
          <p className="mt-4 text-ink-muted">
            Preencha os dados abaixo ou chame direto no WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-softer bg-sand p-7 shadow-card md:p-10"
            noValidate
          >
            <div>
              <label
                htmlFor="nome"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Nome completo
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-ink outline-none transition-shadow placeholder:text-ink/35 focus:border-terracotta/40 focus:ring-2 focus:ring-terracotta/20"
                placeholder="Seu nome"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "nome-error" : undefined}
              />
              {errors.name && (
                <p id="nome-error" className="mt-1.5 text-xs text-terracotta" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="telefone"
                className="mb-2 block text-sm font-medium text-ink"
              >
                Telefone / WhatsApp
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
                className="w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-ink outline-none transition-shadow placeholder:text-ink/35 focus:border-terracotta/40 focus:ring-2 focus:ring-terracotta/20"
                placeholder="(99) 99999-9999"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "telefone-error" : undefined}
              />
              {errors.phone && (
                <p id="telefone-error" className="mt-1.5 text-xs text-terracotta" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="busca"
                className="mb-2 block text-sm font-medium text-ink"
              >
                O que você busca?
              </label>
              <select
                id="busca"
                name="busca"
                value={seeking}
                onChange={(e) => setSeeking(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-ink outline-none transition-shadow focus:border-terracotta/40 focus:ring-2 focus:ring-terracotta/20"
              >
                {SEEKING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary w-full">
              Enviar e falar no WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
