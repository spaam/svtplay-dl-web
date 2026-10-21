import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPosts } from "../lib/releases";

export const GET: APIRoute = async ({ site }) => {
    const posts = (await getPosts()).slice(0, 20);
    return rss({
        title: "svtplay-dl releases",
        description: "New releases of svtplay-dl and their changelogs.",
        site: site!,
        items: posts.map((post) => ({
            title: `svtplay-dl ${post.data.title}`,
            link: `/${post.id}/`,
            pubDate: post.data.date,
            content: post.rendered?.html,
        })),
    });
};
