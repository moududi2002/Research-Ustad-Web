import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Lets `npm run dev` show photos from a backend running on this computer.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    // Hosts that uploaded photos and posters are served from.
    remotePatterns: [
      { protocol: "https", hostname: "api.researchustad.org" },
      { protocol: "https", hostname: "researchustad.org" },
      { protocol: "https", hostname: "www.researchustad.org" },
      { protocol: "https", hostname: "workshop.researchustad.org" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "i.ibb.co.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "http", hostname: "localhost", port: "5000" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
      // The address used while the site was being built stays out of search results, so that
      // researchustad.org is found and not a copy of it. Pages on any other address are not touched.
      { source: "/:path*", has: [{ type: "host", value: "web.researchustad.org" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Films do not change; without this a browser asks for each of them again on every page
      { source: "/film/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
  async redirects() {
    // The old site had two About pages; both addresses keep working.
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      // The payment result page also answered at this address.
      { source: "/api/payment/result", destination: "/payment/result", permanent: false },
    ];
  },
};

export default nextConfig;
