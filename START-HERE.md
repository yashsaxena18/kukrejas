# Latest source handover

This export matches deployed commit 8c093177b5e6cd8af517bb50d4d4a2ec51efa894, including the desktop dropdowns and mobile accordion navigation.

## Run locally
Install Node.js 22 LTS, extract this ZIP, open the kukreja-nextjs folder and run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production export: `npm run build`. Test cart, filters and navigation destinations: `node --test tests/*.test.mjs`.

## Add to your GitHub
Create an empty private repository named kukreja-fashion-boutique in your GitHub account. In the extracted project folder run:

```sh
git init
git add .
git commit -m "Add Kukreja Next.js storefront demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kukreja-fashion-boutique.git
git push -u origin main
```

Replace YOUR_USERNAME with your GitHub username. Authenticate with GitHub when prompted. This ZIP has no embedded account credentials or Sites hosting identity.

## Included
100 demo products and local images; responsive homepage; collections; product details; desktop dropdown/mobile accordion navigation; cart; wishlist; demo checkout; source tests and lockfile.

This is a frontend demo. Backend admin, Supabase, payment processing, live stock and Shiprocket remain to be integrated. Reference imagery belongs to its owners and must be replaced or licensed before commercial launch.
