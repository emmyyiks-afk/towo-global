"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export type Mode = "motors" | "home";

// The Motors and Home areas each have their own pages. Shared pages (About,
// Pathway, Contact) remember which side the visitor came from.
export function useMode(): Mode {
  const path = usePathname();
  const fixed: Mode | null =
    path === "/living" || path.startsWith("/shop") ? "home" : path === "/" || path.startsWith("/cars") ? "motors" : null;
  const [stored, setStored] = useState<Mode>("motors");

  useEffect(() => {
    if (fixed) localStorage.setItem("towo-mode", fixed);
    else if (localStorage.getItem("towo-mode") === "home") setStored("home");
  }, [fixed]);

  return fixed ?? stored;
}
