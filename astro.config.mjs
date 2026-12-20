import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://wonchangpark.github.io",
  integrations: [
    mdx(),
    sitemap({
      filter: (url) => !["/resume/", "/posts/settlement-daily-pay-planning/"].includes(new URL(url).pathname)
    })
  ],
  markdown: {
    shikiConfig: {
      theme: "github-dark-default"
    }
  }
});
