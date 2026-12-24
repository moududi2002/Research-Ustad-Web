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
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "http", hostname: "localhost", port: "5000" },
    ],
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
