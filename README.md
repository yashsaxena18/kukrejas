# Kukreja Fashion & Boutique
Next.js App Router frontend prototype. Run `npm ci` then `npm run dev`. Open http://localhost:3000. `npm run build` generates a static `out/` export.

Features: responsive home, 100-product sample catalogue, category/price/fabric filtering, search, product details and size guide, local wishlist/cart, demo checkout, about/contact/policy pages. Navigation uses URL hashes for static hosting compatibility.

This is frontend only. No real payment, shipping, authentication, message sending or backend admin is connected. Cart and wishlist are stored on the current device. The enquiry and checkout confirmations are demonstrations.

## Images and sample data
Reference catalogue imagery and short product names were sourced from public Narang Ethnics collection feeds on 1 December 2026 for the requested private design preview. Images belong to their respective owners. Replace with client-owned or licensed photographs and verified product specifications before public/commercial launch. Catalogue prices and fabric labels are illustrative and not a representation of Kukreja stock.

## Next stage
After visual approval: add Supabase product/order schema, secure admin, inventory transactions, payment verification and webhooks, Shiprocket integration, approved policies and deployment credentials. Never expose service keys in frontend code.

## Homepage refresh
The updated homepage has two manually selectable campaigns, collection tabs, wedding and bridal occasion cards, a saree atelier and working colour navigation. Brand, catalogue and content remain sample data for approval.

## Verification
Run `node --test tests/store.test.mjs` for catalogue assets, collection membership, intersecting filters, non-mutating sorting, variant merging and free-size/quantity checks. Run `npm run build` for the static production export.

## Handover contents
`app/page.js`: storefront and preview interactions. `app/style.css`: responsive presentation. `app/products.json`: 100 sample products. `lib/store.mjs`: reusable cart/filter logic. `public/images`: bundled reference images. `tests/store.test.mjs`: eight domain checks.

## Production boundary
This package is a frontend UI prototype, not a ready-to-sell system. Account sign-in, newsletter, enquiry delivery, admin management, payments, real stock and courier bookings need backend integrations. Demo checkout clears the local cart on its preview confirmation; it never charges or creates a real shipment. Approved legal policies and accurate product data must replace placeholders before launch. A client's approval is their decision, not guaranteed by this prototype.

## V3 catalogue and homepage
100 unique sample products: 20 sarees, 16 suits, 16 kurtis, 16 lehengas, 16 accessories, 12 Indo-Western styles and 4 dupattas. Original product IDs remain stable for local wishlists and carts. Added eight category posters, occasion pills, shop-the-look strip, fabric edits, finishing touches, full-size image viewer and session-local recently explored products. Collections display 24 pieces initially with a load-more button. Shipping promises, availability and sales/reviews are not fabricated.
