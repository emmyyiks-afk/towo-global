"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMode } from "@/lib/useMode";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const TEXTS = {
  motors: ["Ask about any car", "Delivery questions?", "Need help choosing?", "Want to sell your car?"],
  home: ["Looking for a bed?", "Need a custom size?", "Delivery questions?", "Need help choosing?"],
};

export default function WhatsAppFab() {
  const mode = useMode();
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => n + 1), 5200);
    return () => clearInterval(t);
  }, []);
  const list = TEXTS[mode];
  const text = list[i % list.length];

  return (
    <div className="fixed bottom-[calc(18px+env(safe-area-inset-bottom))] right-[18px] z-40 flex flex-col items-end gap-3">
      <AnimatePresence mode="wait">
        <motion.div key={text} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.35 }}
          className="relative hidden rounded-2xl border border-line bg-white px-4 py-2.5 text-[15px] font-semibold shadow-lg sm:block">
          {text}
          <span className="absolute -bottom-[7px] right-6 h-3 w-3 rotate-45 border-b border-r border-line bg-white" />
        </motion.div>
      </AnimatePresence>
      <motion.a href={waLink("Hello Towo Global")} target="_blank" rel="noopener" aria-label="Chat with Towo Global on WhatsApp" whileHover={{ y: -3 }}
        animate={{ boxShadow: ["0 10px 26px rgba(18,140,74,.45),0 0 0 3px #fff,0 0 0 3px rgba(37,211,102,.55)", "0 10px 26px rgba(18,140,74,.45),0 0 0 3px #fff,0 0 0 20px rgba(37,211,102,0)"] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        className="grid h-[60px] w-[60px] place-items-center rounded-full bg-gradient-to-br from-[#2EE36F] to-[#128C4A] text-white">
        <WhatsAppIcon className="h-8 w-8" />
      </motion.a>
    </div>
  );
}
