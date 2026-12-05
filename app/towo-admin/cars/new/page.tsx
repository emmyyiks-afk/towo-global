"use client";

import { useState } from "react";
import Link from "next/link";
import { createCar } from "../actions";
import { useUploadThing } from "@/utils/uploadthing";

const inputCls = "w-full rounded-lg border border-white/15 bg-ink px-3 py-2.5 text-cream outline-none focus:border-gold-light";
const labelCls = "block text-xs uppercase tracking-widest text-cream/50 mb-1.5";

export default function NewCarPage() {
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
        <Link href="/towo-admin/cars" className="text-xs uppercase tracking-widest text-cream/40 hover:text-gold-light">← Cars</Link>
        <h1 className="mt-2 mb-8 font-display text-3xl font-bold text-gold-light">Add a car</h1>

        <form action={createCar} className="space-y-6">
          {/* Hidden input to pass the UploadThing URLs to the server action */}
          <input type="hidden" name="images" value={JSON.stringify(uploadedUrls)} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className={labelCls}>Make *</label><input name="make" required placeholder="Honda" className={inputCls} /></div>
            <div><label className={labelCls}>Model / name *</label><input name="name" required placeholder="Accord" className={inputCls} /></div>
            <div><label className={labelCls}>Year *</label><input name="year" type="number" required min="1990" max="2030" className={inputCls} /></div>
            <div><label className={labelCls}>Slug (optional)</label><input name="slug" placeholder="auto from make-model-year" className={inputCls} /></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className={labelCls}>Price (NGN) *</label><input name="price" type="number" required min="0" className={inputCls} /></div>
            <div><label className={labelCls}>Mileage (km) *</label><input name="mileage" type="number" required min="0" className={inputCls} /></div>
            <div><label className={labelCls}>Reg plate</label><input name="regPlate" placeholder="LSD 123 XY" className={inputCls} /></div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className={labelCls}>Engine</label><input name="engine" placeholder="2.0L Petrol" className={inputCls} /></div>
            <div><label className={labelCls}>Gearbox</label><input name="gearbox" placeholder="Automatic" className={inputCls} /></div>
            <div><label className={labelCls}>Body</label><input name="body" placeholder="Saloon / SUV" className={inputCls} /></div>
            <div><label className={labelCls}>Colour</label><input name="color" placeholder="Black" className={inputCls} /></div>
            <div>
              <label className={labelCls}>Condition</label>
              <select name="condition" className={inputCls} defaultValue="Foreign used">
                <option>Foreign used</option><option>Nigerian used</option><option>Brand new</option>
              </select>
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input type="checkbox" name="ulez" id="ulez" defaultChecked className="h-4 w-4" />
              <label htmlFor="ulez" className="text-sm text-cream/70">ULEZ compliant</label>
            </div>
          </div>

          <div><label className={labelCls}>Write-up</label>
            <textarea name="description" rows={4} placeholder="History, condition..." className={inputCls} />
          </div>

          <div><label className={labelCls}>Features (one per line)</label>
            <textarea name="features" rows={5} placeholder={"Leather seats\nSat nav"} className={inputCls} />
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
            {isUploading ? "Waiting for upload..." : "Publish car"}
          </button>
        </form>
      </div>
    </div>
  );
}