import Link from "next/link";
import MotorsHero from "@/components/MotorsHero";
import BrandMarquee from "@/components/BrandMarquee";
import SectionHeader from "@/components/SectionHeader";
import CarCard from "@/components/CarCard";
import { BigHeading, Eyebrow, Note } from "@/components/Eyebrow";
import Process from "@/components/Process";
import CeoBrief from "@/components/CeoBrief";
import Reviews from "@/components/Reviews";
import SellForm from "@/components/SellForm";
import Reveal from "@/components/Reveal";
import { getCars } from "@/lib/data";

type SP = Promise<Record<string, string | undefined>>;

const STATS = [["120-point", "inspection on every car"], ["Customs", "duty papers shown before payment"], ["7 days", "to have your own mechanic check it"], ["Pay safely", "to the company account only"]];
const SERVICES = [["Buy a car", "Browse, test drive and reserve with a refundable deposit."], ["Part exchange", "Trade in your current car against a new purchase."], ["Car sourcing", "Tell us the car you want and we will find it."], ["Delivery", "Safe delivery to your address across Nigeria."]];

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const filters = { make: sp.make, body: sp.body, condition: sp.condition, maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined };
  const cars = await getCars(filters);
  const active = Object.values(filters).some(Boolean);

  return (
    <>
      <MotorsHero />
      <BrandMarquee mode="motors" />
      <section id="stock" className="px-5 py-14">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeader mode="motors" />
          {active && (
            <p className="mb-5 text-sm text-mute">Showing {cars.length} matching {cars.length === 1 ? "car" : "cars"}. <Link href="/#stock" className="font-semibold text-gold-dark underline">Clear filters</Link></p>
          )}
          {cars.length ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px]">
              {cars.map((c, i) => <Reveal key={c.id} delay={(i % 4) * 0.06}><CarCard car={c} /></Reveal>)}
            </div>
          ) : (
            <p className="text-mute">No cars match that search right now. <a className="font-semibold text-gold-dark underline" href="/#stock">See all cars</a> or message us on WhatsApp and we will find one for you.</p>
          )}
          <Note title="Transparent estimates">These are our current prices. Exchange rates, duties and delivery costs can change, so message us on WhatsApp and we will confirm the final quote before you pay.</Note>
        </div>
      </section>

      <section className="px-5 pb-14">
        <div className="mx-auto grid max-w-[1180px] gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([a, b]) => (
            <div key={a} className="border-l-2 border-gold pl-3.5"><b className="block font-display text-[34px] font-bold">{a}</b><span className="text-sm text-mute">{b}</span></div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-14">
        <div className="mx-auto max-w-[1180px]">
          <Eyebrow className="mb-2.5">What we do</Eyebrow>
          <BigHeading className="mb-7">Services</BigHeading>
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(([t, d]) => (
              <div key={t} className="rounded-[14px] border border-line bg-white p-5"><h3 className="mb-1.5 font-display text-[22px] font-bold text-gold-dark">{t}</h3><p className="text-[15px] text-mute">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Process mode="motors" />
      <CeoBrief id="ceo" />
      <Reviews mode="motors" />
      <section className="px-5 pb-14"><div className="mx-auto max-w-[1180px]"><SellForm /></div></section>
    </>
  );
}
