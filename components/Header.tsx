"use client";
import AdminTripleTap from "./AdminTripleTap";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMode } from "@/lib/useMode";
import { waLink } from "@/lib/site";
import { ArrowIcon } from "./Icons";

const NAV = {
  motors: [["/#ceo", "CEO Brief"], ["/#stock", "Our Stock"], ["/pathway", "Pathway"], ["/about", "About"], ["/contact", "Contact"]],
  home: [["/living#ceo", "CEO Brief"], ["/living#shop", "Shop"], ["/pathway", "Pathway"], ["/about", "About"], ["/contact", "Contact"]],
} as const;

export default function Header() {
  const mode = useMode();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = NAV[mode];

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="relative mx-auto flex h-16 max-w-[1120px] items-center gap-2 rounded-full border border-line bg-white/85 pl-3 pr-2 sm:gap-3 sm:pl-4 shadow-[0_12px_32px_rgba(120,90,20,.16)] backdrop-blur-md">
        
        {/* LOGO & SECRET TRIPLE TAP */}
        <Link href={mode === "home" ? "/living" : "/"} className="flex items-center gap-2 whitespace-nowrap sm:gap-2.5">
          <AdminTripleTap>
            <Image 
              src="/images/towo-logo.png" 
              alt="Towo Global logo" 
              width={42} 
              height={42} 
              priority 
              className="h-10 w-10 object-contain sm:h-12 sm:w-12" 
            />
          </AdminTripleTap>
          <span className="grid leading-none">
            <span className="font-display text-[15px] font-extrabold tracking-wide sm:text-xl">TOWO <b className="text-gold">GLOBAL</b></span>
            {/* Changed "Home" to "Foam" here */}
            <small className="mt-1 hidden font-mono text-[10px] font-semibold uppercase tracking-[.3em] text-mute sm:block">Motors &amp; Foam</small>
          </span>
        </Link>

        {/* MODE SWITCHER */}
        <div role="group" aria-label="Choose business" className="ml-0.5 flex gap-0.5 rounded-full bg-sand p-1 sm:ml-2">
          {(["motors", "home"] as const).map((m) => (
            <Link 
              key={m} 
              href={m === "home" ? "/living" : "/"} 
              className={`rounded-full px-2 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${mode === m ? "bg-night text-gold-light" : "text-mute"}`}
            >
              {/* Changed "Home" to "Foam" here */}
              {m === "home" ? "Foam" : "Motors"}
            </Link>
          ))}
        </div>

        {/* DESKTOP NAV */}
        <nav className="ml-auto hidden items-center gap-6 md:flex">
          {links.map(([href, label]) => {
            const active = href === path;
            return (
              <Link key={label} href={href} className={`border-b-2 pb-1.5 text-sm font-semibold uppercase tracking-wider ${active ? "border-gold text-ink" : "border-transparent text-mute hover:text-ink"}`}>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* WHATSAPP CTA */}
        <a href={waLink("Hello Towo Global")} target="_blank" rel="noopener" className="ml-auto hidden items-center gap-2 rounded-full bg-night px-5 py-3 font-display text-[13px] font-bold uppercase tracking-widest text-gold-light sm:inline-flex md:ml-0">
          Chat with us <ArrowIcon className="h-4 w-4 -rotate-45" />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-sand md:hidden">
          <span className="block h-0.5 w-5 bg-ink shadow-[0_6px_0_#17171A,0_-6px_0_#17171A]" />
        </button>

        {/* MOBILE DROPDOWN */}
        {open && (
          <div className="absolute left-0 right-0 top-[72px] rounded-3xl border border-line bg-white p-4 shadow-xl md:hidden">
            {links.map(([href, label]) => (
              <Link key={label} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-semibold uppercase tracking-wider hover:bg-sand">{label}</Link>
            ))}
            <a href={waLink("Hello Towo Global")} target="_blank" rel="noopener" className="mt-2 block rounded-xl bg-night px-4 py-3 text-center font-display text-sm font-bold uppercase tracking-widest text-gold-light">Chat with us</a>
          </div>
        )}
      </div>
    </header>
  );
}