import Link from "next/link";
import { logout } from "./login/actions";

export default function AdminHome() {
  return (
    <div className="min-h-screen bg-night px-6 py-10 text-cream">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h1 className="font-display text-2xl font-bold text-gold-light">Towo Admin</h1>
          <form action={logout}>
            <button className="text-sm text-cream/60 hover:text-cream">Sign out</button>
          </form>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/towo-admin/cars"
            className="rounded-xl border border-white/10 bg-ink p-6 hover:border-gold-light"
          >
            <p className="text-xs uppercase tracking-widest text-cream/40">Towo Motors</p>
            <p className="mt-2 font-display text-xl font-bold text-gold-light">
              Cars →
            </p>
            <p className="mt-1 text-sm text-cream/50">Add or delete vehicles</p>
          </Link>

          <Link
            href="/towo-admin/products"
            className="rounded-xl border border-white/10 bg-ink p-6 hover:border-gold-light"
          >
            <p className="text-xs uppercase tracking-widest text-cream/40">Towo Home</p>
            <p className="mt-2 font-display text-xl font-bold text-gold-light">
              Home products →
            </p>
            <p className="mt-1 text-sm text-cream/50">Beds, mattresses, decor</p>
          </Link>
        </div>
      </div>
    </div>
  );
}