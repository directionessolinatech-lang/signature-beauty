import { SALON_CONFIG } from "@/data/site-content";
import type { ServiceItem } from "@/data/services";
import { formatDuration, formatFCFA } from "@/lib/utils";

export interface BookingSummaryPayload {
  services: ServiceItem[];
  isForChild: boolean;
  staffName: string;
  dateLabel: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  notes?: string;
  totalPrice: number;
  totalDuration: number;
}

/**
 * Construit un lien wa.me pré-rempli avec le récapitulatif complet de la réservation.
 */
export function buildBookingWhatsAppUrl(payload: BookingSummaryPayload): string {
  const servicesList = payload.services
    .map((s) => `• ${s.name} (${formatFCFA(s.priceFcfa)})`)
    .join("\n");

  const lines = [
    `Bonjour *${SALON_CONFIG.name}* ✨`,
    `Je souhaite confirmer ma réservation :`,
    "",
    `*Prestation(s) :*`,
    servicesList,
    payload.isForChild ? `• Option : Réservation pour un enfant` : null,
    "",
    `*Professionnel :* ${payload.staffName}`,
    `*Date & Heure :* ${payload.dateLabel} à ${payload.timeSlot}`,
    `*Durée estimée :* ${formatDuration(payload.totalDuration)}`,
    `*Total estimé :* ${formatFCFA(payload.totalPrice)} (paiement sur place)`,
    "",
    `*Client :* ${payload.clientName}`,
    `*Téléphone :* ${payload.clientPhone}`,
    payload.clientEmail ? `*Email :* ${payload.clientEmail}` : null,
    payload.notes ? `*Remarque :* ${payload.notes}` : null,
  ].filter((line): line is string => line !== null);

  const message = encodeURIComponent(lines.join("\n"));
  const cleanPhone = SALON_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${message}`;
}

/**
 * Construit un lien WhatsApp rapide depuis n'importe quel CTA du site.
 */
export function buildQuickWhatsAppUrl(customText?: string): string {
  const text =
    customText ??
    `Bonjour ${SALON_CONFIG.name}, je souhaite prendre rendez-vous au salon à Dapaong.`;
  const cleanPhone = SALON_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
