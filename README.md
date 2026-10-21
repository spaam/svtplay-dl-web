# Add a new release:

Make a post about the release in [posts](src/data/posts/), named
`YYYY-MM-DD-<version>.md`. The newest post is automatically shown as the
latest release on the start page and the download page.

### example of release post:

```
---
title: "4.163"
slug: "4.163"
date: "2025-11-03 19:31:00 +0100"
categories: releases
windows_amd64: true
binary: true
---

- tv4play: fix token issue
```

- `slug` need to be the version number, it is used as the url of the release page.
- `title` will be the title of the release
- `date` the date when we did the release, in Swedish local time with the
  offset: `+0100` in winter and `+0200` in summer.
- `categories` should be be `releases` if its a release
- `windows_amd64` is the windows 64bit zip file
- `windows_win32` is the windows 32bit zip file
- `binary` is the python zip onefile
- old stuff:
    - `windows_old_exe` is the old windows .exe pyinstaller thing
    - `windows_old_zip` old windows zip file.

Note that the keys use underscores (`windows_amd64`), not dashes. Unknown keys
are silently ignored, so a typo means the download link will be missing.

the individual release page this is defined in this file [file](src/pages/[id].astro).

[archive](src/pages/archive/index.astro) only have the latest release type.

# Development

you need to have `pnpm` and Node.js. The Node.js version is in [.nvmrc](.nvmrc),
run `nvm use` to switch to it. pnpm picks its version from `packageManager` in
[package.json](package.json), upgrade it with `pnpm self-update`.
`pnpm install` then `pnpm dev`

then check if everything is fine with

- `pnpm lint`
- `pnpm fmt` to format the files.
- `pnpm build` to make sure the site builds.

CI runs lint, format check and build on every pull request, and deploys on
pushes to `develop`.
