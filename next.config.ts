import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // 301s from the old makilauto.com URL shapes to their new homes.
    return [
      { source: "/services", destination: "/mechanical", permanent: true },
      { source: "/services.html", destination: "/mechanical", permanent: true },
      { source: "/service", destination: "/mechanical", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/gallery", destination: "/our-work", permanent: true },
      { source: "/testimonials", destination: "/reviews", permanent: true },
    ];
  },
};

export default nextConfig;
