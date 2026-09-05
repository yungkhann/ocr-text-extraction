export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function mediaUrl(path: string): string {
  return path.startsWith("http") ? path : `${API_BASE}${path}`;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { cache: "no-store", ...init });
  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const payload = await response.json();
      if (payload.detail) detail = payload.detail;
    } catch {}
    throw new Error(detail);
  }
  return response.json() as Promise<T>;
}

