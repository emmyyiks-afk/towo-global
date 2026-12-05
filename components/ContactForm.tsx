"use client";
import { waLink } from "@/lib/site";

const input = "w-full rounded-lg border border-line bg-white px-3 py-3 text-ink";

export default function ContactForm() {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(waLink(`Hello Towo Global, my name is ${f.get("name")} (${f.get("phone")}). Interested in: ${f.get("topic")}. ${f.get("message")}`), "_blank");
  }
  return (
    <form onSubmit={submit} className="rounded-[14px] border border-line bg-white p-5">
      <h2 className="mb-4 font-display text-3xl font-bold">Send a message</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm text-mute">Your name<input required name="name" className={input} /></label>
        <label className="grid gap-1 text-sm text-mute">Your phone<input required name="phone" className={input} /></label>
        <label className="grid gap-1 text-sm text-mute sm:col-span-2">I am interested in
          <select name="topic" className={input}><option>Cars</option><option>Beds and home decor</option><option>Selling my car</option><option>Something else</option></select>
        </label>
        <label className="grid gap-1 text-sm text-mute sm:col-span-2">Message<input required name="message" className={input} /></label>
        <button className="rounded-lg bg-night px-6 py-3 font-semibold text-gold-light sm:col-span-2">Send on WhatsApp</button>
      </div>
    </form>
  );
}
