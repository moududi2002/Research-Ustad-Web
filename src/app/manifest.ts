import type { MetadataRoute } from "next";

/** Name, colour and icon when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Research Ustad",
    short_name: "Research Ustad",
    description: "Research, mentorship and publications.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0b2f63",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
