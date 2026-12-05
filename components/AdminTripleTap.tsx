"use client";

import { useRouter } from "next/navigation";
import { useState, useRef } from "react";

export default function AdminTripleTap({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [clicks, setClicks] = useState(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    if (clickTimer.current) clearTimeout(clickTimer.current);
    
    const next = clicks + 1;
    setClicks(next);

    // If tapped 3 times within 800ms, go to admin
    if (next >= 3) {
      router.push("/towo-admin/login");
      return;
    }

    // Reset counter if they stop tapping for 800ms
    clickTimer.current = setTimeout(() => setClicks(0), 800);
  };

  return (
    <div onClick={handleClick} className="cursor-pointer select-none">
      {children}
    </div>
  );
}