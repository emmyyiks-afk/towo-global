import Link from "next/link";
import { getPrisma } from "@/lib/db";
import { naira } from "@/lib/format";
import { safeJsonParse } from "@/lib/json";
import { deleteProduct } from "./actions";

export default async function AdminProductsPage() {
  const db = await getPrisma();
  const rows = await db.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="min-h-screen bg-night px-6 py-10 text-cream">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/towo-admin" className="text-xs uppercase tracking-widest text-cream/40 hover:text-gold-light">
              ← Dashboard
            </Link>
            <h1 className="mt-2 font-display text-3xl font-bold text-gold-light">
              Home products ({rows.length})
            </h1>
          </div>
          <Link href="/towo-admin/products/new" className="rounded-lg bg-gold px-5 py-2.5 font-semibold text-black hover:bg-gold-light">
            + Add product
          </Link>
        </div>

        {rows.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-ink p-10 text-center text-cream/60">
            No products yet. Click <b>Add product</b> to list your first item.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-ink text-left text-xs uppercase tracking-wider text-cream/50">
                <tr>
                  <th className="p-3">Photo</th>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const images = safeJsonParse<string[]>(p.images, []);
                  return (
                    <tr key={p.id} className="border-t border-white/10">
                      <td className="p-3">
                        {images[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={images[0]} alt="" className="h-12 w-16 rounded object-cover" />
                        ) : (
                          <div className="h-12 w-16 rounded bg-ink" />
                        )}
                      </td>
                      <td className="p-3">
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-cream/40">/{p.slug}</div>
                      </td>
                      <td className="p-3 capitalize">{p.category}</td>
                      <td className="p-3">{naira(p.price)}</td>
                      <td className="p-3">
                        <span className={p.inStock ? "text-green-400" : "text-red-400"}>
                          {p.inStock ? "In stock" : "Sold out"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <Link href={`/living/${p.slug}`} target="_blank" className="mr-4 text-xs text-cream/60 hover:text-gold-light">
                          View ↗
                        </Link>
                        <form action={deleteProduct} className="inline">
                          <input type="hidden" name="id" value={p.id} />
                          <button className="text-xs text-red-400 hover:text-red-300">Delete</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
