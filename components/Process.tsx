import Link from "next/link";
import { BigHeading, Eyebrow } from "./Eyebrow";
import Reveal from "./Reveal";

const STEPS = {
  motors: [
    ["01", "Choose and enquire", "Pick a car you like and message us on WhatsApp. We answer your questions and send more photos."],
    ["02", "Inspect and verify", "Come and see the car, or ask for photos and videos. We show you the customs papers and documents."],
    ["03", "Pay safely", "Pay in full or in instalments, to the company account only. We confirm the final price first."],
    ["04", "Collect or deliver", "Pick up from our showroom, or we deliver the car safely to your address."],
  ],
  home: [
    ["01", "Choose your items", "Browse beds, mattresses, pillows and decor, then message us on WhatsApp."],
    ["02", "Confirm size and colour", "Tell us the size, colour and firmness you want. We confirm it is available."],
    ["03", "Pay safely", "Pay to the company account only. We confirm the final price first."],
    ["04", "Delivery and set-up", "We deliver to your address across Nigeria, or you can collect from the showroom."],
  ],
};

export default function Process({ mode }: { mode: "motors" | "home" }) {
  return (
    <section className="px-5 py-14">
      <div className="mx-auto max-w-[1180px] text-center">
        <Eyebrow className="mb-2.5">Our process</Eyebrow>
        <BigHeading>Simple. Fast. Reliable.</BigHeading>
        <p className="mx-auto mb-8 mt-3.5 max-w-[62ch] font-serif text-[19px] italic leading-relaxed text-mute">
          From your first message to the final handover, we keep every step clear so you always know what happens next.
        </p>
        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {STEPS[mode].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-white p-5">
                <b className="font-mono text-sm tracking-[.2em] text-[#B8860B]">{n}</b>
                <h3 className="mb-1.5 mt-2.5 font-display text-[19px] font-extrabold uppercase leading-tight">{t}</h3>
                <p className="text-[15px] text-mute">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link href="/pathway" className="mt-6 inline-block rounded-lg border border-night px-5 py-3 font-semibold">See the full pathway</Link>
      </div>
    </section>
  );
}
