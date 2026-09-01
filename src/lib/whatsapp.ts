export const WHATSAPP_NUMBER = "5551996584632";
export const WHATSAPP_DISPLAY = "(51) 99658-4632";

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_DEFAULT = buildWhatsAppUrl(
  "Olá, Isadora! Gostaria de agendar uma consulta."
);

export const WHATSAPP_MESSAGES = {
  agendar: "Olá, Isadora! Gostaria de agendar uma consulta.",
  adulto:
    "Olá, Isadora! Gostaria de saber mais sobre a psicoterapia para adultos.",
  adolescente:
    "Olá, Isadora! Gostaria de saber mais sobre a psicoterapia para adolescentes.",
  avaliacao:
    "Olá, Isadora! Gostaria de saber mais sobre a avaliação psicológica.",
  primeiroContato:
    "Olá, Isadora! Gostaria de tirar algumas dúvidas antes de agendar.",
} as const;
