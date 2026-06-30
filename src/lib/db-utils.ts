export function isDatabaseConnectionError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const message = error.message.toLowerCase();
  return (
    message.includes("fetch failed") ||
    message.includes("can't reach database") ||
    message.includes("cannot fetch data from service") ||
    message.includes("econnrefused") ||
    message.includes("connection refused") ||
    message.includes("p1001")
  );
}

export function isDemoMode(): boolean {
  return process.env.DEMO_MODE === "true" || !process.env.DATABASE_URL?.startsWith("postgresql://");
}
