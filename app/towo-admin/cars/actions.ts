"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getPrisma } from "@/lib/db";
import { slugify } from "@/lib/upload"; // We still use slugify

export async function createCar(formData: FormData) {
  const db = await getPrisma();
  const make = String(formData.get("make") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const year = Number(formData.get("year"));
  if (!make || !name || !year) throw new Error("Make, model and year are required");

  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugInput || `${make}-${name}-${year}`);

  const clash = await db.car.findUnique({ where: { slug } });
  if (clash) throw new Error(`Car "${slug}" already exists`);

  // --- 1. GET IMAGE URLS FROM THE HIDDEN INPUT ---
  const imagesJson = String(formData.get("images") ?? "[]");
  const imagePaths = JSON.parse(imagesJson) as string[];

  const features = String(formData.get("features") ?? "")
    .split("\n").map((s) => s.trim()).filter(Boolean);

  await db.car.create({
    data: {
      slug, make, name, year,
      price: Number(formData.get("price") ?? 0),
      mileage: Number(formData.get("mileage") ?? 0),
      engine: String(formData.get("engine") ?? ""),
      gearbox: String(formData.get("gearbox") ?? ""),
      body: String(formData.get("body") ?? ""),
      color: String(formData.get("color") ?? ""),
      condition: String(formData.get("condition") ?? "Foreign used"),
      regPlate: String(formData.get("regPlate") ?? ""),
      ulez: formData.get("ulez") === "on",
      description: String(formData.get("description") ?? ""),
      imageUrl: imagePaths[0] ?? null,
      images: JSON.stringify(imagePaths), // Saves the UploadThing URLs
      features: JSON.stringify(features),
    },
  });

  revalidatePath("/");
  revalidatePath("/cars");
  revalidatePath(`/cars/${slug}`);
  revalidatePath("/towo-admin/cars");
  redirect("/towo-admin/cars");
}

export async function deleteCar(formData: FormData) {
  const id = String(formData.get("id"));
  const db = await getPrisma();
  await db.car.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/cars");
  revalidatePath("/towo-admin/cars");
}