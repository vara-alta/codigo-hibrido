import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        // as: "*.css", deprecated in Tailwind CSS v4.3.5 because because it breaks CSS modules
      },
    },
  },
};

export default nextConfig;
