import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pageMetadata, portrait } from "./src/metadata";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-metadata",
      // Both routes need complete HTML metadata for crawlers without JavaScript.
      transformIndexHtml(_, context) {
        const path = context.originalUrl?.split("?")[0] ?? context.path;
        const page = pageMetadata(
          path === "/projects.html" ? "/projects" : path,
          "ES",
        );
        return [
          { tag: "title", children: page.title },
          { tag: "link", attrs: { rel: "canonical", href: page.url } },
          ...Object.entries({ ...page.meta, "twitter:image": portrait }).map(
            ([name, content]) => ({ tag: "meta", attrs: { name, content } }),
          ),
          ...Object.entries({ ...page.openGraph, "og:image": portrait }).map(
            ([property, content]) => ({
              tag: "meta",
              attrs: { property, content },
            }),
          ),
          {
            tag: "script",
            attrs: { type: "application/ld+json" },
            children: JSON.stringify(page.schema).replace(/</g, "\\u003c"),
          },
        ];
      },
    },
  ],
  build: {
    rollupOptions: { input: ["index.html", "projects.html"] },
  },
});
