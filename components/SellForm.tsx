"use client";
import { waLink } from "@/lib/site";

const input = "w-full rounded-lg border border-line bg-white px-3 py-3 text-ink";

export default function SellForm() {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(waLink(`Hello Towo Global, I want to sell or value my car: ${f.get("car")}, mileage ${f.get("km")} km. My phone: ${f.get("phone")}`), "_blank");
  }
  return (
    <form id="sell" onSubmit={submit} className="grid items-end gap-2.5 rounded-[14px] border border-line bg-white p-6 md:grid-cols-[1fr_1fr_1fr_auto]">
      <h2 className="font-display text-[clamp(30px,4vw,44px)] font-bold md:col-span-4">Sell or value your car</h2>
      <label className="grid gap-1 text-sm">Car (make, model, year)<input required name="car" placeholder="e.g. Toyota Camry 2015" className={input} /></label>
      <label className="grid gap-1 text-sm">Mileage (km)<input required name="km" placeholder="e.g. 45000" className={input} /></label>
      <label className="grid gap-1 text-sm">Your phone<input required name="phone" placeholder="080..." className={input} /></label>
      <button className="rounded-lg bg-night px-6 py-3 font-semibold text-gold-light">Get valuation</button>
    </form>
  );
}
