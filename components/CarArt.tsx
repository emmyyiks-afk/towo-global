import { BedIcon } from "./Icons";

// Simple silhouettes used until a real photo is uploaded for a car or product.
export function CarArt({ body, className = "" }: { body: string; className?: string }) {
  const suv = body !== "Sedan";
  return (
    <svg viewBox="0 0 240 90" className={className} aria-hidden>
      {suv ? (
        <>
          <path d="M10 64c0-10 5-14 14-16l22-6 18-22c4-5 10-7 18-7h86c10 0 16 3 22 10l22 22c10 2 16 6 16 16v6c0 3-2 5-5 5h-14a22 22 0 0 0-44 0H78a22 22 0 0 0-44 0H15c-3 0-5-2-5-5z" fill="currentColor" opacity=".92" />
          <path d="M72 24h40v18H62zm52 0h34c6 0 9 2 13 6l10 12h-57z" fill="#FFF8E7" opacity=".85" />
          <circle cx="56" cy="68" r="15" fill="#FFF8E7" stroke="currentColor" strokeWidth="4" />
          <circle cx="188" cy="68" r="15" fill="#FFF8E7" stroke="currentColor" strokeWidth="4" />
        </>
      ) : (
        <>
          <path d="M12 62c0-9 6-13 16-15l34-9c10-10 22-16 40-16h30c14 0 26 7 38 20l34 6c12 2 18 6 18 14v6c0 3-2 5-5 5h-14a22 22 0 0 0-44 0H88a22 22 0 0 0-44 0H17c-3 0-5-2-5-5z" fill="currentColor" opacity=".92" />
          <path d="M82 36c8-8 16-12 28-12h26v14H82zm62-12h8c10 2 20 8 28 14h-36z" fill="#FFF8E7" opacity=".85" />
          <circle cx="66" cy="68" r="15" fill="#FFF8E7" stroke="currentColor" strokeWidth="4" />
          <circle cx="186" cy="68" r="15" fill="#FFF8E7" stroke="currentColor" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}

const PATHS: Record<string, React.ReactNode> = {
  bed: <><rect x="8" y="36" width="104" height="24" rx="4" /><path d="M8 20v46M112 28v38M22 36V26h30v10M58 36V26h30v10" /></>,
  mat: <><rect x="10" y="30" width="100" height="26" rx="6" /><path d="M10 43h100M30 30v26M60 30v26M90 30v26" /></>,
  pil: <><path d="M14 22q46-14 92 0 8 18 0 36-46 14-92 0-8-18 0-36z" /><path d="M30 40q30-8 60 0" /></>,
  lam: <path d="M40 12h40l12 28H28zM60 40v26M44 68h32" />,
  vas: <path d="M50 10h20v12q20 10 16 30-4 18-26 18T34 52q-4-20 16-30z" />,
};

export function ProductArt({ icon, className = "" }: { icon: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[icon] ?? <BedIcon />}
    </svg>
  );
}
