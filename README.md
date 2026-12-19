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

## Shopify catalogue and checkout

The Next.js app now uses a server runtime. In Vercel, use the Next.js framework preset and remove any custom `out` output-directory setting.

1. In Shopify, set up the Headless sales channel and publish the intended products to it. Add products to the existing matching collections such as Suits, Sarees and Kurtis.
2. In the Vercel project's **Settings → Environment Variables**, set `SHOPIFY_STORE_DOMAIN` to `kukreja-fashion-boutique-gc7g4vgu.myshopify.com`. Set `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` to the private Storefront API token from the Headless storefront. Keep it server-only. Grant product listing and checkout/cart access. To return Fabric, enable storefront access on the `custom.fabric` product metafield.
3. Deploy a preview with those variables and open a collection. Add an available variant, change its quantity in the bag, and confirm that checkout shows the correct items and quantities. A test order is not required for these checks.

Shopify catalogue requests are cached for up to 60 seconds. With no shop domain configured, the app runs in demo mode for local design review. With a configured domain, a catalogue error shows an unavailable state instead of displaying sample stock. Checkout generates a Shopify cart from the current bag, where Shopify validates price and availability.
