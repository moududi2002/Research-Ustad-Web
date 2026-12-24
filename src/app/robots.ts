import { SITE_URL } from "@/lib/config";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/user/", "/login", "/forget-password", "/reset-password", "/payment/", "/session-ended"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
