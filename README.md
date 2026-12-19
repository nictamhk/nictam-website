# nictam.com Website 

Two independently deployable Astro and TypeScript sites in one repository. Each app has its own npm manifest, lockfile, Astro configuration and Wrangler configuration. Cloudflare Workers Static Assets serves each app's static `dist/` output.

| Site | App directory | Production URL | Localized pages |
| --- | --- | --- | --- |
| Professional portfolio | `apps/personal` | https://nictam.com | `/` (English), `/fr/`, `/zh-hk/` |
| Stops Along | `apps/stopsalong` | https://stopsalong.nictam.com | `/en/`, `/fr/`, `/zh-hant/`, with `privacy/` and `support/` under each locale |

## Local development

Use Node.js 24.22.3 and npm. From the repository root, install dependencies separately and start either site. Run the dev commands in separate terminals to work on both at once.

```sh
export ASTRO_TELEMETRY_DISABLED=1
npm --prefix apps/personal ci
npm --prefix apps/stopsalong ci

npm run dev:personal -- --port 4321
npm run dev:stopsalong -- --port 4322
```

Set `ASTRO_TELEMETRY_DISABLED=1` in each terminal where you run Astro to disable build-tool telemetry. The personal site homepage `/` is English. Stops Along's homepage `/` is also English, with its translated home pages at `/fr/` and `/zh-hant/`. Both sites offer language options in the top right. The personal site uses a dropdown of links. On Stops Along, the language switcher keeps the visitor on the same page. Direct visits to localized URLs keep the selected language.

## Production builds

Run each site's install and build from its own directory.

```sh
(cd apps/personal && npm ci && npm run build)
(cd apps/stopsalong && npm ci && npm run build)
```

Each app generates its own `dist/` with static HTML, assets, a sitemap and `robots.txt`. Inside either app, use `npm run check` for Astro and TypeScript diagnostics and `npm run preview` to serve the built output.

## Content

- Edit the personal introduction, experience, education and expertise in `apps/personal/src/content/portfolio.ts`. To enable the CV download, add the approved PDF under `apps/personal/public/cv/` and set `profile.cv.href` to its public path.
- Edit the portfolio collection and featured navigation in `apps/personal/src/content/projects.ts`. Update The Canadian Atlas's `link.href` there when its custom domain is live.
- Edit localized product copy and set the App Store URL in `apps/stopsalong/src/content/site.ts`. The download button appears when an App Store product URL is configured. Localized privacy policy text is in `apps/stopsalong/src/content/privacy-policy.ts`; the effective date is set there and the support contact is configured in `site.ts`.
- Add Stops Along screenshots to `apps/stopsalong/src/assets/screenshots/` as PNG, JPEG or WebP files using the base names `home`, `automatic`, `manual`, `driver`, `passenger`, `library`, `road-trip` and `journal`.

## Branch management

Use `develop` for this setup and integration work. Switch to it with `git switch develop`. Cloudflare can build branch previews from `develop` once the branch is on GitHub. Keep the production branch on `main` and promote changes only through the repository's release process.

## Cloudflare Workers Static Assets

Each app's `wrangler.jsonc` serves `./dist` with trailing-slash URLs for directory indexes and the generated `404.html` for missing paths. Astro builds both sites in static mode.

### Test the Workers locally

After building both apps, run these commands in separate terminals. The local servers use the same static asset routing as Cloudflare Workers.

```sh
(cd apps/personal && npx wrangler dev --local --port 8787)
(cd apps/stopsalong && npx wrangler dev --local --port 8788)
```

### Configure Workers Builds for GitHub

Use `develop` for preview testing and keep `main` as the production branch. For Workers already connected to GitHub, enable **Preview Builds** under **Settings → Build → Branch control**. A push to `develop` runs the preview command. Use the preview URL reported by Workers Builds.

When setting up the release integration, create or select two Workers under **Workers & Pages** and connect both to the same GitHub repository through **Settings → Build**. Configure each Worker separately using the settings below. Set up production deployment and attach custom domains during an approved release.

| Cloudflare setting | Personal Worker | Stops Along Worker |
| --- | --- | --- |
| Worker name | `nictam` | `nictam-stopsalong` |
| Root directory | `apps/personal` | `apps/stopsalong` |
| Build command | `npm run build` | `npm run build` |
| Asset directory (in Wrangler) | `./dist` | `./dist` |
| Preview command | `npx wrangler preview` | `npx wrangler preview` |
| Deploy command (production release) | `npx wrangler deploy` | `npx wrangler deploy` |
| Production branch | `main` | `main` |
| `NODE_VERSION` | `24.22.3` | `24.22.3` |
| `ASTRO_TELEMETRY_DISABLED` | `1` | `1` |
| `WRANGLER_SEND_METRICS` | `false` | `false` |
| Custom domain | `nictam.com` | `stopsalong.nictam.com` |

Workers Builds runs the commands from each app's root and uses the app's lockfile. Optionally scope each Worker to changes under its own app directory with **Build watch paths**. At release, add each custom domain under the corresponding Worker's **Settings → Domains & Routes**. Astro uses the production domains for canonical and sitemap URLs in every build.

## Other planned subdomains

- `roadgaau.nictam.com` — The Canadian Atlas, planned redirect to Substack
- `travel.nictam.com` — Travel Statistics, future project
- `weather.nictam.com` — Weather Observatory, future project
