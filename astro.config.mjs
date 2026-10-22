// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

import llmsFull from "./src/integrations/llms-full.ts";

// https://astro.build/config
export default defineConfig({
    site: "https://svtplay-dl.se",
    // Compression drops whitespace containing a newline between text and an
    // inline element, which glues words together, e.g. "own<a>repo</a>".
    compressHTML: false,
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [react({ experimentalReactChildren: true }), sitemap(), llmsFull()],
    markdown: {
        shikiConfig: {
            theme: "dark-plus",
        },
    },
});
