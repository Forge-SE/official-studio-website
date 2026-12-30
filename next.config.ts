import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Addresses from the Forge Studios site.
  async redirects() {
    return [
      { source: "/build-with-us", destination: "/start", permanent: true },
      {
        source: "/eit-fellowship/apply/join-waitlist",
        destination: "/fellowship#wait",
        permanent: true,
      },
      {
        source: "/eit-fellowship/:path*",
        destination: "/fellowship",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
