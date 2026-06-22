/**
 * Resolves the backend API origin for the admin panel.
 * Set NEXT_PUBLIC_API_URL at build time for production (https://api.rankraze.uk).
 */
export function getApiBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "admin.rankraze.uk") {
      return "https://api.rankraze.uk";
    }
  }

  if (process.env.NODE_ENV === "production") {
    return "https://api.rankraze.uk";
  }

  return "http://localhost:6006";
}

export function getApiUrl(): string {
  return `${getApiBaseUrl()}/api`;
}
