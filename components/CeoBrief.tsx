import { BigHeading, Eyebrow } from "./Eyebrow";
import PriceExplainer from "./PriceExplainer";
import Reveal from "./Reveal";
import { OWNER } from "@/lib/site";

export default function CeoBrief({ id = "ceo" }: { id?: string }) {
  return (
    <section id={id} className="px-5 pb-14">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <Eyebrow className="mb-2.5">Leadership insight</Eyebrow>
          <BigHeading>CEO Briefing</BigHeading>
          <div className="mx-auto mt-[18px] h-[3px] w-[72px] rounded bg-gold" />
          <p className="mx-auto mb-9 mt-3.5 font-serif text-[19px] italic text-mute">Direct dealing, careful checks, and a promise we keep.</p>
        </div>
        <div className="grid items-center gap-9 md:grid-cols-2">
          <Reveal>
            <Eyebrow className="mb-3">Personal guarantee</Eyebrow>
            <h3 className="font-display text-[clamp(26px,3.6vw,42px)] font-black uppercase leading-none tracking-[-.04em]">We are the real seller, not an agent</h3>
            <blockquote className="my-5 border-l-4 border-gold bg-gradient-to-r from-gold/10 to-transparent px-[22px] py-5 font-serif text-[22px] italic leading-relaxed">
              You buy directly from us, so no agent money is added to the price of what you buy. Every car and every item is checked by our own team before it reaches you.
            </blockquote>
            <p className="text-mute">A middleman can add a fee that you never see. With us there is no middleman: you deal with us from your first message to the final handover, and we explain the price clearly before you pay.</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <div>
                <b className="block font-display text-[17px] font-extrabold uppercase tracking-wide">{OWNER.name || "Towo Global"}</b>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-[#B8860B]">{OWNER.name ? OWNER.role : "The promise we keep"}</span>
              </div>
              {OWNER.name && <i className="font-serif text-4xl font-medium italic text-gold-dark">{OWNER.name}</i>}
            </div>
          </Reveal>
          <Reveal delay={0.1}><PriceExplainer /></Reveal>
        </div>
      </div>
    </section>
  );
}
