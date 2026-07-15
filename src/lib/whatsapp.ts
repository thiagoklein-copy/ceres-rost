export const WHATSAPP_NUMBER = "5551996647039";
export const WHATSAPP_DISPLAY = "(51) 99664-7039";

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_DEFAULT = buildWhatsAppUrl(
  "Olá, Ceres! Gostaria de agendar uma consulta."
);

export const WHATSAPP_MESSAGES = {
  agendar: "Olá, Ceres! Gostaria de agendar uma consulta.",
  infantil:
    "Olá, Ceres! Gostaria de saber mais sobre a psicoterapia infantil.",
  adolescente:
    "Olá, Ceres! Gostaria de saber mais sobre a psicoterapia para adolescentes.",
  adulto:
    "Olá, Ceres! Gostaria de saber mais sobre a psicoterapia para adultos.",
  primeiroContato:
    "Olá, Ceres! Gostaria de tirar algumas dúvidas antes de agendar.",
} as const;
