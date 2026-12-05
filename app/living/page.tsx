import type { Metadata } from "next";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import BrandMarquee from "@/components/BrandMarquee";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { Note } from "@/components/Eyebrow";
import Process from "@/components/Process";
import CeoBrief from "@/components/CeoBrief";
import Reviews from "@/components/Reviews";
import Reveal from "@/components/Reveal";
import ImageCarousel from "@/components/ImageCarousel"; // <-- 1. ADD THIS IMPORT
import { getProducts } from "@/lib/data";
import { waLink } from "@/lib/site";


export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Towo Home | Beds, Mattresses & Decor" };

const CATS = ["Beds", "Mattresses", "Pillows", "Decor"];
const STATS = [["Delivery", "across Nigeria"], ["Quality", "checked before dispatch"], ["Showroom", "visit and see before you buy"], ["Pay safely", "to the company account only"]];

export default async function LivingPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { category } = await searchParams;
  const products = await getProducts(category && CATS.includes(category) ? category : undefined);
  const chip = (on: boolean) => `rounded-full border px-[18px] py-2.5 text-sm font-semibold ${on ? "border-night bg-night text-gold-light" : "border-line bg-white"}`;

  return (
    <>
      <HomeHero />
      <BrandMarquee mode="home" />
      <section id="shop" className="px-5 py-14">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeader mode="home" />
          
          {/* <-- 2. ADD THE CAROUSEL HERE --> */}
          <div className="mb-12 overflow-hidden rounded-[14px]">
            <ImageCarousel 
              images={[
                "/images/beds/bed-1.jpg",
                "/images/beds/bed-2.jpg",
                "/images/beds/bed-3.jpg"
              ]} 
              alt="Towo Premium Beds" 
            />
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            <Link href="/living#shop" className={chip(!category)}>All</Link>
            {CATS.map((c) => <Link key={c} href={`/living?category=${c}#shop`} className={chip(category === c)}>{c}</Link>)}
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px]">
            {products.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 0.06}><ProductCard product={p} /></Reveal>)}
          </div>
          <Note title="Clear, fair pricing">Prices can change with the size, material and delivery distance. Message us on WhatsApp and we will confirm the final price before you pay.</Note>
        </div>
      </section>
      <section className="px-5 pb-14">
        <div className="mx-auto grid max-w-[1180px] gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([a, b]) => <div key={a} className="border-l-2 border-gold pl-3.5"><b className="block font-display text-[34px] font-bold">{a}</b><span className="text-sm text-mute">{b}</span></div>)}
        </div>
      </section>
      <Process mode="home" />
      <CeoBrief id="ceo" />
      <Reviews mode="home" />
      <section className="px-5 pb-14">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 rounded-[14px] border border-line bg-white p-6">
          <h2 className="font-display text-[clamp(26px,3.6vw,40px)] font-bold">Need a custom size or colour?</h2>
          <a target="_blank" rel="noopener" href={waLink("Hello Towo Global, I need a custom size or colour.")} className="rounded-full bg-night px-6 py-3.5 font-semibold text-gold-light">Tell us on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
