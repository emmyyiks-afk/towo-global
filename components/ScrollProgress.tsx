"use client";
import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
      className="fixed right-0 top-0 z-[60] h-screen w-1 rounded-b bg-gradient-to-b from-gold-light to-gold"
    />
  );
}
