export const brand = {
  name: 'R.K. ENGINEERING WORKS',
  shortName: 'R.K.',
  tagline: 'QUALITY ENGINEERING. STRONG RELATIONSHIPS. RELIABLE SOLUTIONS.',
  phoneDisplay: '+91 7354911279',
  phone: '+917354911279',
  phoneSecondaryDisplay: '+91 8827562007',
  phoneSecondary: '+918827562007',
  email: 'enquiry@rk.engineering.com',
  whatsapp: '917354911279',
  address: '6, Panchal Market, Tejaji Nagar, Indore, Madhya Pradesh, India.',
  gstin: '23FWMPS4434K1Z0',
  state: 'Madhya Pradesh, Code: 23',
  instagram: 'https://www.instagram.com/rk.engineering045',
}

export const images = {
  logo: '/images/rk-engineering-logo.jpg',
  logoFull: '/images/local/rk-engineering-logo-full.jpeg',
  hero: '/images/hero-crane.png',
  facility: '/images/eot-crane.jpg',
  hoist: '/images/local/double-hoist-system.jpeg',
  products: {
    eotCrane: '/images/local/double-girder-crane-rk.jpeg',
    gantryCrane: '/images/local/gantry-lifting-equipment.jpeg',
    jibCrane: '/images/local/jib-crane-rk.jpeg',
    wireRopeHoist: '/images/local/overhead-hoist-yellow.jpeg',
    goodsLift: '/images/local/goods-lift-platform.jpeg',
    fabrication: '/images/local/double-girder-crane-rk.jpeg',
  },
  services: {
    crane: '/images/local/single-girder-crane-rk.jpeg',
    repair: '/images/local/workshop-overhead-crane.jpeg',
    components: '/images/local/crane-trolley-yellow.jpeg',
    structures: '/images/local/workshop-overhead-crane.jpeg',
    manufacturing: '/images/local/double-girder-crane-rk.jpeg',
    support: '/images/local/single-girder-crane-rk.jpeg',
  },
}

export type ProductCategory = 'crane' | 'lift' | 'hoist'

export const productCategories: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'crane', label: 'Cranes' },
  { id: 'lift', label: 'Lifts' },
  { id: 'hoist', label: 'Hoists' },
]

export const productRange: {
  name: string
  category: ProductCategory
  description: string
  image?: string
  imageAlt?: string
}[] = [
  {
    name: 'Single Girder EOT Crane',
    category: 'crane',
    description: 'Overhead bridge-crane arrangement for material movement within industrial bays.',
    image: images.products.eotCrane,
    imageAlt: 'Orange EOT crane spanning an indoor manufacturing workshop',
  },
  {
    name: 'Double Girder EOT Crane',
    category: 'crane',
    description: 'A double-girder bridge layout for industrial lifting and process handling requirements.',
  },
  {
    name: 'Single Gantry Crane',
    category: 'crane',
    description: 'Ground-supported crane arrangement for outdoor yards and open work areas.',
    image: images.products.gantryCrane,
    imageAlt: 'R.K. Engineering Works gantry and lifting equipment',
  },
  {
    name: 'Double Gantry Crane',
    category: 'crane',
    description: 'Double-girder gantry configuration for material handling across outdoor work areas.',
  },
  {
    name: 'Jib Crane',
    category: 'crane',
    description: 'Localised lifting arrangement for a workstation or production area.',
    image: images.products.jibCrane,
    imageAlt: 'R.K. Engineering Works jib crane product',
  },
  {
    name: 'Electric Goods Lift',
    category: 'lift',
    description: 'Electric-drive option for moving goods vertically between working levels.',
    image: images.products.goodsLift,
    imageAlt: 'Goods lift platform',
  },
  {
    name: 'Hydraulic Goods Lift',
    category: 'lift',
    description: 'Hydraulic-drive option for vertical transfer of materials between floors.',
    image: images.products.goodsLift,
    imageAlt: 'Industrial goods lift platform',
  },
  {
    name: 'Heavy-Duty Overhead Crane Crab',
    category: 'hoist',
    description: 'A travelling hoist-and-trolley assembly for movement along an overhead crane bridge.',
    image: images.hoist,
    imageAlt: 'Hoist and crane structure in an R.K. Engineering Works workshop photo',
  },
  {
    name: 'Heavy-Duty Overhead Winch',
    category: 'hoist',
    description: 'Winch-based lifting equipment for industrial material-handling requirements.',
    image: images.products.wireRopeHoist,
    imageAlt: 'Industrial overhead hoist',
  },
  {
    name: 'European Wire Rope Hoist',
    category: 'hoist',
    description: 'Wire-rope hoist category for project-specific industrial lifting requirements.',
    image: images.products.wireRopeHoist,
    imageAlt: 'Local wire-rope hoist product',
  },
  {
    name: 'Heavy-Duty Wire Rope Hoist',
    category: 'hoist',
    description: 'Wire-rope lifting equipment for industrial material-handling requirements.',
    image: images.products.wireRopeHoist,
    imageAlt: 'Heavy-duty wire-rope hoist',
  },
  {
    name: 'Chain Hoist',
    category: 'hoist',
    description: 'Chain-operated lifting option for workshop and service applications.',
    image: images.hoist,
    imageAlt: 'Hoist and crane structure in an R.K. Engineering Works workshop photo',
  },
]

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
