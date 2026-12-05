"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const field = "w-full rounded-lg border border-line bg-white px-3 py-3 text-sm text-ink";

export default function SearchBar() {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [condition, setCondition] = useState("");

  function go() {
    const q = new URLSearchParams();
    if (body) q.set("body", body);
    if (maxPrice) q.set("maxPrice", maxPrice);
    if (condition) q.set("condition", condition);
    router.push(`/${q.toString() ? "?" + q.toString() : ""}#stock`);
  }

  return (
    <div className="mt-7 grid max-w-[640px] grid-cols-2 gap-2.5 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[1fr_1fr_1fr_auto]">
      <select aria-label="Body type" className={field} value={body} onChange={(e) => setBody(e.target.value)}>
        <option value="">Body type</option><option>Sedan</option><option>SUV</option><option>Van</option>
      </select>
      <select aria-label="Price" className={field} value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
        <option value="">Any price</option><option value="20000000">Up to ₦20m</option><option value="30000000">Up to ₦30m</option><option value="40000000">Up to ₦40m</option>
      </select>
      <select aria-label="Condition" className={field} value={condition} onChange={(e) => setCondition(e.target.value)}>
        <option value="">Condition</option><option>Foreign used</option><option>Nigerian used</option>
      </select>
      <button onClick={go} className="col-span-2 rounded-lg bg-night px-6 py-3 font-semibold text-gold-light sm:col-span-1">Search</button>
    </div>
  );
}
