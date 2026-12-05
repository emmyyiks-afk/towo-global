import Link from "next/link";
import { ProductArt } from "./CarArt";
import { WhatsAppIcon } from "./Icons";
import { naira } from "@/lib/format";
import { waLink } from "@/lib/site";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_8px_24px_rgba(120,90,20,.08)] transition-colors hover:border-gold">
      <Link href={`/shop/${product.slug}`} className="relative grid aspect-[16/10] place-items-center bg-gradient-to-br from-white to-[#F3EAD3] text-gold">
        <span className="absolute left-3 top-3 rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-semibold text-ink">{product.category}</span>
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <ProductArt icon={product.icon} className="w-[52%]" />
        )}
      </Link>
      <div className="p-4">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] text-[#B8860B]">{product.category} | Quality checked</div>
        <div className="mb-3.5 mt-2 flex items-center justify-between gap-2.5">
          <h3 className="font-display text-[19px] font-extrabold uppercase leading-tight tracking-tight"><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
          <span className="whitespace-nowrap rounded-lg border border-line bg-cream px-2.5 py-1.5 font-mono text-[13px] font-bold">{naira(product.price)}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 border-t border-line pt-3.5">
          <Link href={`/shop/${product.slug}`} className="rounded-xl border border-night px-2 py-3 text-center font-display text-xs font-bold uppercase tracking-wider">Details &#8599;</Link>
          <a target="_blank" rel="noopener" href={waLink(`Hello Towo Global, I am interested in: ${product.name}`)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BFE5CB] bg-[#E8F6EC] px-2 py-3 font-display text-xs font-bold uppercase tracking-wider text-[#14532D]">
            <WhatsAppIcon className="h-[18px] w-[18px] text-[#1FA855]" />WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
