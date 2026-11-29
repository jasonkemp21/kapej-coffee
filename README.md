# Kapéj Coffee Roasters website concept

A concept redesign for Kapéj Coffee Roasters, 1447 N Sedgwick St, Chicago, built by Jason Kemp.

This is not the shop's live site. It is a working preview to look at together. Nothing here takes an order, a payment or a message. Every form saves to a demo inbox in the visitor's own browser and goes nowhere else.

## What is in it

- Home, with open or closed status worked out from the posted hours
- Menu and order ahead: the full menu with prices, a pickup order list and a pickup time picker
- Coffee profiles: the fifteen coffees from the current site, with a hold request
- Groups and gifts: Joe to Go, gift cards, shirts
- Story
- Visit and contact
- A demo staff inbox at `#admin`, where the demo forms land

It is a plain static site. No framework and no build step. Open `index.html` in a browser, or serve the folder with any static server.

## Folder map

```
index.html      all pages and copy
css/site.css    all styles
js/site.js      hours, menu, coffee profiles and the demo forms
img/            photos (webp)
README.md       this file
```

Pages are switched with the part of the address after the `#`, for example `#menu` or `#visit`. `#/menu` works too. There are no server rewrites, so it runs from a GitHub Pages project URL as is.

## How to edit

**Hours.** Open `js/site.js` and change the `HOURS` list at the top. Each line is one day, in minutes after midnight (7:00 am is 420, 3:30 pm is 930). The hours table and the open or closed status update from it. The hours are also written out as a sentence in `index.html` (hero, Visit page, Groups form hint, footer) and in `renderHours` in `js/site.js`. Search for `7:00 am` and update those too.

**Menu and prices.** In `js/site.js`, edit `MENU`. Each line is a name and its sizes with prices. Prices were copied from the shop's Clover menu on November 18, 2026.

**Coffee profiles.** In `js/site.js`, edit `BEANS`. Each bag photo is `img/bag-<slug>.webp`.

**Links.** Search `index.html` for these and replace them everywhere they appear:

- Clover ordering: `https://www.clover.com/online-ordering/kapej-coffee-chicago`
- Directions: the `google.com/maps/dir` link
- Phone: `tel:+13122919022` and `(312) 291-9022`
- Email: `kapejcoffee@kapejcoffee.com`
- Instagram and Facebook links on the Visit page

## Photos to replace before launch

Every photo in this preview came from the shop's own public pages (kapejcoffee.com and its Clover ordering page). They are here for the concept preview only.

| File | What it shows | Before launch |
| --- | --- | --- |
| `img/cup-counter.webp` | To-go cup on the counter (from Clover) | replace with owner-supplied photo before launch |
| `img/refresher-counter.webp` | Iced refresher on the counter (from Clover) | replace with owner-supplied photo before launch |
| `img/mug-beans.webp` | Black mug on roasted beans (from Clover) | replace with owner-supplied photo before launch |
| `img/bag-brazil.webp` | Brazil pouch | replace with owner-supplied photo before launch |
| `img/bag-burundi.webp` | Burundi pouch | replace with owner-supplied photo before launch |
| `img/bag-colombia.webp` | Colombia pouch | replace with owner-supplied photo before launch |
| `img/bag-costa-rica.webp` | Costa Rica pouch | replace with owner-supplied photo before launch |
| `img/bag-dominican-republic.webp` | Dominican Republic pouch | replace with owner-supplied photo before launch |
| `img/bag-ethiopia.webp` | Ethiopia pouch | replace with owner-supplied photo before launch |
| `img/bag-guatemala.webp` | Guatemala pouch | replace with owner-supplied photo before launch |
| `img/bag-honduras.webp` | Honduras pouch | replace with owner-supplied photo before launch |
| `img/bag-india-monsoon-malabar.webp` | Monsooned Malabar pouch | replace with owner-supplied photo before launch |
| `img/bag-indonesia-sumatra.webp` | Sumatra pouch | replace with owner-supplied photo before launch |
| `img/bag-malawi.webp` | Malawi pouch | replace with owner-supplied photo before launch |
| `img/bag-nicaragua.webp` | Nicaragua pouch | replace with owner-supplied photo before launch |
| `img/bag-panama.webp` | Panama pouch (small source image) | replace with owner-supplied photo before launch |
| `img/bag-papua-new-guinea.webp` | Papua New Guinea pouch | replace with owner-supplied photo before launch |
| `img/bag-peru.webp` | Peru pouch | replace with owner-supplied photo before launch |
| `img/before-desktop.webp` | Screenshot of the current site, desktop | remove with the "About this concept" panel |
| `img/before-mobile.webp` | Screenshot of the current site, phone | remove with the "About this concept" panel |

Three dashed boxes on the site are photo slots waiting for owner-supplied photos: the shirt (Groups and gifts), the owner at the roaster and the room (Story). The shop's logo file is not used anywhere. The name is set in type.

## Put it on GitHub Pages

1. Create a new public repository, for example `kapej-coffee`.
2. Add an empty file named `.nojekyll` to the folder so GitHub serves the files as they are.
3. Push the folder:
   ```
   git init
   git add .
   git commit -m "Kapéj Coffee Roasters website concept"
   git branch -M main
   git remote add origin https://github.com/<account>/kapej-coffee.git
   git push -u origin main
   ```
4. On GitHub, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
5. The site appears at `https://<account>.github.io/kapej-coffee/` after a minute or two.

## What is and is not wired

- Real: links to Clover, Google Maps, Instagram and Facebook.
- Demo: the pickup order, the bean hold form, the Joe to Go form and the message form. They save to `localStorage` in the visitor's browser under the key `kapej-concept-inbox`. The demo staff inbox at `#admin` reads the same key. Anyone can open it. It is not a login.
- The open or closed status is worked out from the posted hours in Chicago time. It does not know about holidays or early closes.

## Launch checklist

- [ ] Owner confirms menu, prices, hours and which coffees are in stock
- [ ] Replace every photo in the table above and fill the three photo slots
- [ ] Remove the concept strip, the footer concept note and the "About this concept" panel
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`
- [ ] Add LocalBusiness (CafeOrCoffeeShop) schema with name, address, phone, hours and the ordering link
- [ ] Swap the demo forms for a real backend. Production would use a real staff login for the inbox (Jason has used Supabase auth for this) and send form submissions to the shop email
- [ ] Decide how orders are paid: hand off to Clover checkout, or pay at pickup
- [ ] Write a real page title and description for search and sharing
- [ ] Point kapejcoffee.com at the new site and redirect the old page addresses
- [ ] Update the website and ordering links on the Google listing, Instagram and Facebook
