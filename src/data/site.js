// ─────────────────────────────────────────────────────────────
//  All salon details live here. Change these and the whole site updates.
// ─────────────────────────────────────────────────────────────

export const SALON = {
  name: 'Élora Beauty Studio',
  wordmark: 'ÉLORA',
  founder: 'Elora Kapoor',
  established: 2014,
  city: 'Bandra, Mumbai',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: '919876543210', // country code + number, no "+" or spaces
  email: 'hello@elorabeautystudio.in',
  address: ['2nd Floor, Rosewood Arcade', '14 Linking Road, Bandra West', 'Mumbai 400050'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Linking+Road+Bandra+West+Mumbai',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  rating: 4.9,
  reviewCount: '1,200+',
  hours: [
    { days: 'Monday – Friday', time: '10:00 AM – 8:30 PM' },
    { days: 'Saturday', time: '9:00 AM – 9:00 PM' },
    { days: 'Sunday', time: '9:00 AM – 7:00 PM' },
  ],
}

export const waLink = (text = `Hello ${SALON.name}! I'd like to book an appointment.`) =>
  `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(text)}`

// Unsplash image helper: served as AVIF/WebP at the width we ask for
export const img = (id, w = 1200, extra = '') =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80${extra}`

export const IMAGES = {
  hero: '1546877625-cb8c71916608',
  aboutMain: '1774660810725-fb04e002003d',
  aboutSmall: '1774814304885-bb5cc796a6c3',
  why: '1596462502278-27bfdc403348',
  booking: '1773688189414-7637b9b138e1',
  footer: '1610173827043-9db50e0d8ef9',
}

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'why', label: 'Why Élora' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

export const MARQUEE = [
  'Hair Spa',
  'Bridal Makeup',
  'Balayage',
  'Keratin Smoothening',
  'Hydra Facial',
  'Nail Art',
  'Airbrush Makeup',
  'Threading',
  'Hair Botox',
]

export const STATS = [
  { value: 12, suffix: '+', label: 'Years of artistry' },
  { value: 25, suffix: 'k+', label: 'Happy guests' },
  { value: 18, suffix: '', label: 'Certified experts' },
  { value: 4.9, decimals: 1, suffix: '', label: 'Google rating' },
]

export const SERVICES = [
  {
    id: 'hair',
    name: 'Hair Styling & Hair Spa',
    description:
      'Precision cuts, bouncy blow-dries and nourishing spa rituals that leave hair soft, glossy and full of life.',
    price: 1499,
    duration: '45–90 min',
    image: '1629397685944-7073f5589754',
    icon: 'Scissors',
  },
  {
    id: 'bridal',
    name: 'Bridal Makeup',
    description:
      'HD and airbrush bridal looks designed around your outfit, jewellery and skin. Made to last from pheras to reception.',
    price: 24999,
    duration: '3–4 hrs',
    image: '1600685890506-593fdf55949b',
    icon: 'Crown',
  },
  {
    id: 'facial',
    name: 'Facial & Skin Care',
    description:
      'Hydra facials, glow peels and deep clean-ups chosen for your skin type, for radiance that lasts well beyond the visit.',
    price: 1999,
    duration: '60 min',
    image: '1552693673-1bf958298935',
    icon: 'Flower2',
  },
  {
    id: 'nails',
    name: 'Manicure & Pedicure',
    description:
      'Spa manicures, gel extensions and hand-painted nail art, done with sterilised tools in a calm private suite.',
    price: 899,
    duration: '45–75 min',
    image: '1610992015762-45dca7fa3a85',
    icon: 'Hand',
  },
  {
    id: 'color',
    name: 'Hair Coloring',
    description:
      'Balayage, global colour and highlights by certified colourists, using ammonia-free formulas that protect your hair.',
    price: 2499,
    duration: '2–3 hrs',
    image: '1785456283212-338f5bc44d50',
    icon: 'Palette',
  },
  {
    id: 'wax',
    name: 'Waxing & Threading',
    description:
      'Gentle Rica and chocolate waxing with precise threading for clean, defined brows and silky smooth skin.',
    price: 199,
    duration: '15–60 min',
    image: '1790244342917-b08f24662dde',
    icon: 'Feather',
  },
]

// size: big = 2×2, wide = 2×1, tall = 1×2, base = 1×1
export const GALLERY = [
  { id: 'g1', img: '1756483560049-e7b2208f99a0', cat: 'Bridal', title: 'Royal Bridal Glam', size: 'big' },
  { id: 'g2', img: '1769869174682-19e960909bdb', cat: 'Hair', title: 'Pearl-Pinned Updo', size: 'tall' },
  { id: 'g3', img: '1616394584738-fc6e612e71b9', cat: 'Skin', title: 'Clay Detox Ritual', size: 'base' },
  { id: 'g4', img: '1497433550656-7fb185be365e', cat: 'Hair', title: 'Golden Soft Waves', size: 'wide' },
  { id: 'g5', img: '1675034743339-0b0747047727', cat: 'Studio', title: 'The Styling Lounge', size: 'wide' },
  { id: 'g6', img: '1684868265714-fd2300637c23', cat: 'Bridal', title: 'Nath & Kohl Detail', size: 'tall' },
  { id: 'g7', img: '1554519934-e32b1629d9ee', cat: 'Hair', title: 'Honey Balayage', size: 'tall' },
  { id: 'g8', img: '1594465919760-441fe5908ab0', cat: 'Skin', title: 'Dewy Glass Skin', size: 'base' },
  { id: 'g9', img: '1730003873829-09b4b16444c1', cat: 'Bridal', title: 'Bridal Mehendi', size: 'base' },
  { id: 'g10', img: '1636990490461-b98d2302b9fb', cat: 'Studio', title: 'Blush Vanity Suite', size: 'tall' },
  { id: 'g11', img: '1782787229897-2208730e6f01', cat: 'Hair', title: 'Half-Up Romance', size: 'base' },
  { id: 'g12', img: '1587271598589-3f91d0872f66', cat: 'Bridal', title: 'Graceful Namaste', size: 'tall' },
  { id: 'g13', img: '1655026392641-bf283a5f12d4', cat: 'Skin', title: 'Vitamin C Glow', size: 'base' },
  { id: 'g14', img: '1781450090585-1a511b7066d9', cat: 'Studio', title: 'Arched Mirror Wall', size: 'tall' },
  { id: 'g15', img: '1709477542149-f4e0e21d590b', cat: 'Bridal', title: 'Smoky Eye Artistry', size: 'base' },
  { id: 'g16', img: '1605980766335-d3a41c7332a1', cat: 'Hair', title: 'Silver Ash Melt', size: 'tall' },
]

export const GALLERY_SERVICE = {
  Hair: 'Hair Styling & Hair Spa',
  Bridal: 'Bridal Makeup',
  Skin: 'Facial & Skin Care',
  Studio: '',
}

export const WHY_US = [
  {
    icon: 'Award',
    title: 'Experienced Beauty Professionals',
    text: 'Our 18 stylists, colourists and makeup artists are internationally certified and train every season on the newest techniques.',
  },
  {
    icon: 'Gem',
    title: 'Premium Beauty Products',
    text: 'We work only with salon-grade brands such as Kérastase, Olaplex, MAC and O3+, chosen for results you can see and feel.',
  },
  {
    icon: 'Sparkles',
    title: 'Personalized Treatments',
    text: 'Every visit starts with a one-to-one consultation, so your look is designed for your hair, your skin and your life.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Hygienic Environment',
    text: 'Hospital-grade sterilisation, single-use kits and fresh linen for every guest, every single time.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Customer Satisfaction',
    text: 'Rated 4.9 by over 1,200 guests. If anything isn’t perfect, we’ll fix it within 7 days at no cost.',
  },
]

export const BRANDS = ['Kérastase', 'L’Oréal Professionnel', 'Olaplex', 'MAC', 'O3+', 'Forest Essentials']

export const TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    service: 'Bridal Makeup',
    location: 'Juhu',
    avatar: '1759840278381-bf7d5e332050',
    rating: 5,
    text: 'I wanted to look like myself, only more radiant, on my wedding day. The Élora team did exactly that. My makeup stayed flawless from the pheras to the last dance, and every single photo looks stunning.',
  },
  {
    name: 'Priya Mehta',
    service: 'Balayage & Hair Spa',
    location: 'Khar West',
    avatar: '1783703890139-fa5ba14cf707',
    rating: 5,
    text: 'The best hair colour I have ever had. They spent twenty minutes understanding what I wanted before picking up a brush. Three months later, my balayage still looks salon-fresh.',
  },
  {
    name: 'Riya Desai',
    service: 'Hydra Facial',
    location: 'Bandra West',
    avatar: '1728727217834-b190862837a3',
    rating: 5,
    text: 'The studio is spotless and so calming, and you can tell they use premium products. My skin was glowing for days after the facial. I have already booked my next session.',
  },
  {
    name: 'Sneha Iyer',
    service: 'Keratin Treatment',
    location: 'Santacruz',
    avatar: '1636153279424-cb5d1e00f5a2',
    rating: 5,
    text: 'Frizz-free hair all through the Mumbai monsoon. My stylist explained the aftercare clearly and the result is still perfect two months on. Worth every rupee.',
  },
  {
    name: 'Kavya Nair',
    service: 'Manicure & Pedicure',
    location: 'Andheri West',
    avatar: '1795883103418-5d7d58d145d5',
    rating: 5,
    text: 'Such a relaxing experience. The nail art is so detailed and they open sterilised tool kits right in front of you. It feels like a five-star spa without leaving Bandra.',
  },
]

// 24h value + label. "Booked" slots are simulated per date in Booking.jsx.
export const TIME_SLOTS = [
  { h: 10, label: '10:00 AM' },
  { h: 11, label: '11:00 AM' },
  { h: 12, label: '12:00 PM' },
  { h: 13, label: '01:00 PM' },
  { h: 14, label: '02:00 PM' },
  { h: 15, label: '03:00 PM' },
  { h: 16, label: '04:00 PM' },
  { h: 17, label: '05:00 PM' },
  { h: 18, label: '06:00 PM' },
  { h: 19, label: '07:00 PM' },
]
