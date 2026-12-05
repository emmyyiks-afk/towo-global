"use client";
import { motion, useReducedMotion } from "framer-motion";

// Animated picture for the CEO Briefing: with an agent a fee is added to the
// price; with Towo Global, the real seller, the price stays the same.
const T = 10;
const loop = { duration: T, repeat: Infinity, ease: "easeInOut" as const };

export default function PriceExplainer() {
  const still = useReducedMotion();
  const chip = "absolute top-1/2 z-10 rounded-full px-2.5 py-1.5 font-mono text-[11px] font-bold sm:text-xs";
  const node = "absolute top-1/2 z-[2] min-w-[56px] -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-[#17171A] px-1 py-2.5 text-center font-display text-[10px] font-extrabold uppercase tracking-wider sm:min-w-[70px] sm:text-[11px]";

  return (
    <div role="img" aria-label="With an agent, an extra agent fee is added to the price. With Towo Global, the real seller, the price stays the same and no agent fee is added."
      className="flex min-h-[380px] flex-col justify-between gap-4 overflow-hidden rounded-[22px] border border-line bg-night bg-[radial-gradient(500px_260px_at_80%_0,rgba(212,160,23,.25),transparent_70%)] p-4 text-white shadow-[0_24px_50px_rgba(120,90,20,.18)] sm:p-[22px]">
      {/* Row 1: through an agent */}
      <div className="grid gap-2">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[.16em] text-[#9A9DA4] sm:text-[11px]"><span className="mr-2 text-red-400">&#10005;</span>Through an agent</div>
        <div className="relative h-[84px]">
          <i className="absolute left-[11%] top-1/2 w-[78%] border-t-2 border-dashed border-white/30" />
          <span className={`${node} border-white/20`} style={{ left: "11%" }}>Seller</span>
          <span className={`${node} border-red-400`} style={{ left: "50%" }}>
            Agent
            <motion.em initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0], scale: [0.6, 0.6, 1, 1, 1, 1] }} transition={{ ...loop, times: [0, 0.28, 0.36, 0.92, 0.98, 1] }}
              className="absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-red-500 px-2 py-0.5 font-mono text-[10px] font-bold not-italic tracking-wide">+ agent fee</motion.em>
          </span>
          <span className={`${node} border-white/20`} style={{ left: "89%" }}>You</span>
          {!still && (
            <motion.b className={`${chip} bg-gold-light text-night`} style={{ x: "-50%", y: "-50%" }}
              animate={{ left: ["26%", "26%", "31%", "34%", "34%"], opacity: [0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.06, 0.28, 0.34, 1] }}>&#8358;24.5m</motion.b>
          )}
          <motion.b className={`${chip} bg-red-500 text-white`} style={{ x: "-50%", y: "-50%", left: "67%" }}
            animate={still ? { opacity: 1 } : { left: ["60%", "60%", "60%", "67%", "67%", "67%", "67%"], opacity: [0, 0, 1, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.32, 0.38, 0.6, 0.92, 0.98, 1] }}>&#8358;24.5m + fee</motion.b>
        </div>
        <motion.div className="font-mono text-xs font-bold uppercase tracking-widest text-red-400" animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.6, 0.68, 0.92, 0.98, 1] }}>Price goes up</motion.div>
      </div>

      {/* Row 2: with Towo Global */}
      <div className="grid gap-2">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[.16em] text-gold-light sm:text-[11px]"><span className="mr-2 text-green-400">&#10003;</span>With Towo Global, the real seller</div>
        <div className="relative h-[84px]">
          <i className="absolute left-[18%] top-1/2 w-[64%] border-t-2 border-dashed border-gold-light/70" />
          <span className={`${node} border-gold-light text-gold-light`} style={{ left: "18%" }}>Towo Global</span>
          <span className={`${node} border-white/20`} style={{ left: "82%" }}>You</span>
          <motion.b className={`${chip} bg-gold-light text-night`} style={{ x: "-50%", y: "-50%", left: "62%" }}
            animate={still ? { opacity: 1 } : { left: ["34%", "34%", "62%", "62%", "62%", "62%"], opacity: [0, 1, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.06, 0.5, 0.92, 0.98, 1] }}>&#8358;24.5m</motion.b>
        </div>
        <motion.div className="font-mono text-xs font-bold uppercase tracking-widest text-green-400" animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.48, 0.56, 0.92, 0.98, 1] }}>Same price. No agent fee.</motion.div>
      </div>

      <p className="border-t border-white/20 pt-3.5 text-center font-serif text-[17px] italic leading-snug text-[#E6E8EB]">No middleman. No agent money added to what you pay.</p>
    </div>
  );
}
