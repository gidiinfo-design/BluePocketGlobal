export interface ProductLine {
  id: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  highlights: string[];
  specs?: { label: string; value: string }[];
  useCases: string[];
  badge: string;
  image: string;
  imageAlt: string;
}

export const COMPANY_INFO = {
  name: 'BluePocket Global',
  tagline: 'Everyday. Made Better.',
  secondaryTagline: 'From Concept to Commerce.',
  heroHeadline: 'Everyday Essentials for a Better Life.',
  heroSubline: 'Electronics · Work & Lifestyle · Travel · Home & More',
  founder: {
    name: 'Rajat Puri',
    role: 'Founder & CEO',
  },
  contact: {
    phone: '+91 98 1000 1234',
    phoneHref: 'tel:+919810001234',
    email: 'rajat@bluepocket.in',
    emailHref: 'mailto:rajat@bluepocket.in',
    website: 'www.bluepocket.in',
    websiteHref: 'https://www.bluepocket.in',
    addressLine1: 'A-25, Gujranwala Town, Part 1',
    addressLine2: 'New Delhi – 110009, India',
    fullAddress: 'BluePocket Global, A-25, Gujranwala Town, Part 1, New Delhi – 110009, India',
  },
  brandTone: ['Friendly', 'Modern', 'Practical', 'Reliable', 'Youthful'],
} as const;

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'mobile-accessories',
    name: 'Mobile Accessories',
    shortLabel: 'Chargers, Cables, Power Banks',
    subtitle: 'High-efficiency power & connectivity engineered for daily carry',
    description:
      'Compact, multi-device charging solutions led by our 67W GaN Fast Charger—combining Power Delivery speed, thermal safety, and pocket-ready portability.',
    highlights: [
      '67W GaN Fast Charging with Power Delivery (PD)',
      'Multi-device compatible across laptops, tablets & phones',
      'Compact & safe architecture with built-in surge protection',
      'Braided cables and high-density everyday power banks',
    ],
    specs: [
      { label: 'Flagship Output', value: '67W GaN PD' },
      { label: 'Compatibility', value: 'Multi-Device' },
      { label: 'Form Factor', value: 'Compact & Safe' },
    ],
    useCases: ['Daily Commute', 'Business Travel', 'Multi-Device Desks'],
    badge: '67W GaN Series',
    image: '/assets/products/gan-charger.jpg',
    imageAlt: 'BluePocket Global 67W GaN Fast Charger and retail packaging',
  },
  {
    id: 'it-peripherals',
    name: 'IT Peripherals',
    shortLabel: 'Desk Mats, Mouse Pads',
    subtitle: 'The Workspace Collection — Crafted for focus and durability',
    description:
      'Premium reversible vegan leather desk pad protectors that guard your surface against spills, stains, and scratches while delivering effortless cleaning and smooth mouse tracking.',
    highlights: [
      'Dual-sided reversible vegan leather with refined perimeter stitching',
      'Water-resistant surface wipes clean in seconds',
      'Smooth, precision-friendly surface for optical and laser mice',
      'Available in Classic, Executive, and Mouse Pad dimensions',
    ],
    specs: [
      { label: 'Classic', value: '68.6 × 45 cm' },
      { label: 'Executive', value: '85 × 45 cm' },
      { label: 'Mouse Pad', value: '23 × 23 cm' },
    ],
    useCases: ['Professional Offices', 'Home Workspaces', 'Gaming & Creative Setups'],
    badge: 'Workspace Collection',
    image: '/assets/products/desk-mat.jpg',
    imageAlt: 'BluePocket Global navy vegan leather desk mat on a workspace desk',
  },
  {
    id: 'bags-travel',
    name: 'Bags & Travel',
    shortLabel: 'Laptop Bags, Organizers',
    subtitle: 'Structured carry built for modern work & transit',
    description:
      'Thoughtfully compartmentalized laptop backpacks, padded sleeves, and cable organizers designed to keep everyday tech protected, balanced, and easy to access.',
    highlights: [
      'Dedicated padded laptop & tablet compartments',
      'Weather-conscious fabrics with reinforced stitching',
      'Smart interior pockets for chargers, cables, and documents',
      'Clean silhouettes tailored for office and travel',
    ],
    specs: [
      { label: 'Protection', value: 'Padded Tech Bay' },
      { label: 'Organization', value: 'Multi-Pocket' },
      { label: 'Customization', value: 'Logo Ready' },
    ],
    useCases: ['Corporate Commute', 'Air Travel', 'Onboarding Kits'],
    badge: 'Everyday Carry',
    image: '/assets/products/backpack.jpg',
    imageAlt: 'BluePocket Global structured navy commuter backpack',
  },
  {
    id: 'corporate-gifting',
    name: 'Corporate Gifting',
    shortLabel: 'Premium & Custom',
    subtitle: 'Memorable, practical gift sets tailored to your brand',
    description:
      'Curated combinations of desk mats, GaN chargers, backpacks, and everyday tech essentials—custom-branded and packaged for employee onboarding, client appreciation, and events.',
    highlights: [
      'Custom debossing, embossing, and color-matched packaging',
      'Curated multi-product kits across price tiers',
      'Practical items recipients use every single day',
      'Reliable bulk fulfillment across India and global markets',
    ],
    specs: [
      { label: 'Branding', value: 'Custom Dual-Side' },
      { label: 'Packaging', value: 'Bespoke Gift Boxes' },
      { label: 'Fulfillment', value: 'Bulk & Pan-India' },
    ],
    useCases: ['Employee Onboarding', 'Client Appreciation', 'Conferences & Events'],
    badge: 'Bespoke Kits',
    image: '/assets/products/essentials-bundle.jpg',
    imageAlt: 'BluePocket Global corporate gifting bundle with backpack, desk mat, headphones, and charger',
  },
  {
    id: 'home-essentials',
    name: 'Home Essentials',
    shortLabel: 'Small Appliances',
    subtitle: 'Practical, modern utility for everyday living',
    description:
      'Dependable small appliances and home utility essentials designed around real daily routines—combining clean aesthetics, intuitive controls, and lasting reliability.',
    highlights: [
      'Clean, modern industrial design for contemporary homes',
      'User-friendly operation with dependable build quality',
      'Compact footprints built for urban living spaces',
      'Consistent BluePocket quality standards',
    ],
    specs: [
      { label: 'Design', value: 'Modern & Compact' },
      { label: 'Focus', value: 'Daily Utility' },
      { label: 'Quality', value: 'Tested Reliability' },
    ],
    useCases: ['Modern Kitchens', 'Living Spaces', 'Housewarming Gifts'],
    badge: 'Home & Living',
    image: '/assets/products/essentials-bundle.jpg',
    imageAlt: 'BluePocket Global everyday essentials product collection',
  },
  {
    id: 'oem-private-label',
    name: 'OEM & Private Label',
    shortLabel: 'Product Development & Supply',
    subtitle: 'From Concept to Commerce — built to your specification',
    description:
      'End-to-end OEM and private-label manufacturing partner for brands and enterprises. From material sourcing and custom dual-side branding to packaging and scalable supply.',
    highlights: [
      'Custom dual-side branding & precision logo embossing',
      '100% Made in India capabilities for flagship workspace lines',
      'Full-cycle product development, tooling, and retail packaging',
      'Strict quality control from prototype to commercial dispatch',
    ],
    specs: [
      { label: 'Capability', value: 'Concept to Commerce' },
      { label: 'Origin', value: '100% Made in India*' },
      { label: 'Service', value: 'OEM & White Label' },
    ],
    useCases: ['D2C Brands', 'Enterprise Procurement', 'Retail Chains'],
    badge: 'B2B Partner',
    image: '/assets/products/desk-mat.jpg',
    imageAlt: 'Custom-branded BluePocket Global vegan leather desk mat for OEM and private label',
  },
];

export const OEM_STAGES = [
  {
    step: '01',
    title: 'Concept & Specification',
    detail:
      'Define your target audience, dimensions, materials, and functional requirements with our product team in New Delhi.',
  },
  {
    step: '02',
    title: 'Custom Branding & Tooling',
    detail:
      'Apply precision debossing, dual-side colorways, and custom retail packaging tailored to your brand guidelines.',
  },
  {
    step: '03',
    title: 'Manufacturing & QA',
    detail:
      'Consistent production—including 100% Made in India workspace lines—backed by multi-point inspection.',
  },
  {
    step: '04',
    title: 'Supply & Commerce',
    detail:
      'Scalable dispatch and dependable replenishment so your brand moves seamlessly from concept to commerce.',
  },
];
