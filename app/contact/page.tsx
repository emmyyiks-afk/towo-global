import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Eyebrow } from "@/components/Eyebrow";
import { SITE, SOCIALS, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };
const card = "rounded-[14px] border border-line bg-white p-5";
const outline = "mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-night px-5 py-3 font-semibold";

export default function ContactPage() {
  return (
    <div className="px-5 pb-16 pt-16">
      <div className="mx-auto max-w-[900px] text-center">
        <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-[18px] py-[11px] font-mono text-[13px] font-bold uppercase tracking-[.22em]"><i className="h-2.5 w-2.5 rounded-full bg-gold" /> Talk to us directly</span>
        <h1 className="mb-3.5 mt-5 font-display text-[clamp(44px,8vw,92px)] font-black uppercase leading-none tracking-[-.045em]">Ready to <em className="font-serif font-medium normal-case tracking-normal text-[#B8860B]">get started?</em></h1>
        <p className="mx-auto mb-6 max-w-[50ch] font-serif text-[19px] italic text-mute">Message us on WhatsApp and we will answer your questions, send photos and give you a clear price. No pressure.</p>
        <a target="_blank" rel="noopener" href={waLink("Hello Towo Global")} className="inline-flex h-[62px] items-center gap-3 rounded-2xl bg-night px-6 font-display text-sm font-bold uppercase tracking-[.12em] text-gold-light shadow-lg">
          <ChatIcon className="h-[22px] w-[22px]" /> Chat on WhatsApp <ArrowIcon className="h-[22px] w-[22px]" />
        </a>
        <div className="mt-5 flex items-center justify-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[.14em] text-mute"><i className="h-[9px] w-[9px] rounded-full bg-green-500" />Available {SITE.hours}</div>
      </div>

      {SOCIALS.length > 0 && (
        <div className="mx-auto mt-12 max-w-[900px]">
          <Eyebrow className="mb-4 text-center">Connect with us</Eyebrow>
          <div className="grid gap-[18px] sm:grid-cols-3">
            {SOCIALS.map((s) => <div key={s.name} className={card}><h3 className="font-display text-[22px] font-bold text-gold-dark">{s.name}</h3><p className="text-mute">{s.handle}</p><a className={outline} target="_blank" rel="noopener" href={s.url}>Open</a></div>)}
          </div>
        </div>
      )}

      <div className="mx-auto mt-12 grid max-w-[900px] gap-[18px] sm:grid-cols-2">
        <div className={card}><h3 className="font-display text-[22px] font-bold text-gold-dark">Call us</h3><p className="text-mute">{SITE.phone}</p><a className={outline} href={`tel:${SITE.tel}`}><PhoneIcon className="h-4 w-4" />Call now</a></div>
        <div className={card}><h3 className="font-display text-[22px] font-bold text-gold-dark">Find us</h3><p className="text-mute">{SITE.location}, with delivery across Nigeria.</p><a className={outline} target="_blank" rel="noopener" href={SITE.mapsUrl}><PinIcon className="h-4 w-4" />View on Google Maps</a></div>
      </div>
      <div className="mx-auto mt-6 max-w-[760px]"><ContactForm /></div>
    </div>
  );
}
