# Fennel · Fresh market, delivered

A premium online grocery store for South Africa, built as a **frontend-only React app**.
Everything runs in the browser: the catalogue is mock data, and the trolley, wishlist,
orders, account and preferences are saved in `localStorage`. There is no backend, database
or real payment processing.

![Fennel homepage](docs/screenshots/home.jpg)

## Screenshots

| Shopping an aisle | Product page |
|---|---|
| ![Fruit and vegetables aisle with filters](docs/screenshots/catalogue.jpg) | ![Product page for Hass avocados](docs/screenshots/product.jpg) |
| **Trolley** | **Checkout** |
| ![Trolley with order summary](docs/screenshots/trolley.jpg) | ![Three-step checkout](docs/screenshots/checkout.jpg) |
| **Order confirmation and tracking** | **Account and Fennel Rewards** |
| ![Order confirmation with live tracking](docs/screenshots/confirmation.jpg) | ![Account overview with rewards card](docs/screenshots/account.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" alt="Homepage on a phone" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-product.jpg" alt="Product page on a phone" width="260">
</p>
<p align="center"><em>Responsive down to 360px phones</em></p>

## Features

- **Browse:** homepage with seasonal picks and specials, 14 aisles, 78 products
- **Shop page:** filters (aisle, brand, price, tags, in stock, deals) that live in the URL, so a filtered page can be bookmarked or shared
- **Search:** live suggestions with highlighting, recent searches and keyboard navigation
- **Product pages:** zoom and fullscreen gallery, unit prices (R/kg), reviews with filters and a review form, related and recently viewed products
- **Trolley:** mini-trolley drawer, promo codes, free-delivery progress, substitutes, save for later, undo
- **Checkout:** three steps (details, delivery slot, payment) with South African validation (mobile numbers, postal codes, card checksum), express or scheduled delivery, order confirmation with simulated live tracking, and a printable receipt
- **Account:** simulated sign-in and registration, order history with "Buy again", Fennel Rewards tiers, saved address, and preferences that change how the trolley and checkout behave
- **Polish:** page transitions, a "fly to trolley" animation, respect for the system "reduce motion" setting, responsive from 360px phones to wide desktops, and pages split into separate files that load on demand

## Try it

| What | How |
|---|---|
| Demo account | On the sign-in page, choose **Try the demo account** (any email plus an 8+ character password also works) |
| Promo codes | `FRESH10` (10% off fresh aisles), `WELCOME50` (R50 off R300+), `FREEDEL` (free delivery) |
| Test card | `4242 4242 4242 4242`, any future expiry, any 3-digit CVV (nothing is charged) |
| Reset | Account › Preferences › **Clear all my data** |

## Tech

React 19, Vite 8, Tailwind CSS 4, React Router 7, Framer Motion, lucide-react, Vitest.

## Scripts

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm test           # unit tests (Vitest)
npm run lint       # ESLint
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  pages/            one component per route (most load on demand, see routes.js)
  components/       layout, home, products, cart, checkout, account, common UI
  context/          cart, wishlist, user and toast providers (React context)
  hooks/            useLocalStorage, useStore, useDocumentTitle, ...
  data/             mock products, aisles, promos, reviews
  utils/            pure logic: cart totals, filters, search, validation, delivery slots
  utils/__tests__/  unit tests for that logic
```

## Deploying

`npm run build` produces a static site in `dist/` that any static host can serve.
Because the app uses real URLs such as `/product/p001`, configure the host to serve
`index.html` for unknown paths (the "SPA fallback" or "rewrite" setting), so that
opening a deep link or refreshing a page works. For Apache or LiteSpeed hosting (cPanel,
Namecheap) this is already handled by `public/.htaccess`, which is copied into `dist/`.

## Credits

Product photography from [Unsplash](https://unsplash.com) (see `public/images/products/CREDITS.md`).
Fennel is a fictional brand created for this project.
