# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Indonesian shoppers (mostly on phones, arriving from WhatsApp, Instagram and TikTok links) who want specific goods from Japan: toys, figures, hobby items, fashion and lifestyle products. They already know what they want to buy, roughly where in Japan it is sold, and its approximate yen price. Their job on the site: understand how buying through JTS works, agree to the rules, and join the right WhatsApp group.

## Product Purpose

JTS ("Jasa Tetap Serius") is a Japan personal-shopper (jastip) service run through WhatsApp groups. The website is the front door: it explains the buying flow and rules, announces the current hunting event, and routes visitors into the correct group. All requests, confirmations, invoices and payments stay in WhatsApp. Success = visitors join the right group already understanding the rules, so fewer disputes and repeated questions.

## Positioning

Hunters physically go to stores in Japan during scheduled events and photograph the exact requested item with its price label before buying. Price = label yen × JTS exchange rate. No auction, no bidding.

## Operating Context

Buying flow (by request, every category):
1. Buyer requests in the WA group: item, store, approximate ¥ price.
2. Hunter goes to the store and photographs the item and price label.
3. Buyer confirms ("ambil") or declines if it differs.
4. Hunter buys it; it is marked "DONE".
5. Buyer pays in full by BCA transfer within 1×24 hours of DONE.
6. Item ships / is collected within 30 days; claims need an unboxing video.

Events are time-boxed trips, e.g. "LIVE SHOPPING JAPAN 1–14 DECEMBER". Two groups: Toys & Hobbies, Fashion & Lifestyle. Each requires agreeing to the same 11 rules first.

## Capabilities and Constraints

- Static informational site; no accounts, cart, payment or order tracking.
- Next.js 16 App Router + React 19 + Tailwind 4, pnpm.
- Pokémon cards segment exists but is out of scope for now.
- Bank account, phone number, WA group links and exchange rate are placeholders to be filled by JTS.

## Brand Commitments

- Name: JTS / Jasa Tetap Serius. Handle @jtserius (Instagram, TikTok, Facebook), YouTube "JTS TV", Shopee store.
- Voice: playful, all-caps hype in Indonesian ("SIAP-SIAP DHUAR!", "HAPPY HUNTING!", "JOIN NOW"), casual.
- User-pinned direction: Japanese theme that feels fun, not solemn.

## Evidence on Hand

- The 11 agreement rules (verbatim from the current site), the event dates, social handles.
- No real product photos, testimonials, member counts or reviews yet. Do not invent them; placeholders must be labeled.

## Product Principles

1. Explain the flow before asking anyone to join.
2. WhatsApp stays the place of transaction; the site never pretends to be a shop.
3. Rules are read, not hidden in a modal.
4. Fun in tone, exact in money and deadlines.

## Accessibility & Inclusion

Mobile-first; Indonesian-language UI; respect reduced motion.
