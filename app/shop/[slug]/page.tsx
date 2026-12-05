import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/CarArt";
import ProductCard from "@/components/ProductCard";
import { getProduct, getProducts } from "@/lib/data";
import { naira } from "@/lib/format";
import { waLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const DESC: Record<string, string> = {
  Beds: "A solid, comfortable bed built to last. Choose your size and colour and we deliver it to you.",
  Mattresses: "Supportive comfort for a good night of sleep. Ask us about sizes and firmness.",
  Pillows: "Soft, supportive pillows that keep their shape night after night.",
  Decor: "A finishing touch that makes your room feel complete.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return { title: p ? p.name : "Product not found" };
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();
  const similar = (await getProducts()).filter((x) => x.slug !== p.slug).slice(0, 3);
  const btn = "block rounded-lg px-4 py-3.5 text-center font-semibold";

  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-14">
      <nav className="my-5 text-sm text-mute"><Link href="/living">Towo Home</Link> / <Link href="/living#shop">Shop</Link> / {p.name}</nav>
      <div className="grid gap-7 md:grid-cols-[1.25fr_1fr]">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[14px] border border-line bg-gradient-to-br from-white to-[#F3EAD3] text-gold">
          <span className="absolute left-3 top-3 rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-semibold text-ink">{p.category}</span>
          {p.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
          ) : (
            <ProductArt icon={p.icon} className="w-[52%]" />
          )}
        </div>
        <div>
          <div className="mb-4 rounded-[14px] border border-line bg-white p-5">
            <h1 className="font-display text-4xl font-bold leading-tight">{p.name}</h1>
            <p className="my-1 text-mute">{p.category} &middot; Quality checked</p>
            <div className="font-display text-5xl font-bold text-gold-dark">{naira(p.price)}</div>
            <p className="mt-2 text-mute">{DESC[p.category]}</p>
            <div className="mt-3.5 grid gap-2.5">
              <a target="_blank" rel="noopener" className={`${btn} bg-night text-gold-light`} href={waLink(`Hello Towo Global, I would like to order: ${p.name} (${naira(p.price)}).`)}>Order on WhatsApp</a>
              <a target="_blank" rel="noopener" className={`${btn} border border-night`} href={waLink(`Hello Towo Global, please send me more photos and sizes for: ${p.name}`)}>Ask for photos and sizes</a>
            </div>
          </div>
          <div className="rounded-[14px] border border-line bg-white p-5"><b>Good to know</b><p className="mt-1.5 text-mute">Delivery across Nigeria. Visit our showroom to see it first. Pay to the company account only.</p></div>
        </div>
      </div>
      <section className="py-10">
        <h2 className="mb-4 font-display text-3xl font-bold">You may also like</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px]">{similar.map((x) => <ProductCard key={x.id} product={x} />)}</div>
      </section>
    </div>
  );
}
