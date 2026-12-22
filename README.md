# NYXII — Premium E-Commerce Storefront

A responsive React storefront named **NYXII**, built with the Fake Store API. The interface uses an attractive light glassmorphism style with blue, coral and jewel-tone accents.

## Features
- Product listing fetched from Fake Store API
- Product detail route (`/product/:id`)
- Search, category filtering and price sorting
- Add to cart, remove items and update quantities
- Live cart badge and calculated subtotal/total
- Cart persistence with localStorage
- Wishlist with localStorage persistence
- Product pagination
- Recently viewed products
- Coupon support (`NYXII10` gives 10% off)
- Loading, error, empty-cart and 404 states
- Responsive desktop, tablet and mobile layouts

## Tech stack
React, Vite, React Router, Context API, useState, useEffect, Fetch API, CSS, Lucide React icons.

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Open this folder in VS Code.
3. Open the integrated terminal (Git Bash).
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```

## Deploy
Push the repository to GitHub, import it into Vercel, and use `npm run build` as the build command and `dist` as the output directory.

## Screenshots
Add desktop and mobile screenshots here after running the project.

## AI usage note
AI assistance was used to help scaffold the initial project structure, implement React components and styling, and prepare setup documentation. Review, test and understand the code before submission.

## Notes
The Fake Store API is used for product data. Cart changes are stored locally in browser state/localStorage; checkout is a demonstration only and does not process payments.
