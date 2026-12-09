# Kotak Tools

**Digital tools. All in one place.**

Kotak Tools is a curated collection of practical browser-based utilities for developers, IT professionals, and everyday digital work. It is maintained by Kotak Digital and deployed at [tools.kotakdigital.com](https://tools.kotakdigital.com).

## Project origin

This repository is a customized fork of [IT Tools](https://github.com/CorentinTh/it-tools), an open-source project originally created by **Corentin Thomasset** and its contributors. Kotak Digital has adapted the interface, selected tools, branding, and deployment configuration for this version.

This is an independent community fork. It is not the official IT Tools website and is not affiliated with the original creator.

## Technology

- Vue 3 and TypeScript
- Vite
- Naive UI and UnoCSS
- Vue Router and Pinia

## Local development

Requirements: Node.js 22.12+ and pnpm 9.15.9.

```sh
corepack enable
corepack prepare pnpm@9.15.9 --activate
pnpm install
pnpm dev
```

## Production build

```sh
pnpm build
```

The Vite production build is written to `dist/`. Kotak Tools is deployed as a regular client-side web app (no service worker or offline PWA caching); it does not need an Express server to execute its utility functions.

## Hostinger deployment

Before the first deployment, regenerate and commit the lockfile after dependency updates:

```sh
corepack enable
corepack prepare pnpm@9.15.9 --activate
pnpm install --no-frozen-lockfile
git add pnpm-lock.yaml && git commit -m "chore: refresh pnpm lockfile"
```

The branch CI workflow also performs this refresh on push when GitHub Actions is enabled. Do not deploy with the old lockfile from the original fork.

Configure the Hostinger Node.js Web App for the `tools.kotakdigital.com` subdomain:

- Framework preset: Vue.js or Vite
- Runtime: Node.js 22.x (22.12 or later)
- Package manager: pnpm 9.15.9
- Install: Hostinger detects pnpm from `pnpm-lock.yaml`
- Build command: `pnpm build`
- Output directory: `dist`

Output directory: `dist`. Hostinger's frontend web-app deployment serves the built Vite application; verify direct navigation to a tool URL after deployment.

## Attribution and license

The original IT Tools project is credited to Corentin Thomasset and its contributors. The original GPL-3.0 license and applicable notices are retained. This fork is also distributed under GPL-3.0; see [LICENSE](LICENSE).

Kotak Tools branding and custom changes are maintained by Kotak Digital.
