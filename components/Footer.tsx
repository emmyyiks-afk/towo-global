"use client";
import Link from "next/link";
import Image from "next/image";
import { useMode } from "@/lib/useMode";
import { SITE, waLink } from "@/lib/site";
import { ChatIcon, ClockIcon, PhoneIcon, PinIcon } from "./Icons";

export default function Footer() {
  const mode = useMode();
  const home = mode === "home";
  const links = [
    [home ? "/living" : "/", "Home"],
    [home ? "/living#ceo" : "/#ceo", "CEO Brief"],
    [home ? "/living#shop" : "/#stock", home ? "Shop" : "Our Stock"],
    ["/pathway", "Pathway"], ["/about", "About"], ["/contact", "Contact"],
    ...(home ? [] : [["/#sell", "Sell Your Car"]]),
  ];
  const row = "my-2 flex items-center gap-2.5";
  const ico = "h-[18px] w-[18px] flex-none text-gold-light";

  return (
    <footer className="mt-10 border-t-[3px] border-gold bg-night px-5 pb-8 pt-12 text-[15px] text-[#A5A8AF]">
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[2fr_1fr_1.4fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image 
  src="/images/towo-logo.png" 
  alt="Towo Global logo" 
  width={48} 
  height={48} 
  className="h-14 w-14 object-contain" 
/>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#E6E8EB]">TOWO GLOBAL</h3>
              <small className="font-mono text-[10px] font-semibold uppercase tracking-[.3em] text-gold-light">{home ? "Towo Home" : "Towo Motors"}</small>
            </div>
          </div>
          <p className="mt-4 font-serif text-[17px] italic leading-relaxed">
            {home ? "Beds, mattresses, pillows and decor that make every room feel like yours." : "Drive with total confidence. Every premium vehicle is subjected to a rigorous in-house inspection and offered at a transparent, no-surprise price."}
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-display text-xl font-bold text-[#E6E8EB]">Links</h3>
          {links.map(([href, label]) => (
            <Link key={label} href={href} className="block py-0.5 hover:text-gold-light">{label}</Link>
          ))}
        </div>
        <div>
          <h3 className="mb-2 font-display text-xl font-bold text-[#E6E8EB]">Direct contact</h3>
          <p className={row}><PinIcon className={ico} />{SITE.location}</p>
          <p className={row}><PhoneIcon className={ico} /><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
          <p className={row}><ChatIcon className={ico} /><a href={waLink("Hello Towo Global")} target="_blank" rel="noopener">Chat on WhatsApp</a></p>
          <h3 className="mb-2 mt-5 font-display text-xl font-bold text-[#E6E8EB]">Business hours</h3>
          <p className={row}><ClockIcon className={ico} />{SITE.hours}</p>
          <p className="italic">Message us before you visit so we can have it ready for you.</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1180px] text-[13px]">&copy; {new Date().getFullYear()} Towo Global.</p>
    </footer>
  );
}
