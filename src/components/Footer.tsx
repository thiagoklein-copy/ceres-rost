import { MapPin, MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
} from "@/lib/whatsapp";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#atendimentos", label: "Atendimentos" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
        <div>
          <p className="font-display text-xl font-semibold">
            Ceres Baumgarten Rost
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/65">
            Um espaço de escuta e cuidado.
          </p>
          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-cream/45">
            CRP 07/16792
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-cream/50">
            Navegação
          </p>
          <ul className="space-y-2.5">
            {NAV.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-cream/50">
            Contato
          </p>
          <ul className="space-y-3.5 text-sm text-cream/75">
            <li>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.agendar)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 transition-colors hover:text-cream"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                Av. Nações Unidas, 2390, sala 403
                <br />
                Centro, Novo Hamburgo, RS
                <br />
                93320-052
              </span>
            </li>
            <li>
              <a
                href="https://instagram.com/ceresrost"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-cream"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                @ceresrost
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-center text-xs text-cream/40 md:px-8 md:text-left">
          © 2026 Ceres Baumgarten Rost. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
