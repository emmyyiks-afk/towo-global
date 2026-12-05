import Link from "next/link";
import { CarArt } from "./CarArt";
import { WhatsAppIcon } from "./Icons";
import { naira } from "@/lib/format";
import { waLink } from "@/lib/site";
import { safeJsonParse } from "@/lib/json"; 
import type { Car } from "@/lib/types";

export default function CarCard({ car }: { car: Car }) {
  const title = `${car.year} ${car.make} ${car.name}`;
  
  // Get the first image from the UploadThing array, or fallback to legacy imageUrl
  const images = safeJsonParse<string[]>(car.images, []);
  const displayImage = images[0] || car.imageUrl;

  return (
    <article className="overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_8px_24px_rgba(120,90,20,.08)] transition-colors hover:border-gold">
      <Link href={`/cars/${car.slug}`} className="relative grid aspect-[16/10] place-items-center bg-gradient-to-br from-white to-[#F3EAD3] text-gold">
        <span className="absolute left-3 top-3 z-10 rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-semibold text-ink">{car.condition}</span>
        {displayImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={displayImage} 
            alt={title} 
            loading="lazy" // Added for faster page loading
            className="h-full w-full object-cover" 
          />
        ) : (
          <CarArt body={car.body} className="w-[78%]" />
        )}
      </Link>
      <div className="p-4">
        {/* Changed "Petrol" to "car.engine" so it shows the real engine type */}
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-[#B8860B]">
          {car.condition} | {car.gearbox} | {car.engine || "Petrol"}
        </div>
        
        <div className="mb-3 mt-2 flex items-center justify-between gap-2.5">
          <h3 className="font-display text-[19px] font-extrabold uppercase leading-tight tracking-tight">
            <Link href={`/cars/${car.slug}`}>{title}</Link>
          </h3>
          <span className="whitespace-nowrap rounded-lg border border-line bg-cream px-2.5 py-1.5 font-mono text-[13px] font-bold">
            {naira(car.price)}
          </span>
        </div>
        
        {/* The fixed UL block */}
        <ul className="mb-3.5 grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-xl border border-line bg-cream p-3 font-mono text-xs text-mute">
          {[car.engine, `${car.mileage.toLocaleString()} km`, car.color, car.body]
            .filter(Boolean)
            .map((t, index) => (
              <li key={index} className="flex items-center gap-2">
                <i className="h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                {t}
              </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-2.5 border-t border-line pt-3.5">
          <Link href={`/cars/${car.slug}`} className="rounded-xl border border-night px-2 py-3 text-center font-display text-xs font-bold uppercase tracking-wider">
            Specification &#8599;
          </Link>
          <a target="_blank" rel="noopener" href={waLink(`Hello Towo Global, I am interested in the ${title} (${naira(car.price)}).`)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BFE5CB] bg-[#E8F6EC] px-2 py-3 font-display text-xs font-bold uppercase tracking-wider text-[#14532D]">
            <WhatsAppIcon className="h-[18px] w-[18px] text-[#1FA855]" />WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}