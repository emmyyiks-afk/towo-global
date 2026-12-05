import Link from "next/link";
import { BedIcon, CarIcon } from "./Icons";

export default function SectionHeader({ mode, id }: { mode: "motors" | "home"; id?: string }) {
  const m = mode === "motors";
  const seg = "inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-display text-[13px] font-bold uppercase tracking-widest";
  return (
    <div id={id} className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div>
        <div className="mb-2.5 font-mono text-[13px] font-bold uppercase tracking-[.4em] text-[#B8860B]">Explore our collection</div>
        <h2 className="font-display text-[clamp(34px,5.5vw,62px)] font-black uppercase leading-none tracking-[-.04em]">{m ? "Top selection" : "Home essentials"}</h2>
        <p className="mt-2.5 text-mute">{m ? "Every listing shows the real price, mileage and condition." : "Beds, mattresses, pillows and home decorations. Prices in naira."}</p>
      </div>
      <div className="flex gap-1 rounded-full border border-line bg-sand p-1.5 max-sm:w-full">
        <Link href="/#stock" className={`${seg} max-sm:flex-1 max-sm:justify-center ${m ? "bg-night text-gold-light" : "text-mute"}`}><CarIcon className="h-[18px] w-[18px]" />Luxury cars</Link>
        <Link href="/living#shop" className={`${seg} max-sm:flex-1 max-sm:justify-center ${m ? "text-mute" : "bg-night text-gold-light"}`}><BedIcon className="h-[18px] w-[18px]" />Home &amp; bedding</Link>
      </div>
    </div>
  );
}
