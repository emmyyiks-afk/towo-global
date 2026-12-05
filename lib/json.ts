// lib/json.ts
export function safeJsonParse<T>(value: string | null | undefined, fallback: T): T {
  if (value == null || value.trim() === "") return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}