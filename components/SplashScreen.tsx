"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const DISPLAY_MS = 4000;
const FADE_MS = 600;
const CLICK_WINDOW_MS = 1200;

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [clicks, setClicks] = useState(0);

  const router = useRouter();
  const pathname = usePathname();

  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isAdmin = pathname?.startsWith("/towo-admin") ?? false;

  useEffect(() => {
    if (isAdmin) { setVisible(false); return; }
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("towo_splash_seen") === "1") {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    dismissTimer.current = setTimeout(() => {
      setFading(true);
      fadeTimer.current = setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
        sessionStorage.setItem("towo_splash_seen", "1");
      }, FADE_MS);
    }, DISPLAY_MS);

    return () => {
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
      if (clickTimer.current) clearTimeout(clickTimer.current);
      document.body.style.overflow = "";
    };
  }, [isAdmin]);

  if (!visible) return null;

  const handleScreenClick = () => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);

    setPulse(true);
    setTimeout(() => setPulse(false), 180);

    if (clickTimer.current) clearTimeout(clickTimer.current);

    const next = clicks + 1;
    setClicks(next);

    if (next >= 3) {
      router.push("/towo-admin/login");
      return;
    }

    clickTimer.current = setTimeout(() => setClicks(0), CLICK_WINDOW_MS);
  };

  return (
    <div
      onClick={handleScreenClick}
      role="status"
      aria-live="polite"
      aria-label="Loading Towo Motors"
      className={`fixed inset-0 z-[9999] flex cursor-pointer flex-col items-center justify-center bg-night transition-opacity ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div
        className={`relative h-32 w-32 transition-[filter] duration-200 ${
          pulse
            ? "drop-shadow-[0_0_28px_rgba(245,200,75,0.95)]"
            : "drop-shadow-[0_0_18px_rgba(245,200,75,0.35)]"
        }`}
      >
        <img
          src="/images/towo-logo.png"
          alt="Towo Global logo"
          className="h-full w-full object-contain"
        />
      </div>

      <h1 className="mt-6 font-display text-3xl font-bold tracking-[0.15em] select-none md:text-4xl">
        <span className="text-gold-light">TOWO</span>{" "}
        <span className="text-cream">MOTORS</span>
      </h1>

      <div className="mt-14 flex w-56 flex-col items-center gap-4 select-none">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <div className="splash-fill h-full w-0 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold" />
        </div>
        
        <p className="text-[10px] uppercase tracking-[0.35em] text-cream/45">
          {clicks > 0 ? `${clicks} / 3` : "Loading"}
        </p>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(201,154,18,0.10),transparent_60%)]"
      />
    </div>
  );
}
