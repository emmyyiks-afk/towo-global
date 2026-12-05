"use client";
import { motion } from "framer-motion";
import { Eyebrow, BigHeading } from "@/components/Eyebrow";
import { useMode } from "@/lib/useMode";
import { waLink } from "@/lib/site";

const PW = {
  motors: [
    ["Reach out", "Send us a message on WhatsApp with the car you want, or tell us your budget and what you need the car for."],
    ["Sourcing and review", "We look for the best options and send you detailed photos and short videos so you can review them calmly."],
    ["Inspection and papers", "Come and inspect the car yourself. We show you the customs papers and documents before any payment."],
    ["Safe payment", "Pay in full or in instalments, to the company account only. We confirm the final price first."],
    ["Handover and delivery", "Collect the car from our showroom, or we deliver it safely to your address."],
  ],
  home: [
    ["Reach out", "Message us on WhatsApp with the item you want, or tell us about the room you are setting up."],
    ["Choose size and colour", "We share photos and confirm the size, colour and firmness that suit you."],
    ["Confirm and pay", "We confirm availability and the final price. You pay to the company account only."],
    ["Delivery and set-up", "We deliver to your address across Nigeria, or you can collect from the showroom."],
  ],
};

export default function PathwayPage() {
  const mode = useMode();
  return (
    <div className="px-5 pb-16 pt-16">
      <div className="mx-auto max-w-[900px] text-center">
        <Eyebrow className="mb-2.5">Our {mode === "home" ? "ordering" : "buying"} process</Eyebrow>
        <BigHeading>Simple. Fast. Reliable.</BigHeading>
        <p className="mx-auto mb-10 mt-3.5 max-w-[62ch] font-serif text-[19px] italic leading-relaxed text-mute">From your first message to the final handover, we keep every step clear, so you always know what is happening and what comes next.</p>
      </div>
      <div className="relative mx-auto grid max-w-[900px] gap-5 pl-10 before:absolute before:bottom-5 before:left-[7px] before:top-5 before:w-0.5 before:bg-[#EBDDC3] sm:pl-[58px] sm:before:left-[15px]">
        {PW[mode].map(([t, d], i) => (
          <motion.div key={t} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
            className="relative grid gap-1.5 rounded-[20px] border border-line bg-white p-6 shadow-[0_8px_22px_rgba(120,90,20,.06)] sm:grid-cols-[140px_1fr] sm:gap-5">
            <i className="absolute -left-[34px] top-8 h-[18px] w-[18px] rounded-full border-2 border-[#EBDDC3] bg-white shadow-[inset_0_0_0_4px_#C99A12] sm:-left-[52px]" />
            <div className="font-mono text-5xl font-bold leading-none text-[#F0E3CC] sm:text-7xl">0{i + 1}</div>
            <div>
              <h3 className="mb-2 font-display text-[22px] font-extrabold uppercase tracking-wide">{t}</h3>
              <p className="mb-3 text-mute">{d}</p>
              <span className="inline-block rounded-full border border-[#BFE5CB] bg-[#E8F6EC] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-[#14532D]">&#10003; We handle this step</span>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-9 text-center">
        <a target="_blank" rel="noopener" href={waLink("Hello Towo Global, I would like to get started.")} className="inline-block rounded-lg bg-night px-6 py-3.5 font-semibold text-gold-light">Start on WhatsApp</a>
      </div>
    </div>
  );
}
