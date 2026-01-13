export function normalizeUrl(url: string | null | undefined): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    // Enforce HTTPS
    parsed.protocol = "https:";

    // Remove Trailing Slash ('/')
    parsed.pathname = parsed.pathname.replace(/\/$/, "");

    // Strip Tracking Params
    parsed.searchParams.delete("utm_source");
    parsed.searchParams.delete("utm_medium");
    parsed.searchParams.delete("utm_campaign");

    return parsed.toString();
  } catch {
    return null;
  }
}
