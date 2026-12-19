# Hindusthan Student Portal Prototype

A static, multi-page Vite site. The login form is a front-end prototype: it does not authenticate users or store or transmit the register number or date of birth. Do not enter real personal information.

## Run locally

Requirements: Node.js.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Vite writes the production site to `dist/`. The build includes both the home page and `result.html`.

## Deploy to Vercel

1. Import this repository in Vercel.
2. Select the Vite framework preset, or allow Vercel to detect it.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. No environment variables are required for this static prototype.

The result page is available at `/result.html`.
