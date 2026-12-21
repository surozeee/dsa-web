const defaultBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8001";

export async function fetchHealth(): Promise<{ status: string }> {
  const res = await fetch(`${defaultBase}/api/v1/health/`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`health check failed: ${res.status}`);
  }
  return res.json();
}