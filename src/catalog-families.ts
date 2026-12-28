export type CatalogGroup = 'cranes' | 'hoists' | 'components' | 'lifts'

export interface ProductGalleryImage {
  src: string
  alt: string
  zoomable: boolean
}

export interface CatalogFamily {
  id: string
  group: CatalogGroup
  title: string
  description: string
  coverImage: string
  coverAlt: string
  sourceCategories: readonly string[]
  existingProducts: readonly string[]
  gallery: readonly ProductGalleryImage[]
}

export const catalogGroups: { id: 'all' | CatalogGroup; label: string }[] = [
  { id: 'all', label: 'All equipment' },
  { id: 'cranes', label: 'Cranes' },
  { id: 'hoists', label: 'Hoists & winches' },
  { id: 'components', label: 'Crane components' },
  { id: 'lifts', label: 'Goods lifts' },
]

export const catalogFamilies: CatalogFamily[] = [
  {
    id: 'eot-overhead-cranes',
    group: 'cranes',
    title: 'EOT, Overhead & Underslung Cranes',
    description: 'Single- and double-girder EOT, overhead, and underslung crane listings.',
    coverImage: '/images/local/double-girder-crane-rk.jpeg',
    coverAlt: 'R.K. Engineering Works EOT crane in an industrial workshop',
    sourceCategories: [
      'crane.html',
      'double-girder-eot-crane.html',
      'eot-crane.html',
      'eot-cranes.html',
      'overhead-crane.html',
      'single-beam-eot-crane.html',
      'single-girder-eot-crane.html',
      'single-girder-underslung-crane.html',
      'underslung-crane.html',
    ],
    existingProducts: ['Single Girder EOT Crane', 'Double Girder EOT Crane'],
    gallery: [
      {
        src: '/images/local/double-girder-crane-rk.jpeg',
        alt: 'EOT crane spanning an industrial workshop',
        zoomable: true,
      },
    ],
  },
  {
    id: 'gantry-goliath-cranes',
    group: 'cranes',
    title: 'Gantry & Goliath Cranes',
    description: 'Gantry and goliath crane configurations for material handling.',
    coverImage: '/images/local/gantry-lifting-equipment.jpeg',
    coverAlt: 'Gantry crane in an outdoor industrial yard',
    sourceCategories: [
      'double-girder-goliath-crane.html',
      'gantry-crane.html',
      'goliath-crane.html',
      'industrial-goliath-crane.html',
    ],
    existingProducts: ['Single Gantry Crane', 'Double Gantry Crane'],
    gallery: [
      {
        src: '/images/local/gantry-lifting-equipment.jpeg',
        alt: 'Industrial gantry crane in a steelworks yard',
        zoomable: true,
      },
    ],
  },
  {
    id: 'jib-cranes',
    group: 'cranes',
    title: 'JIB Cranes',
    description: 'JIB crane listings for localized lifting and workstation handling.',
    coverImage: '/images/local/jib-crane-rk.jpeg',
    coverAlt: 'JIB crane and hoist in an industrial building',
    sourceCategories: ['jib-crane.html'],
    existingProducts: ['Jib Crane'],
    gallery: [
      {
        src: '/images/local/jib-crane-rk.jpeg',
        alt: 'JIB crane mounted inside an industrial building',
        zoomable: true,
      },
    ],
  },
  {
    id: 'wire-rope-hoists',
    group: 'hoists',
    title: 'Electric Wire Rope Hoists',
    description: 'Electric rope-hoist listings with the available source specifications.',
    coverImage: '/images/local/overhead-hoist-yellow.jpeg',
    coverAlt: 'Orange electric wire-rope hoist on a white background',
    sourceCategories: [
      'electric-rope-hoist.html',
      'electric-wire-rope-hoist.html',
      'hoist-electric-wire-rope-hoists.html',
      'rope-hoist.html',
      'wire-rope-hoist.html',
      'wire-rope-hoists.html',
    ],
    existingProducts: ['European Wire Rope Hoist', 'Heavy-Duty Wire Rope Hoist'],
    gallery: [
      {
        src: '/images/local/overhead-hoist-yellow.jpeg',
        alt: 'Orange electric wire-rope hoist product photograph',
        zoomable: false,
      },
    ],
  },
  {
    id: 'electric-chain-hoists',
    group: 'hoists',
    title: 'Electric Chain Hoists',
    description: 'Electric chain-hoist listings and their published technical details.',
    coverImage: '/images/local/electric-hoist-blue.jpeg',
    coverAlt: 'Orange electric chain hoist on a white background',
    sourceCategories: ['electric-chain-hoist.html'],
    existingProducts: ['Chain Hoist'],
    gallery: [
      {
        src: '/images/local/electric-hoist-blue.jpeg',
        alt: 'Orange electric chain hoist product photograph',
        zoomable: false,
      },
    ],
  },
  {
    id: 'industrial-hoists',
    group: 'hoists',
    title: 'Industrial Hoists & Hoist Crane Systems',
    description: 'General electric, cable, crane, and industrial hoist listings.',
    coverImage: '/images/local/double-hoist-system.jpeg',
    coverAlt: 'Technician inspecting a hoist in an Indian industrial workshop',
    sourceCategories: [
      'crane-hoist.html',
      'electric-cable-hoist.html',
      'electric-hoist.html',
      'hoist.html',
      'industrial-hoist.html',
    ],
    existingProducts: [],
    gallery: [
      {
        src: '/images/local/double-hoist-system.jpeg',
        alt: 'Technician inspecting a suspended hoist in a workshop',
        zoomable: true,
      },
    ],
  },
  {
    id: 'monorail-hoists',
    group: 'hoists',
    title: 'Monorail Hoists',
    description: 'Monorail hoist listings and the specifications available from the source.',
    coverImage: '/images/local/wire-rope-drum.jpeg',
    coverAlt: 'Monorail hoist mounted on a rail',
    sourceCategories: ['monorail-hoists.html'],
    existingProducts: [],
    gallery: [
      {
        src: '/images/local/wire-rope-drum.jpeg',
        alt: 'Archival photograph of a monorail hoist on a bridge crane',
        zoomable: true,
      },
    ],
  },
  {
    id: 'crane-components',
    group: 'components',
    title: 'Crab Trolleys, End Carriages & Crane Hooks',
    description: 'Crane trolley, end-carriage, and hook listings grouped as crane components.',
    coverImage: '/images/local/crane-trolley-yellow.jpeg',
    coverAlt: 'Overhead crane trolley and lifting device',
    sourceCategories: ['crab-trolley.html', 'crane-hooks.html', 'end-carriage.html'],
    existingProducts: ['Heavy-Duty Overhead Crane Crab'],
    gallery: [
      {
        src: '/images/local/crane-trolley-yellow.jpeg',
        alt: 'Overhead crane trolley and lifting device in an industrial facility',
        zoomable: true,
      },
    ],
  },
  {
    id: 'electric-rope-winches',
    group: 'hoists',
    title: 'Electric Rope Winches',
    description: 'Electric rope-winch listings with source specifications and order details.',
    coverImage: '/images/local/winch-blue.jpeg',
    coverAlt: 'Steel cable drum on a red industrial winch',
    sourceCategories: ['electric-rope-winch.html', 'electric-wire-rope-winch-machine.html'],
    existingProducts: ['Heavy-Duty Overhead Winch'],
    gallery: [
      {
        src: '/images/local/winch-blue.jpeg',
        alt: 'Red wheeled steel-cable winch machine',
        zoomable: true,
      },
      {
        src: '/images/local/wire-rope-drum.jpeg',
        alt: 'Close view of the steel cable drum on a red winch',
        zoomable: true,
      },
    ],
  },
  {
    id: 'industrial-goods-lifts',
    group: 'lifts',
    title: 'Industrial Goods Lifts',
    description: 'Industrial goods-lift listings and the available source specifications.',
    coverImage: '/images/local/goods-lift-platform.jpeg',
    coverAlt: 'Historic enclosed freight elevator',
    sourceCategories: ['industrial-goods-lift.html'],
    existingProducts: ['Electric Goods Lift', 'Hydraulic Goods Lift'],
    gallery: [
      {
        src: '/images/local/goods-lift-platform.jpeg',
        alt: 'Historic enclosed freight elevator in an industrial building',
        zoomable: true,
      },
    ],
  },
]

export const catalogFamilyBySourceCategory = Object.fromEntries(
  catalogFamilies.flatMap((family) =>
    family.sourceCategories.map((sourceCategory) => [sourceCategory, family.id]),
  ),
) as Record<string, string>
