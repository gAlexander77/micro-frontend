import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        // Next.js Multi-Zone: forward /nextapp to the next-app zone
        {
          source: "/nextapp",
          destination: "http://localhost:3001/nextapp",
        },
        {
          source: "/nextapp/:path*",
          destination: "http://localhost:3001/nextapp/:path*",
        },
      ],
      fallback: [
        // React (Vite) app
        {
          source: "/reactapp",
          destination: "http://localhost:3002/reactapp/",
        },
        {
          source: "/reactapp/:path*",
          destination: "http://localhost:3002/reactapp/:path*",
        },
        // SvelteKit app
        {
          source: "/svelteapp",
          destination: "http://localhost:3003/svelteapp",
        },
        {
          source: "/svelteapp/:path*",
          destination: "http://localhost:3003/svelteapp/:path*",
        },
        // Vue (Vite) app
        {
          source: "/vueapp",
          destination: "http://localhost:3004/vueapp/",
        },
        {
          source: "/vueapp/:path*",
          destination: "http://localhost:3004/vueapp/:path*",
        },
        // Angular app
        {
          source: "/angularapp",
          destination: "http://localhost:3005/angularapp/",
        },
        {
          source: "/angularapp/:path*",
          destination: "http://localhost:3005/angularapp/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
