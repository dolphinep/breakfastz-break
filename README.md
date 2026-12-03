# BREAK — a one-colour clothing store (demo)

BREAK makes clothes in one colour a season. Season 27 is **Aqua Splash**, the colour of the year 2027
(PANTONE 14-4812, approximated here as `#85CED1`). Fifteen pieces: jackets, trousers, tees, knitwear, swim and accessories.

This is a **demo store** built for an episode of [breakfastz](https://breakfastz.dev). Nothing is for sale:
there is no payment, no account and no form that collects personal details. Product and lookbook photos
are generated with a local ComfyUI (Juggernaut RunDiffusionPhoto2 Lightning). BREAK is not affiliated
with Pantone.

## What is in it

- Home: a wall of every piece on its own colour field, two-up showcase, lookbook strip, season drops,
  the palette with real WCAG contrast numbers, and **Break time** (orders placed 12:00–13:00 Bangkok time
  ship free, with a live day bar).
- Shop grid with category filters (`/shop?c=tops`), product pages with size picker, a bag drawer
  (`<dialog>`, stored in `localStorage`) and an order summary.

## Run

```sh
bun install
bun dev        # http://localhost:5173
bun run build  # static site in dist/
```

Stack: Vite, React 19, TypeScript (strict), TanStack Router, plain CSS with tokens (`src/styles/index.css`,
`brand/tokens.json`), lucide icons. Fonts: Literata and IBM Plex Sans Thai Looped (Google Fonts).

## A note on the colour

White text on Aqua Splash measures **1.79:1**, far under the 4.5:1 body text needs. Every word on the site is
set in Deep Water `#0E3B40` (6.84:1 on Aqua Splash).

## License

MIT — see `LICENSE`. Generated images are released with the code.
