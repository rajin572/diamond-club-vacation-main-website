import type { NextConfig } from "next";
import { SATELLITE_SITES } from "./src/lib/site-hosts";

/**
 * Where the booking form of /casa-nizuc/book goes. Empty: the website's own src/app/api/experience-booking, which only sends emails. Set, such as
 * http://localhost:9010: the backend, which also saves the booking. Read at build time, so build again after a change.
 */
const bookingApiOrigin = process.env.BOOKING_API_ORIGIN?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  // Lets the dev server accept requests when opened via the machine's LAN IP
  // (e.g. testing on a phone/tablet on the same network) instead of only localhost.
  // "*.localhost" lets the three domains be tried locally: guettaways.localhost, dcpassovervacations.localhost (see src/lib/site-hosts.ts).
  allowedDevOrigins: ["127.0.0.1", "localhost", "*.localhost", "10.10.13.68"],
  // 90 is used for the banner photos (sharper than the default 75, client 2026-10-20).
  images: { qualities: [75, 90] },
  // `npm run dev` would print the arguments of every server action in the terminal: passwords, and the card tokens of the payment.
  logging: { serverFunctions: false },
  async rewrites() {
    return {
      beforeFiles: bookingApiOrigin ? [{ source: "/api/experience-booking", destination: `${bookingApiOrigin}/api/experience-booking` }] : [],
      afterFiles: [],
      fallback: [],
    };
  },
  // The Weddings page lives at /weddings-events; the older addresses lead to it.
  async redirects() {
    return [
      { source: "/offerings/weddings-events", destination: "/weddings-events", permanent: true },
      { source: "/weddings", destination: "/weddings-events", permanent: true },
      // The same build is served on three domains: the satellite domains open on their own page (see src/lib/site-hosts.ts).
      ...Object.values(SATELLITE_SITES).map((site) => ({
        source: "/",
        has: [{ type: "host" as const, value: site.hostPattern }],
        destination: site.homePath,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
