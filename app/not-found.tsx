import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[700px] px-5 py-24 text-center">
      <h1 className="font-display text-6xl font-black uppercase">Not found</h1>
      <p className="mt-3 text-mute">We could not find that page. It may have been sold or moved.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-lg bg-night px-5 py-3 font-semibold text-gold-light">Towo Motors</Link>
        <Link href="/living" className="rounded-lg border border-night px-5 py-3 font-semibold">Towo Home</Link>
      </div>
    </div>
  );
}
