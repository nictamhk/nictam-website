# nictam.com websites

Two independently deployable Astro and TypeScript sites in one repository. Each app has its own npm manifest, lockfile, Astro configuration and static `dist/` output.

| Site | App directory | Production URL | Localized pages |
| --- | --- | --- | --- |
| Professional portfolio | `apps/personal` | https://nictam.com | `/` (English), `/fr/`, `/zh-hk/` |
| Stops Along | `apps/stopsalong` | https://stopsalong.nictam.com | `/en/`, `/fr/`, `/zh-hk/`, with `privacy/` and `support/` under each locale |

## Local development

Use Node.js 24.22.3 and npm. From the repository root, install dependencies separately and start either site. Run the dev commands in separate terminals to work on both at once.

```sh
export ASTRO_TELEMETRY_DISABLED=1
npm --prefix apps/personal ci
npm --prefix apps/stopsalong ci

npm run dev:personal -- --port 4321
npm run dev:stopsalong -- --port 4322
```

Set `ASTRO_TELEMETRY_DISABLED=1` in each terminal where you run Astro to disable build-tool telemetry. Use the language navigation or visit a localized URL directly. Both roots check the browser's language preferences in order. The portfolio serves English at `/` by default and uses `/?lang=en` when the visitor explicitly selects English. Stops Along defaults to `/en/` and offers links to all three languages when JavaScript is disabled. Direct localized URLs are stable regardless of browser preferences.

## Production builds

Run each site's install and build from its own directory.

```sh
(cd apps/personal && npm ci && npm run build)
(cd apps/stopsalong && npm ci && npm run build)
```

Each app generates its own `dist/` with static HTML, assets, a sitemap and `robots.txt`. Inside either app, use `npm run check` for Astro and TypeScript diagnostics and `npm run preview` to serve the built output.

## Content

- Edit the professional introduction, section entries and optional CV link in `apps/personal/src/content/portfolio.ts`. Add each approved PDF under `apps/personal/public/cv/` and set the corresponding locale's `cv` field with its download label and URL.
- Edit application names, page titles, descriptions and body copy for each locale in `apps/stopsalong/src/content/site.ts`. The localized privacy and support pages are placeholders awaiting approved content.

## Branch management

Use `develop` for this setup and integration work. Switch to it with `git switch develop`. Cloudflare can build branch previews from `develop` once the branch is on GitHub. Keep the production branch on `main` and promote changes only through the repository's release process.

## Cloudflare Pages deployment

Create two Pages projects using **Workers & Pages → Create → Pages → Connect to Git** and select the same GitHub repository for both. Configure the projects separately. Set the production branch to `main` when that branch is available for release, and enable preview deployments for `develop`.

| Cloudflare setting | Personal project | Stops Along project |
| --- | --- | --- |
| Root directory | `apps/personal` | `apps/stopsalong` |
| Framework preset | Astro | Astro |
| Build command | `npm run build` | `npm run build` |
| Build output directory | `dist` | `dist` |
| `NODE_VERSION` | `24.22.3` | `24.22.3` |
| `ASTRO_TELEMETRY_DISABLED` | `1` | `1` |
| Custom domain | `nictam.com` | `stopsalong.nictam.com` |

Set the environment variables for both Production and Preview. The build command and output path are relative to the configured app root. Optionally set a **Build watch paths** include of `apps/personal/*` for the personal project and `apps/stopsalong/*` for the Stops Along project. Add the domains under each project's **Custom domains** tab at release and follow Cloudflare's DNS instructions. The Astro configurations use these production domains for canonical and sitemap URLs, including in preview builds.

## Other planned subdomains

- `roadgaau.nictam.com` — The Canadian Atlas, planned redirect to Substack
- `travel.nictam.com` — Travel Statistics, future project
- `weather.nictam.com` — Weather Observatory, future project
