import type { Metadata } from "next";
import Link from "next/link";
import { BigHeading, Eyebrow } from "@/components/Eyebrow";

export const metadata: Metadata = { title: "About" };

const VALUES = [["Honest prices", "We show our price openly and confirm the final quote before you pay."], ["Quality checked", "Every car and every item is checked before it is sold."], ["Clear paperwork", "You see the documents before you pay."], ["Always reachable", "Message us on WhatsApp and we will get back to you."]];
const card = "rounded-[14px] border border-line bg-white p-5";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-14 pt-16">
      <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-[18px] py-[11px] font-mono text-[13px] font-bold uppercase tracking-[.22em]"><i className="h-2.5 w-2.5 rounded-full bg-gold" /> About us</span>
      <h1 className="mt-5 font-display text-[clamp(44px,8vw,92px)] font-black uppercase leading-none tracking-[-.045em]">Towo <em className="font-serif font-medium normal-case tracking-normal text-[#B8860B]">Global</em></h1>
      <p className="mt-4 max-w-[60ch] text-lg text-mute">Towo Global brings two businesses together under one name: Towo Motors, for clean and inspected cars, and Towo Home, for beds, mattresses, pillows and home decorations. Our promise is the same in both: honest prices, quality you can see, and service you can reach on WhatsApp.</p>

      <div className="mt-12 grid gap-[18px] sm:grid-cols-2">
        <div className={card}><h3 className="mb-1.5 font-display text-[22px] font-bold text-gold-dark">Towo Motors</h3><p className="text-mute">Premium petrol cars, inspected and documented, with instalment options.</p><Link href="/" className="mt-3 inline-block rounded-lg border border-night px-5 py-3 font-semibold">Visit Motors</Link></div>
        <div className={card}><h3 className="mb-1.5 font-display text-[22px] font-bold text-gold-dark">Towo Home</h3><p className="text-mute">Beds, mattresses, pillows and decor to make every room feel like yours.</p><Link href="/living" className="mt-3 inline-block rounded-lg border border-night px-5 py-3 font-semibold">Visit Home</Link></div>
      </div>

      <div className="mt-14">
        <Eyebrow className="mb-2.5">Our values</Eyebrow>
        <BigHeading className="mb-7">What we stand for</BigHeading>
        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([t, d]) => <div key={t} className={card}><h3 className="mb-1.5 font-display text-[22px] font-bold text-gold-dark">{t}</h3><p className="text-[15px] text-mute">{d}</p></div>)}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-line bg-white p-6">
        <h2 className="font-display text-[clamp(26px,3.6vw,40px)] font-bold">Talk to us today</h2>
        <Link href="/contact" className="rounded-full bg-night px-6 py-3.5 font-semibold text-gold-light">Contact us</Link>
      </div>
    </div>
  );
}
