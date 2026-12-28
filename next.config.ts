import type { NextConfig } from "next";

const headers = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy":
    "base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; frame-src 'none'; img-src 'self' data: blob:; font-src 'self'; script-src-attr 'none'",
};
const config: NextConfig = {
  allowedDevOrigins: ['10.107.95.40'],
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries(headers).map(([key, value]) => ({
          key,
          value,
        })),
      },
    ];
  },
};
export default config;
