# India Mobile Fbg

Mobile accessories storefront for India Mobile Fbg, Forbesganj.

## Current starter features
- Responsive storefront and product categories
- Product search
- Shopping list/cart
- WhatsApp enquiry/order message to +91 7004877330
- Shop address and contact details

## Run locally
1. Install Node.js (LTS).
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Build
Run `npm run build`. The deployable static site is generated in `dist/`.

## Important next setup
This is the first storefront version. Product cards currently contain sample category entries and do not show invented prices or stock. Before taking real payments or managing customer records, connect a backend such as Supabase:
- Supabase Auth for secure admin login and roles
- PostgreSQL tables for products, stock, customers and orders
- Supabase Storage for product photos
- Server-side payment verification for Razorpay

Never put service-role keys, payment secrets, or admin passwords in frontend code.

## Domain
Preferred domain: indiamobilefbg.in. Domain registration and availability must be confirmed with an accredited registrar before DNS can be configured.