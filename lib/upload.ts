import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function saveUploadedImage(
  file: File,
  folder: string,
  index: number,
): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = (path.extname(file.name || "").toLowerCase() || ".jpg").replace(/[^.a-z0-9]/g, "");
  const safeFolder = folder.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const dir = path.join(process.cwd(), "public", "images", safeFolder);
  await mkdir(dir, { recursive: true });
  const filename = `${String(index + 1).padStart(2, "0")}${ext}`;
  await writeFile(path.join(dir, filename), buffer);
  return `/images/${safeFolder}/${filename}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
