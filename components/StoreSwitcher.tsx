import Link from "next/link";

export default function StoreSwitcher() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* BROWSE CARS BUTTON */}
      <Link
        href="/cars"
        className="group flex items-center gap-3 rounded-xl border border-gold/50 bg-night/80 px-6 py-3.5 font-semibold tracking-wide text-gold-light backdrop-blur-sm transition-all hover:border-gold hover:bg-night"
      >
        {/* Car Icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <path d="M9 17h6" />
          <circle cx="17" cy="17" r="2" />
        </svg>
        <span className="uppercase text-sm">Browse Cars</span>
        {/* Arrow */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 transition-transform group-hover:translate-x-1">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>

      {/* SHOP HOME & BEDDING BUTTON */}
      <Link
        href="/living"
        className="group flex items-center gap-3 rounded-xl border border-gold bg-gold px-6 py-3.5 font-semibold tracking-wide text-night transition-all hover:bg-gold-light"
      >
        {/* Bed Icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
        </svg>
        <span className="uppercase text-sm">Shop Home & Bedding</span>
        {/* Arrow */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 transition-transform group-hover:translate-x-1">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}