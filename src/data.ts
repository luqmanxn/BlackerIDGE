// Every string, link and piece of seed data for the site lives here.
// Start editing from the top: SITE, then the page sections below it.

export const SITE = {
  name: 'Blackridge Coal',
  tagline: 'Industrial coal supply',
  email: 'luqmanxn@proton.me',
  location: 'Pakistan',
  visit: 'You do not need to know or visit our location now. After we reach a reasonable agreement by email, we ask you to visit our office. Before every deal, this visit is mandatory.',
}

/** Main navigation. The first four sit in the header; the menu shows all of them. */
export const NAV = [
  { label: 'About', to: '/studio' },
  { label: 'Products', to: '/services' },
  { label: 'Deliveries', to: '/work' },
  { label: 'Buyers', to: '/#testimony' },
]
export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'Deliveries', to: '/work' },
  { label: 'Products', to: '/services' },
  { label: 'Company', to: '/studio' },
  { label: 'Careers', to: '/careers' },
  { label: 'Request a quote', to: '/contact' },
]

/*
  Photography and renders. Every image on the site goes through this one
  constant: swap `src` for your own file in public/images/ (or any URL) and
  update `alt`.
  The `holo*` entries are the iridescent chrome objects (transparent webp);
  set one's `src` to '' to fall back to its SVG drawing in components/Holo.tsx.
*/
export const IMAGES = {
  aurora: { src: '/images/coal-lab.jpg', alt: 'Coal samples and testing equipment on a laboratory bench' },
  fold: { src: '/images/coal-briquettes.jpg', alt: 'Stack of pressed black coal briquettes on a grey background' },
  halcyon: { src: '/images/coal-port.jpg', alt: 'Bulk carrier ship loaded with coal at an industrial port terminal' },
  kite: { src: '/images/coal-yard.jpg', alt: 'Haul trucks and a wheel loader moving coal at an open coal yard' },
  meridian: { src: '/images/coal-conveyor.jpg', alt: 'Conveyor belt carrying black coal at a handling plant' },
  nocturne: { src: '/images/coal-pile.jpg', alt: 'Large pile of black industrial coal under dramatic light' },
  portrait: { src: '/images/coal-conveyor.jpg', alt: 'Coal conveyor at the Blackridge handling plant' },
  ostra: { src: '/images/coal-briquettes.jpg', alt: 'Pressed coal briquettes ready for bagging' },
  glass: { src: '/images/coal-lab.jpg', alt: 'Quality technician testing coal samples' },
  lookbook: { src: '/images/coal-yard.jpg', alt: 'Coal loading area with heavy vehicles' },
  holoKnot: { src: '/images/holo/knot.webp', alt: '' },
  holoSphere: { src: '/images/holo/sphere.webp', alt: '' },
  holoCloud: { src: '/images/holo/cloud.webp', alt: '' },
  holoStar: { src: '/images/holo/star.webp', alt: '' },
  holoPrism: { src: '/images/holo/prism.webp', alt: '' },
} as const satisfies Record<string, { src: string; alt: string }>
export type ImageKey = keyof typeof IMAGES

export const HOME = {
  stats: [
    { value: 50, label: ['Partner', 'mines'] },
    { value: 180, label: ['Industrial', 'buyers'] },
    { value: 12, label: ['Export', 'markets'] },
  ],
  captionTop: '50+ partner mines, so your coal can come from anywhere',
  captionBottom: 'Thermal, coking, anthracite and briquettes from vetted mines',
  headline: ['Coal', 'for', 'industry'],
  reachOut: 'Request a quote',
  servicesTitle: ['Our', 'products'],
  manifestoTitle: ['Fuel that', 'keeps industry', 'moving'],
  manifesto:
    'Blackridge Coal supplies thermal coal, coking coal, anthracite and briquettes to power plants, steel mills, cement works and heating plants. We buy from 50+ partner mines, so your coal can come from anywhere. Every lot is sampled, tested and certified before it leaves the yard.',
  approachTitle: ['Why buyers', 'choose us'],
  workTitle: ['Recent', 'deliveries'],
  testimonyTitle: ['What buyers', 'say'],
  clientsLabel: 'Supplying industry across 12 markets',
  cta: {
    title: ['Need coal', 'this month?'],
    body: 'Tell us the grade, volume and delivery port. Our sales team replies with a written quotation within one working day.',
    action: 'Request a quote',
  },
}

export const CLIENTS = ['Vulcan Steel', 'Kestrel Power', 'Northport Cement', 'Helios Glassworks', 'Tasman Rail', 'Bricklane Utilities', 'Ardent Smelters', 'Caldera Chemicals', 'Southgate Ports', 'Lumen Paper']

export type Service = {
  slug: string
  title: string
  short: string
  art: HoloKind
  intro: string
  deliverables: string[]
}
export type HoloKind = 'knot' | 'sphere' | 'cloud' | 'star' | 'prism' | 'grade'

/** Coal grades shown on the JSV coal chart, from low to high calorific value (GCV, kcal/kg). */
export const GRADE_CHART = {
  title: 'JSV coal grades',
  note: 'Calorific value, low to high',
  grades: [
    { name: 'Briquettes', value: '4,800–5,200', width: 34 },
    { name: 'Thermal standard', value: '5,500–5,800', width: 52 },
    { name: 'Thermal premium', value: '6,000–6,300', width: 70 },
    { name: 'Anthracite', value: '6,800–7,200', width: 92 },
  ],
}

export const SERVICES: Service[] = [
  {
    slug: 'thermal-coal',
    title: 'Thermal coal',
    short: 'Steam coal for power and heat',
    art: 'grade',
    intro: 'Consistent steam coal for power stations and industrial boilers, sourced from mines with a proven record of steady calorific value and low ash.',
    deliverables: ['Gross calorific value 5,500–6,300 kcal/kg', 'Low ash and sulphur options', 'Sizing 0–50 mm or to your spec', 'Independent test reports', 'Trial cargoes from 3,000 t'],
  },
  {
    slug: 'coking-coal',
    title: 'Coking coal',
    short: 'Metallurgical coal for steel makers',
    art: 'prism',
    intro: 'Hard coking and semi-hard coking coal for coke ovens and steel mills, with the strength and ash data you need before you commit to a blend.',
    deliverables: ['CSR 55–68 and CRI 22–32', 'Low ash, 8–10%', 'Hard and semi-hard grades', 'Fluidity and ash fusion data', 'Custom blends on request'],
  },
  {
    slug: 'anthracite',
    title: 'Anthracite',
    short: 'High-carbon fuel for industry',
    art: 'star',
    intro: 'High-carbon anthracite for smelters, cement kilns, filters and heating. Low in volatiles and moisture, and available in several sizes.',
    deliverables: ['Fixed carbon 80–88%', 'Low volatile matter', 'Sizes from fines to 80 mm', 'Moisture under 6%', 'Bulk, bagged or palletised'],
  },
  {
    slug: 'briquettes',
    title: 'Coal briquettes',
    short: 'Pressed fuel for heating and boilers',
    art: 'cloud',
    intro: 'Pressed briquettes for district heating, small boilers and home heating. Clean to handle, steady to burn and packed for easy storage.',
    deliverables: ['Smokeless and standard grades', 'Pillow or egg shapes', '25 kg bags or bulk loads', 'Consistent burn and low fines', 'Palletised delivery'],
  },
  {
    slug: 'bulk-supply',
    title: 'Bulk export supply',
    short: 'Port handling and shipping',
    art: 'knot',
    intro: 'From mine gate to your port. We book terminal slots, arrange inspection and prepare the full set of trade documents for every cargo.',
    deliverables: ['FOB, CFR and CIF terms', 'Spot cargoes and term contracts', 'Vessel nomination and laycan', 'Inspection at the load port', 'Bills of lading and certificates'],
  },
]

export const APPROACH = [
  { title: 'Tested quality', body: 'Every lot is sampled and tested by an independent lab before it loads.', art: 'grade' as HoloKind, tone: 'white' as const },
  { title: 'On-time loading', body: 'Booked terminal slots and ready stock keep your vessel or trucks on schedule.', art: 'cloud' as HoloKind, tone: 'violet' as const },
  { title: 'Clear pricing', body: 'One written quote covers coal, freight, testing and documents. No hidden fees.', art: 'star' as HoloKind, tone: 'white' as const },
  { title: 'Full documents', body: 'Certificates, bill of lading and invoice reach you before the cargo arrives.', art: 'sphere' as HoloKind, tone: 'night' as const },
]

export const PROCESS = [
  { step: '01', title: 'Enquiry', body: 'Tell us the grade, volume, quality limits and delivery point. We check stock and send a quote within one working day.' },
  { step: '02', title: 'Agreement', body: 'We confirm the specification, price, laycan or delivery date by email. After a reasonable agreement by email, we ask you to visit our office. Before every deal, this visit is mandatory.' },
  { step: '03', title: 'Loading', body: 'Coal is sampled and tested, then loaded at the terminal or yard under independent supervision.' },
  { step: '04', title: 'Delivery', body: 'Documents are sent on loading and you receive the cargo at the agreed port or site.' },
]

export const ENGAGEMENTS = [
  { name: 'Term contract', price: 'Price on request', length: '6–12 months', body: 'Fixed monthly volumes at a price set for your required grade and calorific value (GCV), so your plant can plan its budget.', points: ['Monthly shipments', 'Fixed price and quality for the term', 'Priority terminal slots', 'Named account manager'], featured: true },
  { name: 'Annual supply', price: 'Price on request', length: '12 months or more', body: 'A full-year supply plan with blended grades and flexible shipment sizes, priced for your required specification.', points: ['Blended grades to your spec', 'Flexible shipment sizes', 'Quarterly price review', 'Dedicated logistics team'] },
]

export const FAQ = [
  { q: 'Do I need to visit your office?', a: 'Not now. You do not need to know or visit our location now. After we reach a reasonable agreement by email, we ask you to visit our office. Before every deal, this office visit is mandatory.' },
  { q: 'What is the smallest order you take?', a: 'Trial cargoes start at 3,000 tonnes for export. Delivered truck loads of briquettes can start at 25 tonnes.' },
  { q: 'How do I know the coal meets my specification?', a: 'Every lot is sampled and tested by an independent laboratory such as SGS or Intertek. The certificate is sent with the shipping documents before the cargo arrives.' },
  { q: 'Which Incoterms do you offer?', a: 'We supply on FOB, CFR and CIF terms at major export ports. Delivered prices are available for domestic buyers.' },
  { q: 'How fast can you load a vessel?', a: 'Spot cargoes usually load two to three weeks after contract signature. Term contract slots are booked in advance.' },
  { q: 'How do I pay?', a: 'Payment is by letter of credit or bank transfer against the shipping documents. New buyers usually start with a prepaid trial cargo.' },
]

export type Project = {
  slug: string
  client: string
  title: string
  year: number
  disciplines: string[]
  cover: ImageKey
  gallery: ImageKey[]
  summary: string
  challenge: string
  approach: string
  results: { value: string; label: string }[]
  quote?: { text: string; name: string; role: string }
  accent: string
}

export const DISCIPLINES = ['Thermal', 'Coking', 'Anthracite', 'Briquettes'] as const

export const PROJECTS: Project[] = [
  {
    slug: 'vulcan-steel',
    client: 'Vulcan Steel',
    title: 'Hard coking coal for a steel mill running non-stop',
    year: 2026,
    disciplines: ['Coking'],
    cover: 'halcyon',
    gallery: ['halcyon', 'aurora', 'meridian'],
    summary: 'A monthly hard coking coal supply for Vulcan’s blast furnaces, with CSR above 62 and ash held under 9.5%.',
    challenge: 'Vulcan’s old supplier missed two shipments in one quarter. The coke ovens needed a steady blend and a supplier who could load on time.',
    approach: 'We reserved a monthly terminal slot and blended two hard coking grades to hold CSR and ash within tight limits. Every lot is tested before loading.',
    results: [
      { value: '12', label: 'Monthly shipments on time' },
      { value: '62+', label: 'CSR held through the year' },
      { value: '0', label: 'Delayed vessels' },
    ],
    quote: { text: 'They load when they say they will, and the quality data is never a surprise.', name: 'Martin Keller', role: 'Raw Materials Manager, Vulcan Steel' },
    accent: '#5b14f5',
  },
  {
    slug: 'kestrel-power',
    client: 'Kestrel Power',
    title: 'Thermal coal for a coastal power station',
    year: 2026,
    disciplines: ['Thermal'],
    cover: 'kite',
    gallery: ['kite', 'nocturne'],
    summary: 'A two-year contract for 60,000 tonnes a month of 5,800 kcal/kg thermal coal for three generating units.',
    challenge: 'Kestrel needed predictable calorific value and ash, and a supplier that could switch from rail to road deliveries when the port was closed.',
    approach: 'We sourced from two mines and blended to a steady 5,800 kcal/kg. A backup road plan kept the station stocked during port maintenance.',
    results: [
      { value: '540k', label: 'Tonnes delivered in year one' },
      { value: '5,830', label: 'Average kcal/kg received' },
      { value: '100%', label: 'Days of stock maintained' },
    ],
    quote: { text: 'Blackridge planned for problems before they happened. Our stock never dropped below ten days.', name: 'Priya Nair', role: 'Head of Fuel, Kestrel Power' },
    accent: '#2f4f6f',
  },
  {
    slug: 'northport-cement',
    client: 'Northport Cement',
    title: 'Anthracite for a cement kiln retrofit',
    year: 2025,
    disciplines: ['Anthracite'],
    cover: 'meridian',
    gallery: ['meridian', 'fold', 'glass'],
    summary: 'Low-volatile anthracite and briquettes for a cement plant moving to a new kiln line.',
    challenge: 'The new kiln needed a stable, low-volatile fuel, but the site had little storage space for larger shipments.',
    approach: 'We shipped anthracite in 40 mm and fine sizes and delivered briquettes to a nearby yard in 25 kg bags, so the plant could pull stock as needed.',
    results: [
      { value: '3', label: 'Grades blended for the kiln' },
      { value: '−18%', label: 'Fuel cost per tonne of clinker' },
      { value: '8', label: 'Delivered loads a week' },
    ],
    accent: '#7a5b3a',
  },
  {
    slug: 'helios-glassworks',
    client: 'Helios Glassworks',
    title: 'Low-ash anthracite for glass furnaces',
    year: 2025,
    disciplines: ['Anthracite', 'Thermal'],
    cover: 'aurora',
    gallery: ['aurora', 'nocturne'],
    summary: 'A single-source anthracite supply with fixed carbon above 85% and ash under 8% for continuous furnace operation.',
    challenge: 'Helios had been buying from three traders and the ash content moved by two points from cargo to cargo.',
    approach: 'We reserved one mine’s output for the account, sampled every 500 tonnes and shared the results before each shipment left the port.',
    results: [
      { value: '85.6%', label: 'Average fixed carbon' },
      { value: '7.4%', label: 'Average ash' },
      { value: '1', label: 'Mine, fully traceable' },
    ],
    quote: { text: 'The consistency of the fuel changed how we run the furnace.', name: 'Sofia Mendes', role: 'Operations Director, Helios Glassworks' },
    accent: '#c2703d',
  },
  {
    slug: 'bricklane-utilities',
    client: 'Bricklane Utilities',
    title: 'Smokeless briquettes for district heating',
    year: 2024,
    disciplines: ['Briquettes'],
    cover: 'fold',
    gallery: ['fold', 'lookbook'],
    summary: 'Palletised smokeless briquettes for 14 district heating plants, delivered through the winter peak.',
    challenge: 'The utility needed clean, low-fines fuel that would store outdoors and arrive on schedule through winter.',
    approach: 'We packed briquettes in weatherproof 25 kg bags on pallets, with weekly deliveries booked in advance for the whole heating season.',
    results: [
      { value: '14', label: 'Plants supplied all winter' },
      { value: '−60%', label: 'Fewer smoke complaints' },
      { value: '0', label: 'Short deliveries' },
    ],
    accent: '#3f5bff',
  },
  {
    slug: 'southgate-ports',
    client: 'Southgate Ports',
    title: 'Trial export cargoes for a new terminal',
    year: 2024,
    disciplines: ['Thermal', 'Anthracite'],
    cover: 'nocturne',
    gallery: ['nocturne', 'halcyon', 'kite'],
    summary: 'Four trial cargoes that helped a new terminal prove its loading rate and quality controls.',
    challenge: 'Southgate needed reliable cargoes while commissioning a new coal berth and proving its systems to buyers.',
    approach: 'We supplied mixed thermal and anthracite cargoes with full inspection at load port and a daily loading report for the terminal team.',
    results: [
      { value: '4', label: 'Trial cargoes loaded' },
      { value: '32h', label: 'Average loading time' },
      { value: '99.5%', label: 'Quality within spec' },
    ],
    accent: '#7b3cff',
  },
]

export const TESTIMONIALS = [
  { quote: 'They load when they say they will, and the quality data is never a surprise.', name: 'Martin Keller', role: 'Raw Materials Manager, Vulcan Steel', project: 'vulcan-steel' },
  { quote: 'Blackridge planned for problems before they happened. Our stock never dropped below ten days.', name: 'Priya Nair', role: 'Head of Fuel, Kestrel Power', project: 'kestrel-power' },
  { quote: 'The consistency of the fuel changed how we run the furnace.', name: 'Sofia Mendes', role: 'Operations Director, Helios Glassworks', project: 'helios-glassworks' },
  { quote: 'Clear quotes, honest quality reports and documents that always arrive on time.', name: 'Luca Bianchi', role: 'Procurement Lead, Northport Cement', project: 'northport-cement' },
]

export const STUDIO = {
  title: ['Built for', 'industry'],
  intro: 'Blackridge Coal is an independent coal supplier based in Pakistan. Since 2009 we have sourced, tested and shipped coal for power stations, steel mills, cement plants and heating utilities in 12 markets. With 50+ partner mines, your coal can come from anywhere.',
  stats: [
    { value: 50, label: 'Partner mines' },
    { value: 180, label: 'Industrial buyers' },
    { value: 12, label: 'Export markets' },
    { value: 17, label: 'Years in coal' },
  ],
  values: [
    { title: 'Test first, ship second', body: 'No cargo leaves without an independent test report. If a lot misses your spec, we do not load it.' },
    { title: 'Clear agreements', body: 'One written quote and one simple contract. You do not need to know or visit our location now. After a reasonable agreement by email, we ask you to visit our office. Before every deal, this visit is mandatory.' },
    { title: 'Ready stock, real dates', body: 'We hold stock at our yard and book terminal slots early, so your delivery date is a date, not a hope.' },
  ],
  team: [
    { name: 'Tariq Mahmood', role: 'Managing Director' },
    { name: 'Ayesha Siddiqui', role: 'Head of Sales' },
    { name: 'Usman Ghani', role: 'Quality Manager' },
    { name: 'Bilal Ahmed', role: 'Logistics Coordinator' },
    { name: 'Fatima Zahra', role: 'Trade Documentation Lead' },
    { name: 'Hamza Sheikh', role: 'Terminal Operations Manager' },
  ],
  awards: [
    { year: 2025, name: 'ISO 9001', note: 'Quality management system' },
    { year: 2024, name: 'ASTM D05', note: 'Coal and coke testing methods' },
    { year: 2023, name: 'SGS', note: 'Independent inspection partner' },
    { year: 2022, name: 'ISO 14001', note: 'Environmental management system' },
  ],
}

export type Role = {
  slug: string
  title: string
  team: string
  location: string
  type: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const CAREERS = {
  title: ['Work', 'with us'],
  intro: 'We hire people who care about doing the job right: safe loading, honest testing and buyers who come back. Join a team of 34 in Pakistan.',
  perks: [
    { title: 'Safety first', body: 'Full training, protective gear and a site culture where anyone can stop a load.' },
    { title: 'Learning budget', body: '$3,000 a year for courses, trade shows or quality accreditations.' },
    { title: 'Family health cover', body: 'Private health cover for you and your family from day one.' },
    { title: 'Annual bonus', body: 'A team bonus when we hit our on-time and zero-incident targets.' },
  ],
}

export const ROLES: Role[] = [
  {
    slug: 'sales-manager',
    title: 'Sales Manager',
    team: 'Sales',
    location: 'Pakistan, hybrid',
    type: 'Full time',
    summary: 'Own buyer accounts from first enquiry to signed contract, and grow term supply across Pakistan and export markets.',
    responsibilities: ['Answer enquiries and prepare quotations', 'Negotiate term supply contracts', 'Visit plants and build buyer relationships', 'Work with logistics on delivery schedules'],
    requirements: ['Four or more years in commodity or industrial sales', 'Confident with numbers and contracts', 'Clear written English', 'A driver licence'],
  },
  {
    slug: 'coal-quality-technician',
    title: 'Coal Quality Technician',
    team: 'Quality',
    location: 'Pakistan yard',
    type: 'Full time',
    summary: 'Sample and test coal lots, manage independent lab checks and keep quality records ready for every shipment.',
    responsibilities: ['Collect samples from stockpiles and trains', 'Run moisture, ash and calorific tests', 'Check lab certificates against contracts', 'Keep the sample store and records in order'],
    requirements: ['Certificate or degree in science or engineering', 'Lab experience, ideally with coal or minerals', 'Careful record keeping', 'Safety-first mindset'],
  },
  {
    slug: 'logistics-coordinator',
    title: 'Logistics Coordinator',
    team: 'Operations',
    location: 'Pakistan',
    type: 'Full time',
    summary: 'Plan truck, rail and vessel movements so every cargo arrives on time and every terminal slot is used.',
    responsibilities: ['Book terminal slots and vessels', 'Schedule road and rail deliveries', 'Track shipments and update buyers', 'Solve delays before they reach the buyer'],
    requirements: ['Two or more years in logistics or shipping', 'Organised and calm under time pressure', 'Good spreadsheet skills', 'Knowledge of export documents is a plus'],
  },
  {
    slug: 'trade-documents-officer',
    title: 'Trade Documents Officer',
    team: 'Trade',
    location: 'Pakistan, hybrid',
    type: 'Full time',
    summary: 'Prepare bills of lading, certificates and invoices so buyers and banks get the right paperwork the first time.',
    responsibilities: ['Prepare shipping and payment documents', 'Check letters of credit', 'Liaise with banks, labs and agents', 'Keep the document archive complete'],
    requirements: ['Experience in trade documentation or shipping', 'Very accurate with names, numbers and dates', 'Understanding of UCP 600 is a plus', 'Clear written English'],
  },
]

export const CONTACT = {
  title: ['Request a', 'quote'],
  intro: 'Tell us the grade, volume and delivery point. Our sales team replies with a written quotation within one working day.',
  budgets: ['Under 5,000 t', '5,000–25,000 t', '25,000–100,000 t', 'Over 100,000 t'] as const,
  timelines: ['Within 2 weeks', 'In 2–4 weeks', 'In 1–3 months', 'Just exploring'] as const,
  services: ['Thermal coal', 'Coking coal', 'Anthracite', 'Coal briquettes', 'Bulk export'] as const,
  steps: ['What you need', 'Volume and timing', 'About you'],
}

export const FOOTER = {
  newsletter: { title: 'Market notes', body: 'One email a month: coal prices, supply news and terminal updates.' },
  legal: `© ${new Date().getFullYear()} Blackridge Coal`,
}
