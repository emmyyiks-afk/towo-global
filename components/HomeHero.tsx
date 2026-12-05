"use client";

import { motion } from "framer-motion";
import DualCta from "./DualCta";
import ImageCarousel from "@/components/ImageCarousel"; // <-- Added the carousel

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } } };

export default function HomeHero() {
  return (
    <section className="bg-[radial-gradient(900px_420px_at_85%_0,rgba(212,160,23,.24),transparent_70%)]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-9 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:py-20">
        
        {/* LEFT SIDE: Text & Buttons */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-[18px] py-[11px] font-mono text-[13px] font-bold uppercase tracking-[.22em]">
            <i className="h-2.5 w-2.5 rounded-full bg-gold" /> Rest &bull; Relax &bull; Restyle
          </motion.span>
          <motion.div variants={item} className="mb-2.5 mt-6 font-mono text-[13px] font-bold uppercase tracking-[.38em] text-gold-dark">Ife, Nigeria</motion.div>
          <motion.h1 variants={item} className="font-display text-[clamp(44px,8vw,92px)] font-black uppercase leading-none tracking-[-.045em]">
            Towo <em className="font-serif font-medium normal-case tracking-normal text-[#B8860B]">Home</em><br />
            Beds &amp; <em className="font-serif font-medium normal-case tracking-normal text-[#B8860B]">Decor</em>
          </motion.h1>
          <motion.p variants={item} className="mt-4 max-w-[50ch] text-lg text-mute">
            Comfortable beds, quality mattresses, soft pillows and beautiful home decorations, picked to make every room feel like yours. Delivery within Nigeria.
          </motion.p>
          <motion.div variants={item} className="mt-8">
            <DualCta mode="home" />
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE: Auto-Sliding Images */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full overflow-hidden rounded-[24px] shadow-[0_20px_40px_rgba(120,90,20,.15)]"
        >
          <ImageCarousel 
            images={[
              "/images/beds/bed-1.jpg",
              "/images/beds/bed-2.jpg",
              "/images/beds/bed-3.jpg"
            ]} 
            alt="Towo Premium Beds" 
          />
        </motion.div>

      </div>
    </section>
  );
}