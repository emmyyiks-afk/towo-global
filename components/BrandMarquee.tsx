import Link from "next/link";
import { BedIcon } from "./Icons";
import { waLink } from "@/lib/site";

const BRANDS = [
  ["Toyota", "toyota"], ["Lexus", "lexus"], ["Honda", "honda"], ["Mercedes-Benz", "mercedes-benz"], ["Range Rover", "range-rover"], ["Ford", "ford"],
];
const CATS = [["Beds", "Beds"], ["Mattresses", "Mattresses"], ["Pillows", "Pillows"], ["Home decor", "Decor"]];

const chip = "inline-flex items-center gap-2.5 whitespace-nowrap rounded-2xl border border-line bg-white px-7 py-3 font-mono text-sm font-bold uppercase tracking-[.14em] shadow-[0_6px_16px_rgba(120,90,20,.07)] hover:border-gold";
const mask = "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] overflow-hidden";

export default function BrandMarquee({ mode }: { mode: "motors" | "home" }) {
  const brands = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  const cats = [...CATS, ...CATS, ...CATS, ...CATS, ...CATS, ...CATS];
  return (
    <div className="grid gap-3.5 border-b border-line py-6" aria-label="Shop by brand and category">
      <div className={`marquee-row ${mask}`}>
        <div className="flex w-max gap-3.5 animate-marquee">
          {brands.map(([name, file], i) => (
            <Link key={i} href={`/?make=${encodeURIComponent(name)}#stock`} aria-label={name} className={chip}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brands/${file}.webp`} alt="" className="h-[34px] w-auto max-w-[90px]" />
            </Link>
          ))}
        </div>
      </div>
      <div className={`marquee-row ${mask}`}>
        <div className="flex w-max gap-3.5 animate-marquee-rev">
          {cats.map(([label, value], i) => (
            <Link key={i} href={`/living?category=${value}#shop`} className={chip}>
              <BedIcon className="h-5 w-5 text-gold" />{label}
            </Link>
          ))}
        </div>
      </div>
      <p className="mx-4 text-center font-mono text-xs font-semibold uppercase tracking-[.14em] text-mute">
        {mode === "motors" ? "Cannot find your preferred brand? " : "Cannot find the size or style you want? "}
        <a className="text-gold-dark underline" target="_blank" rel="noopener" href={waLink(mode === "motors" ? "Hello Towo Global, I am looking for a car brand that is not on the site." : "Hello Towo Global, I am looking for an item that is not on the site.")}>
          {mode === "motors" ? "We can source it directly for you." : "We can source it for you."}
        </a>
      </p>
    </div>
  );
}
