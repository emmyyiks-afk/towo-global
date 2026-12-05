"use client";

import { useState } from "react";
import Link from "next/link";
import { createProduct } from "../actions";
import { useUploadThing } from "@/utils/uploadthing";

const inputCls = "w-full rounded-lg border border-white/15 bg-ink px-3 py-2.5 text-cream outline-none focus:border-gold-light";
const labelCls = "block text-xs uppercase tracking-widest text-cream/50 mb-1.5";

export default function NewProductPage() {
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  
  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onClientUploadComplete: (res) => {
      const urls = res.map((file) => file.ufsUrl);
      setUploadedUrls(urls);
      alert("Images uploaded successfully to the cloud!");
    },
    onUploadError: (error: Error) => {
      alert(`Upload failed: ${error.message}`);
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    await startUpload(Array.from(files));
  };

  return (
    <div className="min-h-screen bg-night px-6 py-10 text-cream">
      <div className="mx-auto max-w-3xl">
        <Link href="/towo-admin/products" className="text-xs uppercase tracking-widest text-cream/40 hover:text-gold-light">← Home products</Link>
        <h1 className="mt-2 mb-8 font-display text-3xl font-bold text-gold-light">Add a product</h1>

        <form action={createProduct} className="space-y-6">
          {/* Hidden input to pass the UploadThing URLs to the server action */}
          <input type="hidden" name="images" value={JSON.stringify(uploadedUrls)} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className={labelCls}>Name *</label><input name="name" required placeholder="King upholstered bed" className={inputCls} /></div>
            <div>
              <label className={labelCls}>Category *</label>
              <select name="category" required className={inputCls} defaultValue="beds">
                <option value="beds">Beds</option>
                <option value="mattresses">Mattresses</option>
                <option value="pillows">Pillows</option>
                <option value="decor">Home decor</option>
              </select>
            </div>
            <div><label className={labelCls}>Subcategory</label><input name="subcategory" placeholder="king / queen / upholstered" className={inputCls} /></div>
            <div><label className={labelCls}>Slug (optional)</label><input name="slug" placeholder="auto from category-name" className={inputCls} /></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className={labelCls}>Price (NGN) *</label><input name="price" type="number" required min="0" className={inputCls} /></div>
            <div><label className={labelCls}>Old price (was)</label><input name="oldPrice" type="number" min="0" placeholder="leave blank if no sale" className={inputCls} /></div>
            <div><label className={labelCls}>Colour</label><input name="color" placeholder="Charcoal" className={inputCls} /></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className={labelCls}>Material</label><input name="material" placeholder="Velvet upholstery" className={inputCls} /></div>
            <div><label className={labelCls}>Dimensions</label><input name="dimensions" placeholder="180 x 200 cm" className={inputCls} /></div>
          </div>

          <div><label className={labelCls}>Write-up</label>
            <textarea name="description" rows={4} placeholder="Describe the product — comfort, finish, why it's worth buying…" className={inputCls} />
          </div>

          <div><label className={labelCls}>Features (one per line)</label>
            <textarea name="features" rows={5} placeholder={"Solid wood frame\nPadded headboard\nEasy assembly"} className={inputCls} />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-cream/70">
              <input type="checkbox" name="inStock" defaultChecked className="h-4 w-4" /> In stock
            </label>
            <label className="flex items-center gap-2 text-sm text-cream/70">
              <input type="checkbox" name="featured" className="h-4 w-4" /> Feature on home page
            </label>
          </div>

          {/* UPLOADTHING FILE INPUT */}
          <div>
            <label className={labelCls}>Photos (JPG / PNG / WebP)</label>
            <input 
              type="file" 
              multiple 
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange} 
              disabled={isUploading}
              className="w-full rounded-lg border border-dashed border-white/20 bg-ink px-3 py-4 text-cream/70 file:mr-3 file:rounded-md file:border-0 file:bg-gold file:px-3 file:py-1.5 file:font-semibold file:text-black" 
            />
            {isUploading && <p className="mt-2 text-xs text-gold-light animate-pulse">Uploading images to cloud...</p>}
            {uploadedUrls.length > 0 && (
              <p className="mt-2 text-xs text-green-400">✅ {uploadedUrls.length} images successfully uploaded and ready to save.</p>
            )}
          </div>

          <button 
            type="submit" 
            disabled={isUploading || uploadedUrls.length === 0}
            className="w-full rounded-lg bg-gold py-3 font-semibold text-black hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? "Waiting for upload..." : "Publish product"}
          </button>
        </form>
      </div>
    </div>
  );
}