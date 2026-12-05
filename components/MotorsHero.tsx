"use client";
import { motion } from "framer-motion";
import DualCta from "./DualCta";
import SearchBar from "./SearchBar";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } } };

export default function MotorsHero() {
  return (
    <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-night bg-[url('/hero-poster.jpg')] bg-cover bg-right text-white">
      <video className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_center] motion-reduce:hidden md:object-right" src="/hero.mp4" poster="/hero-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night/80 to-night/55 md:bg-gradient-to-r md:from-night/90 md:via-night/60 md:to-night/10" />
      <motion.div variants={container} initial="hidden" animate="show" className="mx-auto w-full max-w-[1180px] px-5 py-16 md:py-24">
        <div className="max-w-[860px]">
          <motion.span variants={item} className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-[18px] py-[11px] font-mono text-[13px] font-bold uppercase tracking-[.22em]">
            <i className="h-2.5 w-2.5 rounded-full bg-gold" /> Drive &bull; Trust &bull; Enjoy
          </motion.span>
          <motion.div variants={item} className="mb-2.5 mt-6 font-mono text-[13px] font-bold uppercase tracking-[.38em] text-gold-light">Ife, Nigeria</motion.div>
          <motion.h1 variants={item} className="font-display text-[clamp(44px,8vw,92px)] font-black uppercase leading-none tracking-[-.045em]">
            Towo <em className="font-serif font-medium normal-case tracking-normal text-gold-light">Motors</em><br />
            &amp; Premium <em className="font-serif font-medium normal-case tracking-normal text-gold-light">Cars</em>
          </motion.h1>
          <motion.p variants={item} className="mt-4 max-w-[52ch] text-lg text-[#D5D7DC]">
            Your trusted Nigerian home for clean, fully customs-cleared Tokunbo and Nigerian-used petrol cars. Every car is inspected, documented and priced openly. Pay in full or spread it over months.
          </motion.p>
          <motion.div variants={item}><DualCta mode="motors" /></motion.div>
          <motion.div variants={item}><SearchBar /></motion.div>
        </div>
      </motion.div>
    </section>
  );
}
