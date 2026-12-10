# benhutton.me

A one-page personal site built with Nuxt 4 and deployed as static files on Cloudflare Pages.

## Develop

Use the Node version in `.node-version` and the Yarn version pinned in `package.json`. With Corepack installed:

```sh
corepack enable
yarn install --immutable
yarn dev
```

## Generate and verify

```sh
yarn generate
yarn test
```

Serve `dist/` with any static server to preview the generated site. The image variants in `public/images/` are pre-sized; the build does not run an image optimizer.

## Cloudflare Pages

In **Workers & Pages → benhutton-me → Settings → Build**, use the v3 build image and set:

- **Build command:** `yarn generate`
- **Build output directory:** `dist`

If the build command is already `npm run generate`, it can stay: it runs the same script and Yarn still installs the dependencies. The old bare `nuxt generate` command fails because the Nuxt executable is not on the build shell's PATH.

Cloudflare Pages detected the Yarn version pinned in `package.json` and installed dependencies with it, so no `YARN_VERSION` override is needed. Verify a successful preview before merging. No server runtime is required.
