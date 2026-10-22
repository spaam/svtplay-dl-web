import { readFile, writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";
import TurndownService from "turndown";

// Pages included in llms-full.txt, in this order.
const pages = [
    "install/linux",
    "install/macos",
    "install/windows",
    "install/bsd",
    "install/docker",
    "install/source",
    "usage",
    "options",
    "config",
    "sites",
    "aftonbladet",
    "tv4play",
    "about",
];

// Writes llms-full.txt: the header of llms.txt followed by the main content of
// each page in `pages`, converted from the built HTML to Markdown. It is made
// from the built pages so it can't drift from what the site shows.
export default function llmsFull(): AstroIntegration {
    let site: string;

    return {
        name: "llms-full",
        hooks: {
            "astro:config:done": ({ config }) => {
                if (!config.site) {
                    throw new Error("llms-full needs `site` in astro.config.mjs");
                }
                site = config.site;
            },
            "astro:build:done": async ({ dir, logger }) => {
                const turndown = new TurndownService({
                    headingStyle: "atx",
                    codeBlockStyle: "fenced",
                    bulletListMarker: "-",
                });
                turndown.remove(["svg", "script", "style"]);
                // The built-in hr rule takes precedence over remove().
                turndown.addRule("noHr", { filter: "hr", replacement: () => "" });
                // Commands and file names on the site are pink spans, not <code>.
                turndown.addRule("inlineCode", {
                    filter: (node) =>
                        node.nodeName === "SPAN" && node.classList.contains("text-pink-700"),
                    replacement: (_content, node) =>
                        `\`${(node.textContent ?? "").replace(/\s+/g, " ").trim()}\``,
                });

                const llmsTxt = await readFile(new URL("llms.txt", dir), "utf8");
                const header = llmsTxt.slice(0, llmsTxt.indexOf("\n## ")).trim();

                const sections = await Promise.all(
                    pages.map(async (page) => {
                        const html = await readFile(new URL(`${page}/index.html`, dir), "utf8");
                        const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
                        if (!main) {
                            throw new Error(`llms-full: no <main> in ${page}/index.html`);
                        }
                        const absolute = main.replace(
                            /(href|src)="\/(?!\/)/g,
                            `$1="${new URL("/", site).href}`,
                        );
                        const source = new URL(`${page}/`, site).href;
                        return `${turndown.turndown(absolute)}\n\nSource: ${source}`;
                    }),
                );

                await writeFile(
                    new URL("llms-full.txt", dir),
                    [header, ...sections].join("\n\n---\n\n") + "\n",
                );
                logger.info(`llms-full.txt created with ${pages.length} pages`);
            },
        },
    };
}
