import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        {
          source: "/",
          destination: "/en",
        },
        {
          source:
            "/:root((?!api(?:/|$)|admin(?:/|$)|_next(?:/|$)|en(?:/|$)|de(?:/|$)|sitemap\\.xml$|robots\\.txt$|favicon\\.ico$)[^/.]+)",
          destination: "/en/:root",
        },
        {
          source:
            "/:root((?!api(?:/|$)|admin(?:/|$)|_next(?:/|$)|en(?:/|$)|de(?:/|$))[^/.]+)/:rest+",
          destination: "/en/:root/:rest+",
        },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
