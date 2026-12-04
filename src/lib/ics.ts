import { SALON_CONFIG } from "@/data/site-content";

interface IcsOptions {
  title: string;
  description: string;
  dateISO: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  durationMin: number;
}

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

function toIcsUtc(date: Date): string {
  return (
    date.getUTCFullYear().toString() +
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    "T" +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    "Z"
  );
}

/**
 * Génère et télécharge un fichier .ics (Togo = GMT/UTC+0 toute l'année).
 */
export function downloadBookingIcs(options: IcsOptions): void {
  const [year, month, day] = options.dateISO.split("-").map(Number);
  const [hour, minute] = options.timeSlot.split(":").map(Number);

  const start = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const end = new Date(start.getTime() + options.durationMin * 60 * 1000);
  const now = new Date();

  const escapedDesc = options.description.replace(/\n/g, "\\n");

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Signature Beauty Dapaong//Booking//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:sb-${start.getTime()}@signaturebeauty.tg`,
    `DTSTAMP:${toIcsUtc(now)}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${options.title}`,
    `DESCRIPTION:${escapedDesc}`,
    `LOCATION:${SALON_CONFIG.address}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT24H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Rappel rendez-vous Signature Beauty Dapaong",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `signature-beauty-${options.dateISO}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
