import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://wonchangpark.github.io",
  integrations: [mdx(), sitemap({ filter: (url) => new URL(url).pathname !== "/resume/" })],
  markdown: {
    shikiConfig: {
      theme: "github-dark-default"
    }
  }
});
