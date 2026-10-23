import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old route names, kept so existing links and bookmarks still work
  async redirects() {
    return [
      { source: "/about_us", destination: "/about-us", permanent: true },
      { source: "/road_map", destination: "/about-us#roadmap", permanent: true },
      { source: "/spinner/wheel_spinner", destination: "/spinner/wheel", permanent: true },
      { source: "/spinner/VerticalWheel", destination: "/spinner/slot", permanent: true },
    ];
  },
};

export default nextConfig;
