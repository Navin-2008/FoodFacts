# FoodFacts

Minimal Vite + React app to search Open Food Facts and display nutrition cards.

Run locally:

```bash
npm install
npm run dev
```

Open http://localhost:5173

Notes:
- Search bar uses a controlled input.
- Fetches from `https://world.openfoodfacts.org/cgi/search.pl` with `encodeURIComponent`.
