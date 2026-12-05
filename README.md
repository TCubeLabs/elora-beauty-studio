# Élora Beauty Studio

A luxury website for a ladies' hair and beauty salon, built with React, Vite, Tailwind CSS v4, Framer Motion, Lenis smooth scrolling and Lucide icons.

**Live demo:** https://tcubelabs.github.io/elora-beauty-studio/

Every push to `main` rebuilds and redeploys the site through GitHub Actions (`.github/workflows/deploy.yml`).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Make it yours

Almost everything a salon owner would change lives in **`src/data/site.js`**:

| What | Where in `site.js` |
| --- | --- |
| Salon name, phone, WhatsApp number, email, address, hours, social links | `SALON` |
| Services, descriptions, starting prices (INR), durations, photos | `SERVICES` |
| Gallery photos, titles and categories | `GALLERY` |
| Reviews | `TESTIMONIALS` |
| Booking time slots | `TIME_SLOTS` |

Photos are Unsplash IDs (the part after `photo-` in an Unsplash image URL). Swap them for the salon's own photos by putting files in `public/` and pointing the `<Img>` components at them.

**Before going live:** replace the demo phone/WhatsApp number (`919876543210`), email, address and reviews with the salon's real details.

## Booking

The form validates name, Indian mobile number, service, date and time, blocks past slots and shows two simulated "booked" slots per day. On submit it shows a confirmation with a reference number and a **Confirm on WhatsApp** button that sends the full booking to the salon's WhatsApp.

To save bookings to a server, Google Sheet or email service, replace the `setTimeout` in `submit()` inside `src/components/Booking.jsx`.

## Structure

```
src/
  data/site.js          all content and contact details
  lib/smooth.js         Lenis smooth scroll, scroll-to-section, scroll locking
  lib/motion.js         shared easing curves
  components/
    ui/                 Img (responsive lazy images), Reveal/SplitHeading/RevealImage, Button, brand icons
    Preloader, Navbar, Hero, Marquee, About, Services, Gallery (+ lightbox),
    WhyUs, Testimonials, Booking, Footer, FloatingWhatsApp
```
