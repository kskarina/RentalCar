import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // Put the title, description and social tags into <head> for every visitor,
  // not after the page content: the HTML stays valid and the head is complete
  htmlLimitedBots: /.*/,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ac.goit.global",
        pathname: "/car-rental-task/**",
      },
    ],
  },
};

export default nextConfig;
