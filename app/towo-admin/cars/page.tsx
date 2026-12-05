import Link from "next/link";
import { getPrisma } from "@/lib/db";
import { naira } from "@/lib/format";
import { safeJsonParse } from "@/lib/json";
import { deleteCar } from "./actions";

export default async function AdminCarsPage() {
  const db = await getPrisma();
  const rows = await db.car.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="min-h-screen bg-night px-6 py-10 text-cream">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/towo-admin" className="text-xs uppercase tracking-widest text-cream/40 hover:text-gold-light">
              ← Dashboard
            </Link>
            <h1 className="mt-2 font-display text-3xl font-bold text-gold-light">
              Cars ({rows.length})
            </h1>
          </div>
          <Link href="/towo-admin/cars/new" className="rounded-lg bg-gold px-5 py-2.5 font-semibold text-black hover:bg-gold-light">
            + Add car
          </Link>
        </div>

        {rows.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-ink p-10 text-center text-cream/60">
            No cars yet. Click <b>Add car</b> to list your first vehicle.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-ink text-left text-xs uppercase tracking-wider text-cream/50">
                <tr>
                  <th className="p-3">Photo</th>
                  <th className="p-3">Car</th>
                  <th className="p-3">Year</th>
                  <th className="p-3">Price</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((car) => {
                  const images = safeJsonParse<string[]>(car.images, []);
                  return (
                    <tr key={car.id} className="border-t border-white/10">
                      <td className="p-3">
                        {images[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={images[0]} alt="" className="h-12 w-16 rounded object-cover" />
                        ) : (
                          <div className="h-12 w-16 rounded bg-ink" />
                        )}
                      </td>
                      <td className="p-3">
                        <div className="font-medium">{car.make} {car.name}</div>
                        <div className="text-xs text-cream/40">/{car.slug}</div>
                      </td>
                      <td className="p-3">{car.year}</td>
                      <td className="p-3">{naira(car.price)}</td>
                      <td className="p-3 text-right">
                        <Link href={`/cars/${car.slug}`} target="_blank" className="mr-4 text-xs text-cream/60 hover:text-gold-light">
                          View ↗
                        </Link>
                        <form action={deleteCar} className="inline">
                          <input type="hidden" name="id" value={car.id} />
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
