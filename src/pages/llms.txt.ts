import type { APIRoute } from "astro";
import { formatDate, getLatestRelease } from "../lib/releases";

// See https://llmstxt.org. llms-full.txt is generated after the build by
// src/integrations/llms-full.ts.
export const GET: APIRoute = async ({ site }) => {
    const latest = await getLatestRelease();
    const url = (path: string) => new URL(path, site).href;

    const body = `# svtplay-dl

> svtplay-dl is an open source command-line program written in Python for
> downloading videos from Swedish and Nordic play services, such as SVT Play,
> TV4 Play, DR and NRK. Latest version: ${latest.data.title} (${formatDate(latest.data.date)}).
> License: MIT.

The full documentation in one file: ${url("/llms-full.txt")}

## Docs

- [Install](${url("/install/")}): Linux, macOS, Windows, BSD, Docker and from source
- [Usage](${url("/usage/")}): common examples, such as subtitles, all episodes and quality
- [Options](${url("/options/")}): every command-line option
- [Config](${url("/config/")}): the config file format
- [Supported sites](${url("/sites/")})

## Releases

- [Latest release ${latest.data.title}](${url(`/${latest.id}/`)})
- [All releases and changelogs](${url("/archive/")})
- [RSS feed](${url("/rss.xml")})

## Optional

- [Source code](https://github.com/spaam/svtplay-dl)
- [Issues](https://github.com/spaam/svtplay-dl/issues)
- [Discord](https://discord.gg/ytaUbWtAkB)
`;

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
};
