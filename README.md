# Nashik Homes

A real estate listing portal demo for Nashik, built as a single HTML file (`nashik-homes.html`).

## Run it

In the folder that holds the file:

```
python -m http.server
```

Then open `http://localhost:8000/nashik-homes.html`. Opening the file directly also works for most features, but GPS and OpenStreetMap requests may be blocked. An internet connection is needed for photos, fonts and location tools.

## Demo logins

| Role | Email | Password | Login page |
|---|---|---|---|
| Admin | admin@demo.in | admin123 | `#login/admin` |
| Agent | agent@demo.in | agent123 | `#login/agent` |
| Agent | ravi@demo.in | agent123 | `#login/agent` |
| Buyer | buyer@demo.in | buyer123 | `#login/buyer` |

Buyers and agents can also sign up. Admin accounts cannot be created from the site.

## Roles

| Role | Can do |
|---|---|
| Guest | Browse, search, compare, use EMI and location tools |
| Buyer | All of the above, plus save properties and send enquiries |
| Agent | Add and edit own listings, upload photos, see enquiries on own listings |
| Admin | Approve, add, edit and delete listings, manage users, see all enquiries |

New and agent-edited listings stay hidden from the public until an admin approves them.

## Features

- Listings for buy or rent, filtered by area, type, bedrooms, budget and text
- Eight areas, sorted nearest first once a location or area is chosen
- Area prices with source and date
- Property pages with photo gallery, saved list, comparison (up to 3) and EMI calculator
- Location page: GPS, place search, map and nearby schools, hospitals, banks, restaurants and fuel
- Light and dark mode

## Services used

| Purpose | Service |
|---|---|
| Place search and address lookup | OpenStreetMap Nominatim |
| Map | OpenStreetMap embed |
| Nearby places | Overpass API |
| Approximate location from IP | ipapi.co |
| Building photos | Pexels |
| Room photos | LoremFlickr |
| Font | Google Fonts (Inter) |

## Data

Everything is stored in the browser's `localStorage` under the key `nashikHomes1`. To reset the sample data, run this in the browser console and reload:

```
localStorage.removeItem('nashikHomes1')
```

## Demo only

- **Listings are invented.** Their sale prices and rents are not real offers.
- **Photos are stock or placeholder images,** not the listed properties or necessarily Nashik.
- **Area rates are fixed in the code** (checked 28 December 2026). They come from different methods, and the College Road figure is the top of a range. Verify before relying on them.
- **Security is not real.** Passwords are stored as plain text and permissions can be bypassed with browser tools.
- **Data stays in one browser.** Enquiries are not sent anywhere.

## To make it live

1. A server and shared database.
2. Secure login, hashed passwords, password reset and server-side permission checks.
3. Cloud storage for real property photos.
4. Email, SMS or WhatsApp alerts for enquiries, with spam protection.
5. Agent identity and RERA verification.
6. Licensed price data and a production maps provider.
7. HTTPS hosting, a domain, backups, and a privacy policy and terms (including location sharing and India's data protection rules). Confirm legal requirements with a lawyer.

## Testing

The JavaScript has had syntax checks only. Test each role, the location tools and mobile layout in a browser before sharing.
