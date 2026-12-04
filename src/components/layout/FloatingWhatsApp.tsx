"use client";

import { MessageCircle } from "lucide-react";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Bouton WhatsApp flottant — canal n°1 au Togo.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={buildQuickWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Signature Beauty sur WhatsApp"
      data-cursor="WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-gold/45 bg-obsidian-elevated/95 px-4 py-3 text-ivory shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:border-gold-light hover:bg-obsidian animate-pulseGold sm:bottom-7 sm:right-7"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-gradient text-obsidian transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
      </span>
      <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
