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

Use the v3 build image with npm (the repo has `package-lock.json`, not `yarn.lock`). In **Workers & Pages → benhutton-me → Settings → Build**, use:

- **Build command:** `npm run generate`
- **Build output directory:** `dist`

The old bare `nuxt generate` command fails in Cloudflare's build shell because `nuxt` is not on its PATH. Running the npm script makes the installed Nuxt executable available. Update the command and verify a successful preview before merging. No server runtime or production environment variables are required.
