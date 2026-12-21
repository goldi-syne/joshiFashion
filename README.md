# Joshi Fashion – store front

React + Vite storefront for [joshifashion.com](https://joshifashion.com).

## Run locally

```bash
cd joshi-fashion-store
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy (Vercel)

- Root Directory: `joshi-fashion-store`
- Framework preset: Vite (build `npm run build`, output `dist`)
- Every push to `main` deploys automatically. `vercel.json` sends all routes to `index.html`, so pages like `/new-arrival` work on refresh.

## Brand

| Asset | File |
|---|---|
| Logo (light backgrounds) | `joshi-fashion-store/public/brand/logo.svg` |
| Logo (dark backgrounds) | `joshi-fashion-store/public/brand/logo-white.svg` |
| App icon 512 px | `joshi-fashion-store/public/icon-512.png` |
| Favicon / home-screen icons | `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` in `public/` |

The logo is the italic "joshi" wordmark with a diamond as the dot of the i, and "FASHION" underneath. The SVGs are outlined shapes, so they display correctly without any font installed. In code, use the `<Logo />` component from `src/ui.jsx` (`<Logo light />` on dark backgrounds).

Colours

| Name | Hex | Use |
|---|---|---|
| Brand pink | `#C2185B` | Buttons, links, diamond on light |
| Ink | `#111827` | Text, logo word |
| Gold | `#F6C453` | Diamond on dark / pink backgrounds |
| Soft pink | `#FCE4EC` | Selected filters, highlights |
| Success green | `#0F7B3A` | Discount %, free delivery |

Fonts: **Plus Jakarta Sans** for the interface and **Fraunces Italic 600** for the logo. Both are self-hosted through `@fontsource`.
