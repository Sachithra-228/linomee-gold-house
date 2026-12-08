# linomee-gold-house

Interactive, scroll-animated sample storefront for **Linomee Gold House**, Ganemulla: a 22K gold jewellery catalogue with a cart and WhatsApp ordering.

## Run locally

No build step. Serve the folder with any static server:

```bash
python -m http.server 5173
# open http://localhost:5173
```

## What's inside

| Path | What it is |
|---|---|
| `index.html` | Page markup (hero, scatter, collections, spotlight, shop, promise, showroom reels, visit, footer, quick view, cart drawer) |
| `css/style.css` | "Onyx & 22K" theme: palette and type tokens at the top |
| `js/products.js` | Product and category data. **Edit products and prices here.** |
| `js/main.js` | Smooth scroll (Lenis), GSAP ScrollTrigger animations, shop, cart and WhatsApp checkout |
| `assets/images/` | Product photos from the Linomee Gold House Facebook page (cropped and resized) |
| `assets/videos/` | `hero-loop.mp4`, a slow-zoom loop built from product photos, plus two showroom reels from Facebook |
| `_source/` | Original downloads (git-ignored) |

## Theme

- Onyx `#0d0a07`, cocoa `#1c140e`, espresso `#2a1d14` (brand box brown)
- 22K gold `#d4a64a`, highlight `#f0d48a`, deep gold `#9c7424`
- Champagne `#f3e6cc`, ivory `#faf6ee` (shop section)
- Fonts: Cormorant Garamond (display), Manrope (UI), Noto Serif Sinhala

## How ordering works

1. Customers add pieces to the bag. The bag is saved in `localStorage`.
2. At checkout they enter their name, phone and pickup or delivery details.
3. WhatsApp (`+94 74 279 6424`) opens with the full order typed out. The shop then confirms the final price and weight and arranges payment.

No payment is taken on the site. To add card payments later, plug a gateway such as PayHere into the checkout form in `js/main.js`.

## Notes for the client

- **Prices are samples.** They come from the shop's 2024–25 Facebook posts. Gold prices change daily, so the site labels every total as indicative. Pieces without a posted price show "Price on request".
- Update `js/products.js` with current prices and add new photos to `assets/images/`.
- Social links: Facebook `LinomeeGoldHouse`, Instagram `linomigoldhouse`, TikTok `@linomee_gold_house_`.
- Product names and descriptions are placeholder copy written from the photos. Ask the shop to confirm weights, materials and stones before launch.
- The two showroom reels show real customers (one includes a child). Confirm with the shop that they're happy for these to appear on the website.

## Tech

GSAP 3 + ScrollTrigger and Lenis, loaded from CDN. The site respects `prefers-reduced-motion`, and below 768px it switches to non-pinned layouts.
