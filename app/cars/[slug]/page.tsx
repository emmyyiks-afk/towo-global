import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CarCard from "@/components/CarCard";
import ImageGallery from "@/components/ImageGallery"; // <-- Imported the new interactive gallery
import { getCar, getCars } from "@/lib/data";
import { naira } from "@/lib/format";
import { waLink } from "@/lib/site";
import { safeJsonParse } from "@/lib/json";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const car = await getCar((await params).slug);
  return { title: car ? `${car.year} ${car.make} ${car.name}` : "Car not found" };
}

export default async function CarPage({ params }: Props) {
  const car = await getCar((await params).slug);
  if (!car) notFound();
  
  const title = `${car.year} ${car.make} ${car.name}`;
  const similar = (await getCars()).filter((c) => c.slug !== car.slug).slice(0, 3);
  const btn = "block rounded-lg px-4 py-3.5 text-center font-semibold";
  
  // Parse features and images (cast because getCar's return type omits them)
  const extra = car as typeof car & { features?: string | null; images?: string | null };
  const features = safeJsonParse<string[]>(extra.features, []);
  const images = safeJsonParse<string[]>(extra.images, []);

  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-14">
      <nav className="my-5 text-sm text-mute">
        <Link href="/">Home</Link> / <Link href="/#stock">Our stock</Link> / {title}
      </nav>

      <div className="grid gap-7 md:grid-cols-[1.25fr_1fr]">
        
        {/* --- LEFT SIDE: INTERACTIVE PHOTO GALLERY --- */}
        <div className="space-y-3">
          <ImageGallery images={images} title={title} />
        </div>

        {/* --- RIGHT SIDE: DETAILS & CTA --- */}
        <div>
          <div className="mb-4 rounded-[14px] border border-line bg-white p-5">
            <h1 className="font-display text-4xl font-bold leading-tight">{title}</h1>
            <p className="my-1 text-mute">{car.engine || "Petrol"} &middot; {car.mileage.toLocaleString()} km &middot; {car.gearbox}</p>
            
            <div className="font-display text-5xl font-bold text-gold-dark mt-4">{naira(car.price)}</div>
            
            <div className="mt-5 grid gap-2.5">
              <a target="_blank" rel="noopener" className={`${btn} bg-night text-gold-light`} href={waLink(`Hello Towo Global, I would like to book a test drive for the ${title}.`)}>
                Book a test drive
              </a>
              <a target="_blank" rel="noopener" className={`${btn} border border-night`} href={waLink(`Hello Towo Global, I would like to reserve the ${title}.`)}>
                Reserve with {naira(500000)} deposit (refundable)
              </a>
              <a target="_blank" rel="noopener" className={`${btn} border border-night`} href={waLink(`Hello Towo Global, please tell me about instalment payment for the ${title}.`)}>
                Ask about instalments
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- CAR OVERVIEW GRID --- */}
      <section className="py-7">
        <h2 className="mb-3 font-display text-3xl font-bold">Car overview</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
          {[
            ["Year", car.year], 
            ["Mileage", `${car.mileage.toLocaleString()} km`], 
            ["Fuel", "Petrol"], 
            ["Gearbox", car.gearbox || "N/A"], 
            ["Body", car.body || "N/A"], 
            ["Colour", car.color || "N/A"]
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-white p-3.5">
              <span className="block text-[13px] text-mute">{k}</span>
              <b className="text-[17px]">{v}</b>
            </div>
          ))}
        </div>
      </section>

      {/* --- WRITE-UP & FEATURES --- */}
      <section className="py-7 grid gap-6 md:grid-cols-2">
        
        {/* Write-up */}
        <div>
          <h2 className="mb-3 font-display text-3xl font-bold">About this car</h2>
          <div className="rounded-[14px] border border-line bg-white p-6 h-full">
            <p className="whitespace-pre-wrap text-mute leading-relaxed">
              {car.description || "No write-up provided for this vehicle yet. Please contact us for full details on its condition and history."}
            </p>
          </div>
        </div>

        {/* Features */}
        <div>
          <h2 className="mb-3 font-display text-3xl font-bold">Features & Specs</h2>
          <div className="rounded-[14px] border border-line bg-white p-6 h-full">
            {features.length > 0 ? (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                    <span className="text-gold-dark mt-0.5">✓</span> {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mute">Contact us for the full list of features.</p>
            )}
          </div>
        </div>

      </section>

      {/* --- TRUST SECTION --- */}
      <section className="py-7">
        <h2 className="mb-3 font-display text-3xl font-bold">Checked before you pay</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
          {[
            ["Customs papers", "Duty documents available to view"], 
            ["Inspection", "120-point check completed"], 
            ["Engine and gearbox", "Road tested by our technicians"], 
            ["Your own mechanic", "Welcome to inspect within 7 days"]
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line bg-white p-3.5">
              <b className="text-gold-dark">{t}</b><br />{d}
            </div>
          ))}
        </div>
      </section>

      {/* --- SIMILAR CARS --- */}
      <section className="py-7">
        <h2 className="mb-2 font-display text-3xl font-bold">You may also like</h2>
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px]">
          {similar.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>
    </div>
  );
}