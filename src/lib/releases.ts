import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

// Newest first.
export async function getPosts(): Promise<Post[]> {
    return (await getCollection("posts")).sort(
        (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
    );
}

export async function getLatestRelease(): Promise<Post> {
    const latest = (await getPosts()).find((post) => post.data.categories === "releases");
    if (!latest) {
        throw new Error("No release posts found in src/data/posts");
    }
    return latest;
}

// Release dates are written in Swedish local time. Formatting in UTC would
// move releases made shortly after midnight to the previous day.
export function formatDate(date: Date): string {
    return date.toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" });
}
