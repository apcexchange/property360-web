import type { MetadataRoute } from "next";

const SITE_URL = "https://property360.africa";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // Keep public marketing + listing pages indexable, but keep the admin
        // surface and all authenticated/account-only routes out of the index.
        allow: "/",
        disallow: [
          "/admin",
          "/app",
          "/me",
          "/login",
          "/billing",
          "/partner",
          "/invite",
          "/invitations",
          "/onboarding",
          "/set-password",
          "/unsubscribe",
          "/email",
          "/chat",
          "/delete-account",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
