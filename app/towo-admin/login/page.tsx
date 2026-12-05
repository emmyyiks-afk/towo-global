import type { Metadata } from "next";
import { login } from "./actions";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false, nocache: true },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const sp = await searchParams;
  const error = sp.error;
  const next = sp.next ?? "/towo-admin";

  return (
    <div className="flex min-h-screen items-center justify-center bg-night px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold-light/70">Towo</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-cream">
            Admin sign in
          </h1>
        </div>

        <form action={login} className="space-y-4">
          <input type="hidden" name="next" value={next} />
          <input
            type="password"
            name="password"
            required
            autoFocus
            placeholder="Password"
            className="w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-cream outline-none focus:border-gold-light"
          />
          {error === "1" && <p className="text-sm text-red-400">Wrong password. Try again.</p>}
          {error === "config" && (
            <p className="text-sm text-red-400">Admin password not configured on the server.</p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-gold py-3 font-semibold text-black transition-colors hover:bg-gold-light"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}