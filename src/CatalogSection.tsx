import { useState } from 'react'
import { Search, X } from 'lucide-react'

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'cranes', label: 'Cranes' },
  { id: 'lifts', label: 'Lifts' },
  { id: 'hoist', label: 'Hoist' },
  { id: 'custom', label: 'Custom' },
] as const

type CategoryId = (typeof categories)[number]['id']
type ProductCategory = Exclude<CategoryId, 'all'>

interface EquipmentProduct {
  title: string
  tag: string
  description: string
  specification: string
  image: string
  imageAlt: string
  categories: ProductCategory[]
  searchTerms: string
  quoteLabel?: string
}

const equipment: EquipmentProduct[] = [
  {
    title: 'Single Girder EOT Crane',
    tag: '1-20 T',
    description: 'Economical overhead lifting for light-to-medium duty applications.',
    specification: 'CAP 1-15 T  SPAN <24M',
    image: '/images/single-girder-eot-crane.png',
    imageAlt: 'Single girder EOT crane in an industrial workshop',
    categories: ['cranes'],
    searchTerms: 'overhead bridge crane 1 ton 5t 10t 15t',
  },
  {
    title: 'Double Girder EOT Crane',
    tag: '10-100 T',
    description: 'Heavy-duty lifting with full hook approach for large, continuous loads.',
    specification: 'CAP 10-100 T  SPAN <32M  DUTY A5-A8',
    image: '/images/240043.png',
    imageAlt: 'Double girder EOT crane in an industrial workshop',
    categories: ['cranes'],
    searchTerms: 'double girder overhead bridge crane 10t 20t 50t 100t',
  },
  {
    title: 'Single Gantry Crane',
    tag: 'OUTDOOR',
    description: 'Ground-supported lifting for yards, ports, and outdoor storage areas.',
    specification: 'CAP 1-15 T',
    image: '/images/240062.png',
    imageAlt: 'Single gantry crane for outdoor material handling',
    categories: ['cranes'],
    searchTerms: 'single gantry outdoor yard port 1t 5t 10t 15t',
  },
  {
    title: 'Double Gantry Crane',
    tag: 'OUTDOOR',
    description: 'Ground-supported lifting for yards, ports, and outdoor storage areas.',
    specification: 'CAP 5-100 T',
    image: '/images/double-gantry-crane.png',
    imageAlt: 'Double gantry crane for outdoor material handling',
    categories: ['cranes'],
    searchTerms: 'double gantry outdoor yard port 5t 50t 100t',
  },
  {
    title: 'Jib Crane',
    tag: '0.25-5 T',
    description: 'Compact, localized lifting for a fixed workstation or production bay.',
    specification: 'CAP 0.25-5 T  WALL / FLOOR MOUNT',
    image: '/images/240089.png',
    imageAlt: 'Jib crane mounted in an industrial workshop',
    categories: ['cranes'],
    searchTerms: 'pillar wall mounted workstation 0.25t 1t 5t',
  },
  {
    title: 'Electric Goods Lift',
    tag: 'MULTI-FLOOR',
    description: 'Vertical transportation of materials between floors in warehouses & plants.',
    specification: 'CAP 0.5-10 T  UP TO 8 FLOORS',
    image: '/images/240140.png',
    imageAlt: 'Electric industrial goods lift platform',
    categories: ['lifts'],
    searchTerms: 'electric goods lift 0.5t 1t 5t 10t 8 floors',
  },
  {
    title: 'Hydraulic Goods Lift',
    tag: 'MULTI-FLOOR',
    description: 'Hydraulic-powered vertical lift for smooth, low-maintenance floor-to-floor transport.',
    specification: 'CAP 0.5-5 T  UP TO 4 FLOORS',
    image: '/images/240150.png',
    imageAlt: 'Hydraulic industrial goods lift platform',
    categories: ['lifts'],
    searchTerms: 'hydraulic goods lift 0.5t 1t 5t 4 floors',
  },
  {
    title: 'Heavy Duty Overhead Crane Crab',
    tag: 'HEAVY DUTY',
    description: 'Reinforced crab built for continuous, high duty-cycle industrial operation.',
    specification: 'CAP 5-100 T',
    image: '/images/240152.png',
    imageAlt: 'Heavy-duty overhead crane crab and hoist system',
    categories: ['hoist'],
    searchTerms: 'crane crab trolley 5t 50t 100t',
  },
  {
    title: 'Heavy Duty Overhead Winch',
    tag: 'HEAVY DUTY',
    description: 'Reinforced winch built for continuous, high duty-cycle industrial operation.',
    specification: 'CAP 5-100 T',
    image: '/images/240157.png',
    imageAlt: 'Heavy-duty industrial overhead winch',
    categories: ['hoist'],
    searchTerms: 'overhead winch 5t 50t 100t',
  },
  {
    title: 'Carl Stahl Electric Chain Hoist',
    tag: 'CARL STAHL • E52',
    description: 'German-engineered heavy-duty electric chain hoist with precision lifting and compact low-headroom design.',
    specification: 'CAP 0.5-10 T   FEM / ISO STANDARD',
    image: '/images/electric-chain-hoist.png',
    imageAlt: 'Carl Stahl Craftsman E52 red and black electric chain hoist',
    categories: ['hoist'],
    searchTerms: 'carl stahl craftsman e52 electric chain hoist german fem iso 0.5t 1t 5t 10t low headroom',
  },
  {
    title: 'Heavy Duty Wire Rope Hoist',
    tag: 'HEAVY DUTY',
    description: 'Reinforced hoist built for continuous, high duty-cycle industrial operation.',
    specification: 'CAP 1-15 T',
    image: '/images/240161.png',
    imageAlt: 'Heavy-duty wire rope hoist',
    categories: ['hoist'],
    searchTerms: 'heavy duty rope hoist 1t 5t 10t 15t',
  },
  {
    title: 'Carl Stahl Wire Rope Hoist',
    tag: 'CARL STAHL • EURO',
    description: 'German-engineered double-rail wire rope hoist offering high precision, low headroom, and heavy-duty reliability.',
    specification: 'CAP 1-50 T   FEM / ISO STANDARD',
    image: '/images/240174.png',
    imageAlt: 'Carl Stahl Craftsman red and black double-rail wire rope hoist',
    categories: ['hoist'],
    searchTerms: 'carl stahl craftsman wire rope hoist double rail german fem iso 1t 10t 50t precision low headroom',
  },
  {
    title: 'Chain Hoist',
    tag: '0.5-10 T',
    description: 'Compact electric/manual hoist for light lifting and workstation use.',
    specification: 'CAP 0.25-3 T  MANUAL / ELECTRIC',
    image: '/images/chain-hoist.png',
    imageAlt: 'Electric chain hoist for industrial lifting',
    categories: ['hoist'],
    searchTerms: 'chain hoist 0.25t 0.5t 1t 3t manual electric',
  },
  {
    title: 'Custom Fabrication',
    tag: 'BESPOKE',
    description: 'Purpose-built structures and lifting attachments engineered to spec.',
    specification: 'ANY CAPACITY   DRAWING-TO-DISPATCH',
    image: '/images/custom-fabrication.png',
    imageAlt: 'Custom fabricated industrial crane structures and lifting attachments',
    categories: ['custom'],
    searchTerms: 'custom fabrication bespoke structure lifting attachments',
    quoteLabel: 'Get Quote',
  },
]

export default function CatalogSection({ onQuote }: { onQuote: (item: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')
  const [search, setSearch] = useState('')
  const query = search.trim().toLocaleLowerCase()
  const filteredEquipment = equipment.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.categories.includes(activeCategory)
    const searchableText = `${product.title} ${product.tag} ${product.description} ${product.specification} ${product.searchTerms}`.toLocaleLowerCase()
    return matchesCategory && (!query || searchableText.includes(query))
  })

  return (
    <section id="products" className="products-section relative z-10">
      <div className="container-shell">
        <header className="products-heading">
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5">
            Products &amp; Services
          </p>
          <h2>
            High-performance <span>lifting equipment</span> for demanding industrial work.
          </h2>
          <p className="products-subtitle">
            Explore our comprehensive range of heavy-duty industrial cranes, hoists, material handling systems, and custom fabrication solutions manufactured for safety, durability, and performance.
          </p>
        </header>

        <div className="products-toolbar">
          <div className="products-tabs" role="group" aria-label="Filter equipment by category">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`products-tab ${activeCategory === category.id ? 'products-tab-active' : ''}`}
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-search-row">
          <label className="products-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search products or specifications</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search products or specifications (e.g. EOT Crane, 5T Hoist)..."
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear product search">
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </label>
          <p className="products-result-count" aria-live="polite">
            Showing {filteredEquipment.length} Industrial Products • Customized as per requirement
          </p>
        </div>

        {filteredEquipment.length > 0 ? (
          <div className="products-card-grid">
            {filteredEquipment.map((product) => (
              <article className="products-card group" key={product.title}>
                <div className="products-card-image">
                  <span className="products-card-tag">{product.tag}</span>
                  <img src={product.image} alt={product.imageAlt} loading="lazy" />
                </div>
                <div className="products-card-content">
                  <h3>{product.title}</h3>
                  <p className="products-card-description">{product.description}</p>
                  <p className="products-card-spec">{product.specification}</p>
                  <button type="button" className="products-card-cta" onClick={() => onQuote(product.title)}>
                    {product.quoteLabel ?? 'Get Quote'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="products-empty-state">
            <Search size={22} aria-hidden="true" />
            <p>No equipment matches that category or search.</p>
            <button type="button" onClick={() => { setSearch(''); setActiveCategory('all') }}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
