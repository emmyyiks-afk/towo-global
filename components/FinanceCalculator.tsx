"use client";
import { useState } from "react";
import { naira } from "@/lib/format";

export default function FinanceCalculator({ price }: { price: number }) {
  const [deposit, setDeposit] = useState(50);
  const [months, setMonths] = useState(12);
  const principal = price * (1 - deposit / 100);
  const monthly = Math.round((principal * (1 + 0.28 * (months / 12))) / months);

  return (
    <div className="mb-4 rounded-[14px] border border-line bg-white p-5">
      <h2 className="mb-3 font-display text-3xl font-bold">Finance calculator</h2>
      <label className="block text-sm">Deposit: <b>{deposit}% ({naira(Math.round((price * deposit) / 100))})</b>
        <input type="range" min={30} max={70} value={deposit} onChange={(e) => setDeposit(+e.target.value)} className="mt-2 w-full accent-gold" />
      </label>
      <label className="mt-3 block text-sm">Repay over
        <select value={months} onChange={(e) => setMonths(+e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-3">
          <option value={6}>6 months</option><option value={12}>12 months</option><option value={18}>18 months</option>
        </select>
      </label>
      <div className="mt-3 font-display text-5xl font-bold text-gold-dark">{naira(monthly)} / month</div>
      <small className="text-mute">Indicative figure only. Final terms depend on lender approval.</small>
    </div>
  );
}
