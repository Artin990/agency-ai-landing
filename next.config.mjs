/** @type {import("next").NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  ...(isGhPages ? { output: "export", basePath: "/agency-ai-landing", trailingSlash: true } : {}),
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
