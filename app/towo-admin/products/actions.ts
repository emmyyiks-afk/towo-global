"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getPrisma } from "@/lib/db";
import { slugify } from "@/lib/upload"; // We don't need saveUploadedImage anymore

export async function createProduct(formData: FormData) {
  const db = await getPrisma();
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  if (!name || !category) throw new Error("Name and category are required");

  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugInput || `${category}-${name}`);

  const clash = await db.product.findUnique({ where: { slug } });
  if (clash) throw new Error(`Product "${slug}" already exists`);

  // GET IMAGE URLS FROM THE HIDDEN INPUT (UploadThing URLs)
  const imagesJson = String(formData.get("images") ?? "[]");
  const imagePaths = JSON.parse(imagesJson) as string[];

  const features = String(formData.get("features") ?? "")
    .split("\n").map((s) => s.trim()).filter(Boolean);

  await db.product.create({
    data: {
      slug, name, category,
      subcategory: String(formData.get("subcategory") ?? ""),
      price: Number(formData.get("price") ?? 0),
      oldPrice: Number(formData.get("oldPrice") ?? 0) || null,
      description: String(formData.get("description") ?? ""),
      material: String(formData.get("material") ?? ""),
      dimensions: String(formData.get("dimensions") ?? ""),
      color: String(formData.get("color") ?? ""),
      inStock: formData.get("inStock") === "on",
      featured: formData.get("featured") === "on",
      imageUrl: imagePaths[0] ?? null,
      images: JSON.stringify(imagePaths), 
      features: JSON.stringify(features),
    },
  });

  revalidatePath("/living");
  revalidatePath(`/living/${slug}`);
  revalidatePath("/towo-admin/products");
  redirect("/towo-admin/products");
}

export async function deleteProduct(formData: FormData) {
  const id = String(formData.get("id"));
  const db = await getPrisma();
  await db.product.delete({ where: { id } });
  revalidatePath("/living");
  revalidatePath("/towo-admin/products");
}