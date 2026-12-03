# BREAK — a clothing store in collections (demo)

Live: https://break.breakfastz.dev

BREAK makes clothes in short collections, each cut around a few colours. The newest is **Aqua Splash**
(Winter 2026), built around the colour of the year 2027 (PANTONE 14-4812, approximated here as `#85CED1`):
14 pieces in aqua, Deep Water and Wet Sand. The earlier collections, **Cloud** (Summer 2026) and **Cocoa**
(Winter 2025), stay in the shop marked down until they sell out. 24 pieces in all, most in two or three colours.

This is a **demo store** built for an episode of [breakfastz](https://breakfastz.dev). Nothing is for sale:
there is no payment, no account and no form that collects personal details. Product and lookbook photos
are generated with a local ComfyUI (Juggernaut RunDiffusionPhoto2 Lightning); the other colours of each piece are
the same photo recoloured with Qwen-Image-Edit 2511. BREAK is not affiliated
with Pantone.

## What is in it

- Home: two-up showcase, lookbook strip, the collection's drops, the earlier collections,
  the palette with real WCAG contrast numbers, and **Break time** (orders placed 12:00–13:00 Bangkok time
  ship free, with a live day bar).
- Hero with a colour chip that rides down the first screen and moves the title aside when it reaches it, plus a
  light scroll-driven parallax (CSS `view-timeline`, decorative only; off with reduced motion).
- Winter sale: a band under the header, sale tags and struck-out prices (`/shop?c=sale`). Sample data.
- Shop with a shelf per collection, collection and category filters (`/shop?col=cloud&c=tops`), product pages
  with a colour picker (`/shop/harbour-coat?colour=deep`, the photo changes with it) and size picker, a bag drawer
  (`<dialog>`, stored in `localStorage`) and an order summary.
- **Fitting room** (`/fit`): six looks from Aqua Splash on four generated models (S, M, L, XL), the top worn out,
  with a front tuck or tucked in, trousers full length or rolled. 132 photos, made with Qwen-Image-Edit 2511
  (Apache 2.0) on a local ComfyUI from the product photos and a generated base model per size. The models are
  generated, not real people, and every photo says so. The whole fit lives in the URL, so a look can be sent.

## Run

```sh
bun install
bun dev        # http://localhost:5173
bun run build  # static site in dist/
```

Stack: Vite, React 19, TypeScript (strict), TanStack Router, plain CSS with tokens (`src/styles/index.css`,
`brand/tokens.json`), lucide icons. Font: Literata (Google Fonts).

## A note on the colour

White text on Aqua Splash measures **1.79:1**, far under the 4.5:1 body text needs. Every word on the site is
set in Deep Water `#0E3B40` (6.84:1 on Aqua Splash).

## License

MIT — see `LICENSE`. Generated images are released with the code.
