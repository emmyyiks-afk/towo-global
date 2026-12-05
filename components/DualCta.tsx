import Link from "next/link";
import { ArrowIcon, BedIcon, CarIcon, ShieldIcon } from "./Icons";

export default function DualCta({ mode }: { mode: "motors" | "home" }) {
  const m = mode === "motors";
  const trust = m ? ["Customs papers shown", "Inspected and documented", "Pay in instalments"] : ["Quality checked", "Delivery across Nigeria", "Visit our showroom"];
  const base = "group inline-flex h-[62px] items-center gap-3 rounded-2xl px-6 font-display text-sm font-bold uppercase tracking-[.12em] shadow-[0_10px_24px_rgba(0,0,0,.22)] transition-transform hover:-translate-y-0.5 max-sm:w-full max-sm:justify-center";
  return (
    <>
      <div className="mb-5 mt-7 flex flex-wrap gap-3.5">
        <Link href={m ? "/#stock" : "/"} className={`${base} border ${m ? "border-gold-light/70 bg-white/10 backdrop-blur" : "border-white/20 bg-night"} text-gold-light`}>
          <CarIcon className="h-[22px] w-[22px]" /> Browse cars <ArrowIcon className="h-[22px] w-[22px] transition-transform group-hover:translate-x-1" />
        </Link>
        <Link href={m ? "/living" : "/living#shop"} className={`${base} bg-gradient-to-br from-gold-light to-gold text-night`}>
          <BedIcon className="h-[22px] w-[22px]" /> Shop home &amp; bedding <ArrowIcon className="h-[22px] w-[22px] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className={`flex flex-wrap gap-x-7 gap-y-3 border-t pt-4 font-mono text-xs font-semibold uppercase tracking-[.14em] ${m ? "border-white/20 text-[#D5D7DC]" : "border-line text-mute"}`}>
        {trust.map((t) => (
          <span key={t} className="inline-flex items-center gap-2">
            <ShieldIcon className={`h-4 w-4 ${m ? "text-gold-light" : "text-gold-dark"}`} /> {t}
          </span>
        ))}
      </div>
    </>
  );
}
