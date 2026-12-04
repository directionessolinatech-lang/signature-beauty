import type { ServiceIconType } from "@/data/services";

/**
 * Icônes SVG fines au trait (1.5px), couleur or, avec micro-animations CSS au survol du parent `.group`.
 */
export function ServiceIcon({ type }: { type: ServiceIconType }) {
  const baseClass =
    "h-9 w-9 text-gold transition-transform duration-500 ease-luxury";

  switch (type) {
    case "scissors":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="10" cy="25" r="4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="26" cy="25" r="4" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12.5 22L24 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="origin-[18px_18px] transition-transform duration-500 group-hover:-rotate-12"
          />
          <path
            d="M23.5 22L12 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="origin-[18px_18px] transition-transform duration-500 group-hover:rotate-12"
          />
        </svg>
      );

    case "brush":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M27 7L17 17L19 19L29 9C29.8 8.2 29.8 7 29 6.2C28.2 5.4 27.8 6.2 27 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <path
            d="M16.5 17.5C13.8 18 11.5 20.5 11.5 23.5C11.5 25.5 9.5 27.2 7 27.5C9.2 29.5 13 30 16 28.2C18.5 26.8 19.2 23 18.5 19.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "child":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <circle
            cx="18"
            cy="12"
            r="5"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-transform duration-500 group-hover:-translate-y-0.5"
          />
          <path
            d="M15 7.5C16.2 5.8 18.5 5.5 19.8 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.5 29C9.5 23.5 13.3 20 18 20C22.7 20 26.5 23.5 26.5 29"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "foot":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M14 7C12.2 7 11 8.8 11.5 12C12 15.2 13 18.2 12.2 21.5C11.6 24 12.8 27 16.2 27.5C19.6 28 22.8 26 22.8 23.2C22.8 20.6 20 19.2 19.6 15.8C19.2 12.4 18 7 14 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="transition-transform duration-500 group-hover:-rotate-3"
          />
          <path
            d="M9 30.5H26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </svg>
      );

    case "hand":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M12 19V11.5C12 10.7 12.7 10 13.5 10C14.3 10 15 10.7 15 11.5V17M15 17V9.5C15 8.7 15.7 8 16.5 8C17.3 8 18 8.7 18 9.5V17M18 17V10.5C18 9.7 18.7 9 19.5 9C20.3 9 21 9.7 21 10.5V17.5M21 17.5V13C21 12.2 21.7 11.5 22.5 11.5C23.3 11.5 24 12.2 24 13V22C24 26 21 29 17 29C13.5 29 11 26.8 10 23.5L8.6 19.2C8.3 18.3 8.9 17.4 9.8 17.3C10.6 17.2 11.4 17.8 11.7 18.6L12 19.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="origin-bottom transition-transform duration-500 group-hover:rotate-6"
          />
        </svg>
      );

    case "sparkles":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M18 6L20.2 13.8L28 16L20.2 18.2L18 26L15.8 18.2L8 16L15.8 13.8L18 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="origin-[18px_16px] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12"
          />
          <path
            d="M27.5 23L28.5 25.5L31 26.5L28.5 27.5L27.5 30L26.5 27.5L24 26.5L26.5 25.5L27.5 23Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="transition-opacity duration-500 group-hover:opacity-100"
          />
        </svg>
      );
  }
}
