"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";
import {
  PRICING_CATEGORIES,
  SERVICE_ITEMS,
  type PricingCategory,
} from "@/data/services";
import { TEAM_MEMBERS } from "@/data/site-content";
import { LUXURY_EASE } from "@/lib/animations";
import { downloadBookingIcs } from "@/lib/ics";
import { formatDuration, formatFCFA } from "@/lib/utils";
import { buildBookingWhatsAppUrl } from "@/lib/whatsapp";

interface BookingSectionProps {
  preselectedServiceId?: string | null;
  preselectedStaffId?: string | null;
}

const STEP_LABELS = ["Services", "Spécialiste", "Date & Heure", "Confirmation"];

function getUpcomingDays(count = 14) {
  const days: { iso: string; dayName: string; dayNum: string; monthName: string; isMonday: boolean; fullLabel: string }[] = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const dayIdx = d.getDay(); // 0 = dim, 1 = lun
    const dayName = new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(d);
    const dayNum = d.getDate().toString().padStart(2, "0");
    const monthName = new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(d);
    const fullLabel = new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(d);
    days.push({
      iso,
      dayName: dayName.replace(".", ""),
      dayNum,
      monthName: monthName.replace(".", ""),
      isMonday: dayIdx === 1,
      fullLabel,
    });
  }
  return days;
}

function getSlotsForDate(iso: string): string[] {
  const d = new Date(`${iso}T12:00:00`);
  const day = d.getDay();
  if (day === 1) return []; // Lundi fermé
  if (day === 0) {
    // Dimanche 11h00 - 17h00
    return ["11:00", "12:00", "13:30", "14:30", "15:30", "16:30"];
  }
  // Mardi - Samedi 08h30 - 19h00
  return [
    "08:30",
    "09:30",
    "10:30",
    "11:30",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ];
}

/**
 * Tunnel de réservation vitrine en 4 étapes fluides :
 * 1) Multi-sélection services + option enfant
 * 2) Choix du professionnel (ou Peu importe)
 * 3) Date & créneau (avec fermeture lundi)
 * 4) Coordonnées (+228) -> Confirmation animée + WhatsApp pré-rempli + .ics
 */
export function BookingSection({
  preselectedServiceId,
  preselectedStaffId,
}: BookingSectionProps) {
  const days = useMemo(() => getUpcomingDays(14), []);
  const firstOpenDay = useMemo(() => days.find((d) => !d.isMonday)?.iso ?? days[0].iso, [days]);

  const [step, setStep] = useState(0);
  const [activeCategory, setActiveCategory] = useState<PricingCategory>("Homme");
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(["homme-coupe-barbe"]);
  const [isForChild, setIsForChild] = useState(false);
  const [staffId, setStaffId] = useState<string>("any");
  const [selectedDate, setSelectedDate] = useState<string>(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState<string>("10:30");

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("+228 ");
  const [clientEmail, setClientEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  // Synchronisation lorsque l'utilisateur clique sur une carte Service / Tarif / Équipe
  useEffect(() => {
    if (!preselectedServiceId) return;
    const item = SERVICE_ITEMS.find((s) => s.id === preselectedServiceId);
    if (item) {
      setActiveCategory(item.category);
      setSelectedServiceIds([item.id]);
      if (item.category === "Enfant") setIsForChild(true);
      setConfirmed(false);
      setStep(0);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (!preselectedStaffId) return;
    setStaffId(preselectedStaffId);
    setConfirmed(false);
    setStep(1);
  }, [preselectedStaffId]);

  const selectedServices = useMemo(
    () => SERVICE_ITEMS.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const totalPrice = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.priceFcfa, 0),
    [selectedServices]
  );

  const totalDuration = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.durationMin, 0),
    [selectedServices]
  );

  const selectedStaffName = useMemo(() => {
    if (staffId === "any") return "Peu importe (premier disponible)";
    return TEAM_MEMBERS.find((m) => m.id === staffId)?.name ?? "Équipe Signature Beauty";
  }, [staffId]);

  const availableSlots = useMemo(() => getSlotsForDate(selectedDate), [selectedDate]);

  useEffect(() => {
    if (availableSlots.length > 0 && !availableSlots.includes(selectedTime)) {
      setSelectedTime(availableSlots[0]);
    }
  }, [availableSlots, selectedTime]);

  const selectedDayInfo = days.find((d) => d.iso === selectedDate) ?? days[0];

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const digits = clientPhone.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setFormError("Merci d'indiquer votre nom complet.");
      return;
    }
    if (digits.length < 8) {
      setFormError("Merci de saisir un numéro de téléphone / WhatsApp valide.");
      return;
    }
    setFormError("");
    setConfirmed(true);
  };

  const whatsAppUrl = buildBookingWhatsAppUrl({
    services: selectedServices,
    isForChild,
    staffName: selectedStaffName,
    dateLabel: selectedDayInfo.fullLabel,
    timeSlot: selectedTime,
    clientName: clientName.trim() || "Client",
    clientPhone: clientPhone.trim(),
    clientEmail: clientEmail.trim() || undefined,
    notes: notes.trim() || undefined,
    totalPrice,
    totalDuration,
  });

  const handleDownloadIcs = () => {
    downloadBookingIcs({
      title: `RDV Signature Beauty — ${selectedServices.map((s) => s.name).join(", ")}`,
      description: `Prestations : ${selectedServices
        .map((s) => s.name)
        .join(", ")}\\nSpécialiste : ${selectedStaffName}\\nTotal estimé : ${formatFCFA(
        totalPrice
      )} (règlement sur place)`,
      dateISO: selectedDate,
      timeSlot: selectedTime,
      durationMin: Math.max(30, totalDuration),
    });
  };

  const progressRatio = confirmed ? 100 : ((step + 1) / STEP_LABELS.length) * 100;

  return (
    <section
      id="reservation"
      className="relative border-t border-gold/20 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="label-editorial text-[11px] text-gold">RÉSERVATION EN LIGNE</p>
          <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl md:text-6xl">
            Réservez votre moment en <span className="italic text-gold-light">4 étapes</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-[1.7] text-ash sm:text-base">
            Sans création de compte. Préparez votre créneau sur mesure et confirmez-le en un
            clic sur WhatsApp avec règlement sur place.
          </p>
        </div>

        {/* Conteneur du tunnel */}
        <div className="mt-12 border border-gold/25 bg-obsidian-surface p-4 sm:p-8 lg:p-10">
          {/* Barre de progression dorée */}
          <div className="mb-8">
            <div className="mb-4 grid grid-cols-4 gap-1.5 sm:gap-2">
              {STEP_LABELS.map((label, idx) => {
                const active = !confirmed && idx === step;
                const done = confirmed || idx < step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={confirmed || idx > step}
                    onClick={() => idx < step && setStep(idx)}
                    className={`min-w-0 text-left transition-opacity ${
                      idx > step && !confirmed ? "cursor-default opacity-45" : "cursor-pointer"
                    }`}
                  >
                    <span className="block font-display text-[9px] font-semibold uppercase tracking-[0.16em] text-gold/80 sm:text-[10px] sm:tracking-[0.2em]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`mt-0.5 block truncate text-[11px] font-medium sm:text-sm ${
                        active || done ? "text-ivory" : "text-ash"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-gold/15">
              <motion.div
                className="h-full bg-gold-gradient"
                animate={{ width: `${progressRatio}%` }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
              />
            </div>
          </div>

          {confirmed ? (
            /* Écran de confirmation animé */
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
              className="py-6 text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
                <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-gold-light">
                  <motion.path
                    d="M12 25L20 33L36 16"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  />
                </svg>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-light text-ivory sm:text-4xl">
                Votre demande est prête, <span className="italic text-gold-light">{clientName}</span>.
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-[1.7] text-ash">
                Cliquez ci-dessous pour envoyer votre récapitulatif directement sur notre
                WhatsApp afin de verrouiller définitivement votre créneau à Dapaong.
              </p>

              <div className="mx-auto mt-8 max-w-lg border border-gold/20 bg-obsidian p-4 text-left text-sm sm:p-6">
                <div className="flex flex-col gap-1 border-b border-gold/10 pb-3 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="text-ash">Date & Heure</span>
                  <span className="capitalize text-ivory">
                    {selectedDayInfo.fullLabel} à {selectedTime}
                  </span>
                </div>
                <div className="flex flex-col gap-1 border-b border-gold/10 py-3 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="text-ash">Spécialiste</span>
                  <span className="text-ivory">{selectedStaffName}</span>
                </div>
                <div className="flex flex-col gap-1 border-b border-gold/10 py-3 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="text-ash">Prestations</span>
                  <span className="text-ivory sm:text-right">
                    {selectedServices.map((s) => s.name).join(" + ")}
                    {isForChild ? " (Enfant)" : ""}
                  </span>
                </div>
                <div className="flex flex-col gap-1 pt-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="text-ash">Total estimé (sur place)</span>
                  <span className="font-serif text-xl text-gold-light">
                    {formatFCFA(totalPrice)}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-obsidian shadow-[0_12px_35px_-10px_rgba(201,168,76,0.65)] transition-transform hover:scale-[1.02] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Envoyer sur WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 px-6 py-4 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory hover:border-gold-light hover:text-gold-light sm:w-auto"
                >
                  <Calendar className="h-4 w-4 text-gold" />
                  <span>Ajouter au calendrier (.ics)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  setStep(0);
                }}
                className="mt-8 text-xs text-ash underline hover:text-gold-light"
              >
                Modifier ou faire une nouvelle réservation
              </button>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              {/* ÉTAPE 1 : SERVICES */}
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {PRICING_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className={`rounded-full border px-3.5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                            activeCategory === cat
                              ? "border-gold-light bg-gold/15 text-gold-light"
                              : "border-gold/20 text-ash hover:text-ivory"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-ivory/90">
                      <input
                        type="checkbox"
                        checked={isForChild}
                        onChange={(e) => setIsForChild(e.target.checked)}
                        className="h-4 w-4 accent-[#C9A84C]"
                      />
                      <span>Réserver pour un enfant</span>
                    </label>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {SERVICE_ITEMS.filter((s) => s.category === activeCategory).map((item) => {
                      const picked = selectedServiceIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleService(item.id)}
                          className={`flex items-start justify-between gap-4 border p-4 text-left transition-all ${
                            picked
                              ? "border-gold-light bg-gold/10"
                              : "border-gold/20 bg-obsidian hover:border-gold/50"
                          }`}
                        >
                          <div>
                            <p className="font-serif text-xl text-ivory">{item.name}</p>
                            <p className="mt-1 text-xs text-ash">{item.description}</p>
                            <div className="mt-3 flex items-center gap-3 text-xs">
                              <span className="font-semibold text-gold-light">
                                {formatFCFA(item.priceFcfa)}
                              </span>
                              <span className="text-ash">· {formatDuration(item.durationMin)}</span>
                            </div>
                          </div>
                          <span
                            className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                              picked
                                ? "border-gold-light bg-gold-gradient text-obsidian"
                                : "border-gold/30 text-transparent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ÉTAPE 2 : PROFESSIONNEL */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <p className="text-sm text-ash">
                    Sélectionnez votre professionnel(le) préféré(e) ou laissez-nous vous attribuer
                    le premier disponible.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setStaffId("any")}
                      className={`flex items-center gap-4 border p-5 text-left transition-all ${
                        staffId === "any"
                          ? "border-gold-light bg-gold/10"
                          : "border-gold/20 bg-obsidian hover:border-gold/50"
                      }`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold-light">
                        <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <div>
                        <p className="font-serif text-xl text-ivory">Peu importe</p>
                        <p className="text-xs text-ash">Premier spécialiste disponible</p>
                      </div>
                    </button>

                    {TEAM_MEMBERS.filter((member) => member.bookable !== false).map((member) => {
                      const picked = staffId === member.id;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => setStaffId(member.id)}
                          className={`flex items-center gap-4 border p-5 text-left transition-all ${
                            picked
                              ? "border-gold-light bg-gold/10"
                              : "border-gold/20 bg-obsidian hover:border-gold/50"
                          }`}
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold-light">
                            <User className="h-5 w-5" strokeWidth={1.5} />
                          </span>
                          <div>
                            <p className="font-serif text-xl text-ivory">{member.name}</p>
                            <p className="text-xs text-gold/85">{member.role}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ÉTAPE 3 : DATE & CRÉNEAU */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                >
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                    1. Choisissez un jour
                  </p>
                  <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {days.map((d) => {
                      const active = d.iso === selectedDate;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          disabled={d.isMonday}
                          onClick={() => setSelectedDate(d.iso)}
                          className={`flex flex-col items-center border py-3 transition-all ${
                            d.isMonday
                              ? "cursor-not-allowed border-gold/10 bg-obsidian/40 opacity-40"
                              : active
                                ? "border-gold-light bg-gold/15 shadow-[0_0_24px_rgba(201,168,76,0.28)]"
                                : "border-gold/20 bg-obsidian hover:border-gold/50"
                          }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider text-ash">
                            {d.dayName}
                          </span>
                          <span className="mt-1 font-serif text-xl text-ivory">{d.dayNum}</span>
                          <span className="text-[10px] text-gold/80">
                            {d.isMonday ? "Fermé" : d.monthName}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-8 font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                    2. Choisissez un créneau ({selectedDayInfo.fullLabel})
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                    {availableSlots.map((slot) => {
                      const active = slot === selectedTime;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`border py-3 text-sm font-medium transition-all ${
                            active
                              ? "border-gold-light bg-gold-gradient text-obsidian"
                              : "border-gold/25 bg-obsidian text-ivory hover:border-gold-light"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ÉTAPE 4 : COORDONNÉES & RÉCAPITULATIF */}
              {step === 3 && (
                <motion.form
                  key="step-3"
                  id="booking-confirm-form"
                  onSubmit={handleConfirm}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <label
                        htmlFor="bk-name"
                        className="block font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ex. Kossi Lamboni"
                        className="mt-2 w-full border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ash/50 focus:border-gold-light focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="bk-phone"
                          className="block font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
                        >
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          id="bk-phone"
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+228 90 00 00 00"
                          className="mt-2 w-full border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ash/50 focus:border-gold-light focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bk-email"
                          className="block font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
                        >
                          Email (optionnel)
                        </label>
                        <input
                          id="bk-email"
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="vous@exemple.com"
                          className="mt-2 w-full border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ash/50 focus:border-gold-light focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bk-notes"
                        className="block font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
                      >
                        Remarque (optionnel — ex. réservation pour un proche)
                      </label>
                      <textarea
                        id="bk-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Précisions sur votre coiffure, allergies, ou nom du bénéficiaire..."
                        className="mt-2 w-full border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ash/50 focus:border-gold-light focus:outline-none"
                      />
                    </div>

                    {formError && <p className="text-xs text-red-400">{formError}</p>}
                  </div>

                  {/* Récapitulatif */}
                  <div className="border border-gold/20 bg-obsidian p-6 lg:col-span-5">
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                      Récapitulatif
                    </p>
                    <ul className="mt-4 space-y-2 border-b border-gold/15 pb-4 text-sm">
                      {selectedServices.map((s) => (
                        <li key={s.id} className="flex justify-between gap-2 text-ivory/90">
                          <span>{s.name}</span>
                          <span className="shrink-0 text-gold-light">
                            {formatFCFA(s.priceFcfa)}
                          </span>
                        </li>
                      ))}
                      {isForChild && (
                        <li className="text-xs text-gold/80">• Option : accueil enfant</li>
                      )}
                    </ul>

                    <div className="mt-4 space-y-2 text-xs text-ash">
                      <p className="flex justify-between">
                        <span>Spécialiste</span>
                        <span className="text-ivory">{selectedStaffName}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Date</span>
                        <span className="capitalize text-ivory">
                          {selectedDayInfo.fullLabel} à {selectedTime}
                        </span>
                      </p>
                      <p className="flex justify-between">
                        <span>Durée totale</span>
                        <span className="text-ivory">{formatDuration(totalDuration)}</span>
                      </p>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between border-t border-gold/15 pt-4">
                      <span className="text-xs uppercase tracking-wider text-ash">
                        Total sur place
                      </span>
                      <span className="font-serif text-2xl text-gold-light">
                        {formatFCFA(totalPrice)}
                      </span>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          )}

          {/* Barre inférieure de navigation du tunnel */}
          {!confirmed && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-6 sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ash sm:justify-start sm:gap-x-4">
                <span>
                  <strong className="text-gold-light">{selectedServices.length}</strong>{" "}
                  prestation{selectedServices.length > 1 ? "s" : ""}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  {formatDuration(totalDuration)}
                </span>
                <span>·</span>
                <span className="font-semibold text-ivory">{formatFCFA(totalPrice)}</span>
              </div>

              <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 px-5 py-3 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory hover:border-gold-light"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Retour</span>
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={step === 0 && selectedServices.length === 0}
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian disabled:opacity-40 sm:flex-initial"
                  >
                    <span>Continuer</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="booking-confirm-form"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian sm:flex-initial"
                  >
                    <span>Valider le récapitulatif</span>
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
