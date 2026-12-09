# benhutton.me

A one-page personal site built with Nuxt 4 and deployed as static files on Cloudflare Pages.

## Develop

Use the Node version in `.node-version` and install from the npm lockfile:

```sh
npm ci
npm run dev
```

## Generate and verify

```sh
npm run generate
npm test
```

Serve `dist/` with any static server to preview the generated site. The image variants in `public/images/` are pre-sized; the build does not run an image optimizer.

## Cloudflare Pages

Use the v3 build image with npm (the repo has `package-lock.json`, not `yarn.lock`). The site is statically generated with `nuxt generate` (or `npm run generate`) and publishes `dist/`, matching the existing project settings. No server runtime or production environment variables are required.
