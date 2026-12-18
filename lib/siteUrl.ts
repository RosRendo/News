export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    !process.env.VERCEL_PROJECT_PRODUCTION_URL.endsWith(".vercel.app")
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://www.fxmacrowire.online";
}
