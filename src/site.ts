export const brand = {
  name: 'R.K. ENGINEERING WORKS',
  shortName: 'R.K.',
  tagline: 'QUALITY ENGINEERING. STRONG RELATIONSHIPS. RELIABLE SOLUTIONS.',
  phoneDisplay: '+91 8827562007',
  phone: '+918827562007',
  email: 'enquiry@rk.engineering.com',
  whatsapp: '918827562007',
  address: '6, Panchal Market, Tejaji Nagar, Indore, Madhya Pradesh, India.',
  gstin: '23FWMPS4434K1Z0',
  state: 'Madhya Pradesh, Code: 23',
  instagram: 'https://www.instagram.com/rk.engineering045',
}

export const images = {
  logo: '/images/rk-engineering-logo.jpg',
  hero: '/images/eot-crane.jpg',
  facility: '/images/eot-crane.jpg',
  hoist: '/images/instagram-job-2.jpg',
  products: {
    eotCrane: '/images/eot-crane.jpg',
    gantryCrane: '/images/gantry-steelworks.jpg',
    jibCrane: '/images/jib-crane.png',
    wireRopeHoist: '/images/wire-rope-hoist.jpg',
    goodsLift: '/images/goods-lift.jpg',
    fabrication: '/images/fabrication-welding.jpg',
  },
  services: {
    crane: '/images/eot-crane.jpg',
    repair: '/images/crane-maintenance.jpg',
    components: '/images/eot-crane.jpg',
    structures: '/images/eot-crane.jpg',
    manufacturing: '/images/eot-crane.jpg',
    support: '/images/crane-maintenance.jpg',
  },
}

export type ProductCategory = 'crane' | 'lift' | 'hoist' | 'custom'

export const productCategories: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'crane', label: 'Cranes' },
  { id: 'lift', label: 'Lifts' },
  { id: 'hoist', label: 'Hoists' },
  { id: 'custom', label: 'Custom fabrication' },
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
    imageAlt: 'Gantry crane at an industrial steelworks, illustrative reference photo',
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
    imageAlt: 'Wall-mounted jib crane in an industrial building, public-domain archival photo',
  },
  {
    name: 'Electric Goods Lift',
    category: 'lift',
    description: 'Electric-drive option for moving goods vertically between working levels.',
    image: images.products.goodsLift,
    imageAlt: 'Historic freight elevator, used as an illustrative reference photo',
  },
  {
    name: 'Hydraulic Goods Lift',
    category: 'lift',
    description: 'Hydraulic-drive option for vertical transfer of materials between floors.',
    image: images.products.goodsLift,
    imageAlt: 'Historic freight elevator, used as an illustrative reference photo',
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
    imageAlt: 'Orange electric wire-rope hoist, illustrative reference photo',
  },
  {
    name: 'European Wire Rope Hoist',
    category: 'hoist',
    description: 'Wire-rope hoist category for project-specific industrial lifting requirements.',
    image: images.products.wireRopeHoist,
    imageAlt: 'Orange electric wire-rope hoist, illustrative reference photo',
  },
  {
    name: 'Heavy-Duty Wire Rope Hoist',
    category: 'hoist',
    description: 'Wire-rope lifting equipment for industrial material-handling requirements.',
    image: images.products.wireRopeHoist,
    imageAlt: 'Orange electric wire-rope hoist, illustrative reference photo',
  },
  {
    name: 'Chain Hoist',
    category: 'hoist',
    description: 'Chain-operated lifting option for workshop and service applications.',
    image: images.hoist,
    imageAlt: 'Hoist and crane structure in an R.K. Engineering Works workshop photo',
  },
  {
    name: 'Custom Fabrication',
    category: 'custom',
    description: 'Fabricated structures and lifting-related components planned around project requirements.',
    image: images.products.fabrication,
    imageAlt: 'Steel fabrication work in progress, illustrative reference photo',
  },
]

export const productPhotoCredits = [
  {
    label: 'Gantry crane',
    attribution: 'Borvan53',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Slabs_gantry_crane_at_Avil%C3%A9s.jpg',
  },
  {
    label: 'Jib crane',
    attribution: 'United States Department of Energy, public domain; cropped to fit',
    source: 'https://commons.wikimedia.org/wiki/File:Pantex_Plant_Building_12-44-1_Jib_Crane.png',
  },
  {
    label: 'Wire-rope hoist',
    attribution: 'Aldifahri16',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Electric-wire-rope-hoist.jpg',
  },
  {
    label: 'Freight elevator',
    attribution: 'Waltraud.gropius',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:2023-11-06_Historischer_Lastenaufzug_im_Fagus-Werk.jpg',
  },
  {
    label: 'Electric chain hoist',
    attribution: 'Aldifahri16',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Electric-chain-hoist-hoist-elektrik-rantai.jpg',
  },
  {
    label: 'Monorail hoist',
    attribution: 'U.S. Historic American Engineering Record, public domain; cropped',
    source: 'https://commons.wikimedia.org/wiki/File:VIEW_OF_HALF-TON_MONORAIL_HOIST_LOCATED_AT_NORTH_END_OF_BRIDGE_CRANE_-_Vandenberg_Air_Force_Base,_Space_Launch_Complex_3,_Launch_Pad_3_West,_Napa_and_Alden_Roads,_Lompoc,_Santa_HAER_CAL,42-LOMP,1C-48.tif',
  },
  {
    label: 'Crane trolley and lifting device',
    attribution: 'Antti Leppänen',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Trolley_and_lifting_device_overhead_crane_VLJ_repository_2.jpg',
  },
  {
    label: 'Steel-cable winch',
    attribution: 'Gkm563',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Red_wheeled_steel-cable_winch_machine_01.jpg',
  },
  {
    label: 'Steel-cable winch detail',
    attribution: 'Gkm563',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Steel_cable_drum_detail_on_red_winch_machine_02.jpg',
  },
]

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
