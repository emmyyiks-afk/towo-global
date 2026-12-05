"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/towo-admin");

  const expected = process.env.ADMIN_PASSWORD;
  const token = process.env.ADMIN_TOKEN;

  if (!expected || !token) redirect("/towo-admin/login?error=config");

  if (password !== expected) {
    await new Promise((r) => setTimeout(r, 600));
    redirect(`/towo-admin/login?error=1&next=${encodeURIComponent(next)}`);
  }

  (await cookies()).set("towo_admin", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect(next.startsWith("/towo-admin") ? next : "/towo-admin");
}

export async function logout() {
  (await cookies()).delete("towo_admin");
  redirect("/towo-admin/login");
}