import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { catalogListings, type CatalogListing } from './catalog-listings'
import { catalogFamilies, catalogGroups, type CatalogFamily } from './catalog-families'
import { brand, productRange } from './site'

const pageSize = 12

function sourceCategoryLabel(sourceCategory: string) {
  const acronyms = new Set(['eot', 'jib'])
  return sourceCategory
    .replace(/\.html$/i, '')
    .split('-')
    .map((word) => acronyms.has(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function matchesListing(listing: CatalogListing, query: string) {
  const content = [
    listing.name,
    listing.sourceCategory,
    listing.listedPrice ?? '',
    listing.minimumOrder ?? '',
    ...listing.specs.flatMap((specification) => [specification.name, specification.value]),
    ...listing.additionalInfo.flatMap((information) => [information.name, information.value]),
  ].join(' ').toLocaleLowerCase()
  return content.includes(query)
}

function listingHighlights(listing: CatalogListing) {
  return listing.specs
    .filter((specification) => /capacity|safe working load|span|lifting height|headroom|girder|hoist type|mounting type/i.test(specification.name))
    .slice(0, 3)
    .map((specification) => `${specification.name}: ${specification.value}`)
    .join(' · ')
}

function enquiryUrl(productName: string, sourceUrl?: string) {
  const message = [
    `Hello R.K. Engineering Works, I would like to enquire about ${productName}.`,
    sourceUrl ? `Reference listing: ${sourceUrl}` : '',
    'Please share current availability and a quotation.',
  ].filter(Boolean).join('\n')
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`
}

function Gallery({
  family,
  imageIndex,
  setImageIndex,
  onClose,
}: {
  family: CatalogFamily
  imageIndex: number
  setImageIndex: (index: number) => void
  onClose: () => void
}) {
  const touchStartX = useRef<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const image = family.gallery[imageIndex]
  const hasMultipleImages = family.gallery.length > 1

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (hasMultipleImages && event.key === 'ArrowRight') {
        setZoomed(false)
        setImageIndex((imageIndex + 1) % family.gallery.length)
      }
      if (hasMultipleImages && event.key === 'ArrowLeft') {
        setZoomed(false)
        setImageIndex((imageIndex - 1 + family.gallery.length) % family.gallery.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [family, hasMultipleImages, imageIndex, onClose, setImageIndex])

  const showPrevious = () => {
    setZoomed(false)
    setImageIndex((imageIndex - 1 + family.gallery.length) % family.gallery.length)
  }
  const showNext = () => {
    setZoomed(false)
    setImageIndex((imageIndex + 1) % family.gallery.length)
  }

  return (
    <div
      className="catalog-gallery-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${family.title} image gallery`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="catalog-gallery">
        <div className="catalog-gallery-toolbar">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--orange)]">Product image</p>
            <h2 className="mt-1 text-[16px] font-bold text-white">{family.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            {image.zoomable && (
              <button
                type="button"
                className="catalog-gallery-control"
                onClick={() => setZoomed(!zoomed)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              >
                {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                <span className="hide-mobile">{zoomed ? 'Zoom out' : 'Zoom in'}</span>
              </button>
            )}
            <button type="button" className="catalog-gallery-close" onClick={onClose} aria-label="Close image gallery" autoFocus>
              <X size={21} />
            </button>
          </div>
        </div>

        <div
          className="catalog-gallery-stage"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current
            const end = event.changedTouches[0]?.clientX
            touchStartX.current = null
            if (start === null || end === undefined || Math.abs(end - start) < 48 || !hasMultipleImages) return
            if (end < start) showNext()
            else showPrevious()
          }}
        >
          {hasMultipleImages && (
            <button type="button" className="catalog-gallery-arrow catalog-gallery-arrow-left" onClick={showPrevious} aria-label="Previous image">
              <ChevronLeft size={25} />
            </button>
          )}
          <div className="catalog-gallery-viewport">
            <img
              src={image.src}
              alt={image.alt}
              className={`catalog-gallery-image ${zoomed ? 'catalog-gallery-image-zoomed' : ''}`}
              draggable={false}
            />
          </div>
          {hasMultipleImages && (
            <button type="button" className="catalog-gallery-arrow catalog-gallery-arrow-right" onClick={showNext} aria-label="Next image">
              <ChevronRight size={25} />
            </button>
          )}
        </div>

        <div className="catalog-gallery-caption">
          <p>{image.alt}</p>
          <span>{imageIndex + 1} / {family.gallery.length}</span>
        </div>

        {hasMultipleImages && (
          <div className="catalog-gallery-thumbnails" aria-label="Choose an image">
            {family.gallery.map((galleryImage, index) => (
              <button
                key={galleryImage.src}
                type="button"
                className={`catalog-gallery-thumbnail ${index === imageIndex ? 'catalog-gallery-thumbnail-active' : ''}`}
                onClick={() => { setZoomed(false); setImageIndex(index) }}
                aria-label={`Show image ${index + 1}: ${galleryImage.alt}`}
                aria-pressed={index === imageIndex}
              >
                <img src={galleryImage.src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ListingDetails({
  listing,
  onQuote,
}: {
  listing: CatalogListing
  onQuote: (item: string) => void
}) {
  const sourcePrice = listing.listedPrice ?? 'Price on Request'
  const highlights = listingHighlights(listing)

  return (
    <details className="catalog-listing">
      <summary className="catalog-listing-summary">
        <span>
          <strong>{listing.name}</strong>
          <small>{sourceCategoryLabel(listing.sourceCategory)}</small>
          {highlights && <small className="catalog-listing-summary-facts">{highlights}</small>}
        </span>
        <span className="catalog-listing-summary-price">{sourcePrice}</span>
        <ChevronDown size={18} className="catalog-listing-chevron" />
      </summary>
      <div className="catalog-listing-content">
        {listing.specs.length > 0 && (
          <section className="catalog-listing-spec-section">
            <h4 className="catalog-listing-spec-title">Technical specifications</h4>
            <dl className="catalog-spec-grid">
              {listing.specs.map((specification, index) => (
                <div key={`${specification.name}-${index}`} className="catalog-spec">
                  <dt>{specification.name}</dt>
                  <dd>{specification.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {listing.additionalInfo.length > 0 && (
          <section className="catalog-listing-spec-section">
            <h4 className="catalog-listing-spec-title">Additional source information</h4>
            <dl className="catalog-spec-grid">
              {listing.additionalInfo.map((information, index) => (
                <div key={`${information.name}-${index}`} className="catalog-spec">
                  <dt>{information.name}</dt>
                  <dd>{information.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <div className="catalog-source-prices">
          <p>
            <span>M.V. Engineering listed price (reference)</span>
            <strong>{sourcePrice}</strong>
          </p>
          <p>
            <span>R.K. Engineering quote</span>
            <strong>Price on Request</strong>
          </p>
          {listing.minimumOrder && (
            <p>
              <span>Minimum order shown by source</span>
              <strong>{listing.minimumOrder}</strong>
            </p>
          )}
        </div>
        <div className="catalog-listing-actions">
          <a href={listing.sourceUrl} target="_blank" rel="noreferrer" className="catalog-text-link">
            Source listing <ExternalLink size={14} />
          </a>
          <a
            href="#contact"
            className="catalog-quote-link"
            onClick={(event) => {
              event.preventDefault()
              onQuote(listing.name)
            }}
          >
            Request a Quote <ArrowRight size={15} />
          </a>
          <a href={enquiryUrl(listing.name, listing.sourceUrl)} target="_blank" rel="noreferrer" className="catalog-quote-link">
            WhatsApp about this item <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </details>
  )
}

export default function CatalogSection({ onQuote }: { onQuote: (item: string) => void }) {
  const [activeGroup, setActiveGroup] = useState<'all' | CatalogFamily['group']>('all')
  const [search, setSearch] = useState('')
  const [activeFamilyId, setActiveFamilyId] = useState<string | null>(null)
  const [variantSearch, setVariantSearch] = useState('')
  const [variantPage, setVariantPage] = useState(1)
  const [galleryFamilyId, setGalleryFamilyId] = useState<string | null>(null)
  const [galleryImageIndex, setGalleryImageIndex] = useState(0)
  const normalizedSearch = search.trim().toLocaleLowerCase()
  const normalizedVariantSearch = variantSearch.trim().toLocaleLowerCase()

  const familyCards = useMemo(() => catalogFamilies.map((family) => {
    const listings = catalogListings.filter((listing) => family.sourceCategories.includes(listing.sourceCategory))
    const localProducts = productRange.filter((product) => family.existingProducts.includes(product.name))
    const matchingListings = normalizedSearch
      ? listings.filter((listing) => matchesListing(listing, normalizedSearch))
      : listings
    const matchingLocalProducts = normalizedSearch
      ? localProducts.filter((product) => `${product.name} ${product.description}`.toLocaleLowerCase().includes(normalizedSearch))
      : localProducts
    const familyTextMatches = `${family.title} ${family.description} ${family.sourceCategories.join(' ')}`.toLocaleLowerCase().includes(normalizedSearch)
    return {
      family,
      listings,
      localProducts,
      matchingListings,
      matchingLocalProducts,
      matchesSearch: !normalizedSearch || familyTextMatches || matchingListings.length > 0 || matchingLocalProducts.length > 0,
    }
  }), [normalizedSearch])

  const visibleFamilies = familyCards.filter(({ family, matchesSearch }) =>
    (activeGroup === 'all' || family.group === activeGroup) && matchesSearch,
  )
  const activeFamilyData = familyCards.find(({ family }) => family.id === activeFamilyId)
  const activeFamily = activeFamilyData?.family
  const activeListings = activeFamilyData?.listings ?? []
  const activeLocalProducts = activeFamilyData?.localProducts ?? []
  const filteredListings = normalizedVariantSearch
    ? activeListings.filter((listing) => matchesListing(listing, normalizedVariantSearch))
    : activeListings
  const filteredLocalProducts = normalizedVariantSearch
    ? activeLocalProducts.filter((product) => `${product.name} ${product.description}`.toLocaleLowerCase().includes(normalizedVariantSearch))
    : activeLocalProducts
  const pageCount = Math.max(1, Math.ceil(filteredListings.length / pageSize))
  const safeVariantPage = Math.min(variantPage, pageCount)
  const visibleListings = filteredListings.slice((safeVariantPage - 1) * pageSize, safeVariantPage * pageSize)
  const galleryFamily = catalogFamilies.find((family) => family.id === galleryFamilyId)

  useEffect(() => {
    if (!activeFamily || galleryFamilyId) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveFamilyId(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeFamily, galleryFamilyId])

  const openFamily = (familyId: string) => {
    const card = familyCards.find((item) => item.family.id === familyId)
    setVariantSearch(card?.matchingListings.length ? search : '')
    setVariantPage(1)
    setActiveFamilyId(familyId)
  }

  const openGallery = (family: CatalogFamily) => {
    setGalleryImageIndex(0)
    setGalleryFamilyId(family.id)
  }

  const goToVariantPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(pageCount, page))
    setVariantPage(nextPage)
    window.requestAnimationFrame(() => {
      document.querySelector('.catalog-variants')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    })
  }

  return (
    <section id="products" className="bg-[var(--paper)] py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="section-label">Products &amp; Services</span>
            <h2 className="mt-5 max-w-[760px] text-[34px] leading-[1.08] font-black tracking-[-0.035em] text-[var(--ink)] sm:text-[46px]">
              Lifting equipment for demanding industrial work.
            </h2>
            <p className="mt-4 max-w-[720px] text-[14px] leading-7 text-[var(--steel)] sm:text-[16px]">
              Browse R.K. Engineering Works products alongside a sourced reference catalogue of cranes, hoists, components and lifts.
            </p>
          </div>
          <div className="catalog-inventory-summary" aria-label="Catalogue size">
            <strong>{productRange.length} R.K. products</strong>
            <span>{catalogListings.length} sourced reference listings</span>
          </div>
        </div>

        <div className="catalog-pricing-note">
          <p>
            Reference prices are from M.V. Engineering listings; R.K. Engineering quotations are <strong>Price on Request</strong>.
          </p>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-group-filters" role="group" aria-label="Filter product categories">
            {catalogGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={activeGroup === group.id}
                className={`catalog-group-filter ${activeGroup === group.id ? 'catalog-group-filter-active' : ''}`}
                onClick={() => setActiveGroup(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>
          <label className="catalog-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search products and specifications</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search products or specifications"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear product search">
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        <p className="catalog-results-count" aria-live="polite">
          {visibleFamilies.length} product families · {normalizedSearch
            ? familyCards.filter((item) => visibleFamilies.some((visible) => visible.family.id === item.family.id))
              .reduce((total, item) => total + item.matchingListings.length, 0)
            : catalogListings.length} reference listings
        </p>

        {visibleFamilies.length > 0 ? (
          <div className="catalog-family-grid">
            {visibleFamilies.map(({ family, listings, localProducts, matchingListings }) => (
              <article key={family.id} className="catalog-family-card">
                <button
                  type="button"
                  className="catalog-swatch"
                  onClick={() => openGallery(family)}
                  aria-label={`Open ${family.title} photo gallery`}
                >
                  <img src={family.coverImage} alt={family.coverAlt} loading="lazy" />
                  <span className="catalog-swatch-caption"><Camera size={14} /> View photos</span>
                </button>
                <div className="catalog-family-body">
                  <div className="catalog-family-meta">
                    <span>{catalogGroups.find((group) => group.id === family.group)?.label}</span>
                    <span>
                      {normalizedSearch ? matchingListings.length : listings.length} reference {listings.length === 1 ? 'listing' : 'listings'}
                    </span>
                  </div>
                  <h3>{family.title}</h3>
                  <p className="catalog-family-description">{family.description}</p>
                  {localProducts.length > 0 && (
                    <p className="catalog-local-count">
                      Also includes {localProducts.length} existing R.K. Engineering {localProducts.length === 1 ? 'product' : 'products'}
                    </p>
                  )}
                  <div className="catalog-card-actions">
                    <button type="button" className="catalog-details-button" onClick={() => openFamily(family.id)}>
                      View Details <ChevronRight size={16} />
                    </button>
                    <button type="button" className="catalog-quote-button" onClick={() => onQuote(family.title)}>
                      Request a Quote <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty-state">
            <Search size={24} />
            <h3>No matching product families</h3>
            <p>Try a different product name, specification, or category.</p>
            <button type="button" onClick={() => { setSearch(''); setActiveGroup('all') }}>Clear filters</button>
          </div>
        )}

        <details className="catalog-credits">
          <summary>Image sources, attribution &amp; licences</summary>
          <p className="mt-3 text-[12px] leading-6 text-[#66727D]">
            Catalogue photographs are from the R.K. Engineering Works local asset folder. Representative images may not show every listed configuration.
          </p>
        </details>
      </div>

      {activeFamily && (
        <div
          className="catalog-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveFamilyId(null)
          }}
        >
          <section className="catalog-dialog" role="dialog" aria-modal="true" aria-labelledby="catalog-dialog-title">
            <header className="catalog-dialog-header">
              <div>
                <span className="section-label">Product details</span>
                <h2 id="catalog-dialog-title">{activeFamily.title}</h2>
                <p>{activeListings.length} sourced listings{activeLocalProducts.length ? ` · ${activeLocalProducts.length} existing R.K. Engineering products` : ''}</p>
              </div>
              <button type="button" className="catalog-dialog-close" onClick={() => setActiveFamilyId(null)} aria-label="Close product details" autoFocus>
                <X size={21} />
              </button>
            </header>

            <div className="catalog-dialog-intro">
              <button type="button" className="catalog-dialog-image" onClick={() => openGallery(activeFamily)} aria-label={`View ${activeFamily.title} photos`}>
                <img src={activeFamily.coverImage} alt={activeFamily.coverAlt} />
                <span><Camera size={14} /> Open image gallery</span>
              </button>
              <div>
                <p className="catalog-dialog-description">{activeFamily.description}</p>
                <p className="catalog-reference-disclaimer">
                  Reference names and specifications are shown as listed by M.V. Engineering. They are not a statement of R.K. Engineering Works' product availability or specifications. Family gallery photos are representative and may not show each exact listed configuration.
                </p>
                {filteredLocalProducts.length > 0 && (
                  <div className="catalog-local-products">
                    <h3>Existing R.K. Engineering range</h3>
                    {filteredLocalProducts.map((product) => (
                      <article key={product.name}>
                        <div>
                          <strong>{product.name}</strong>
                          <p>{product.description}</p>
                        </div>
                        <a href={enquiryUrl(product.name)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name}`}>
                          Enquire <ArrowRight size={14} />
                        </a>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {activeListings.length > 0 ? (
              <div className="catalog-variants">
                <div className="catalog-variants-heading">
                  <div>
                    <h3>Reference product listings</h3>
                    <p>Open any listing to view its published specifications, order details and source price.</p>
                  </div>
                  <label className="catalog-variant-search">
                    <Search size={16} aria-hidden="true" />
                    <span className="sr-only">Search this product family</span>
                    <input
                      type="search"
                      value={variantSearch}
                      onChange={(event) => { setVariantSearch(event.currentTarget.value); setVariantPage(1) }}
                      placeholder="Filter this family"
                    />
                  </label>
                </div>
                <p className="catalog-variant-count" aria-live="polite">
                  {filteredListings.length} of {activeListings.length} reference listings
                </p>
                {visibleListings.length > 0 ? (
                  <div className="catalog-listing-list">
                    {visibleListings.map((listing, index) => (
                      <ListingDetails
                        key={`${listing.sourceCategory}-${listing.sourceUrl}-${(safeVariantPage - 1) * pageSize + index}`}
                        listing={listing}
                        onQuote={onQuote}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="catalog-no-listings">No listings match that search in this family.</p>
                )}
                {pageCount > 1 && (
                  <nav className="catalog-pagination" aria-label="Product listing pages">
                    <button type="button" onClick={() => goToVariantPage(safeVariantPage - 1)} disabled={safeVariantPage === 1}>
                      <ChevronLeft size={16} /> Previous
                    </button>
                    <div className="catalog-page-numbers" aria-label="Choose product listing page">
                      {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                        <button
                          type="button"
                          key={page}
                          className={page === safeVariantPage ? 'catalog-page-number-active' : ''}
                          aria-current={page === safeVariantPage ? 'page' : undefined}
                          onClick={() => goToVariantPage(page)}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    <button type="button" onClick={() => goToVariantPage(safeVariantPage + 1)} disabled={safeVariantPage === pageCount}>
                      Next <ChevronRight size={16} />
                    </button>
                  </nav>
                )}
              </div>
            ) : (
              <div className="catalog-custom-note">
                <p>This is an existing R.K. Engineering Works service. Contact us to discuss project scope and a quotation.</p>
                <a href={enquiryUrl(activeFamily.title)} target="_blank" rel="noreferrer" className="catalog-quote-button">
                  Enquire about this service <ArrowRight size={15} />
                </a>
              </div>
            )}
          </section>
        </div>
      )}

      {galleryFamily && (
        <Gallery
          family={galleryFamily}
          imageIndex={galleryImageIndex}
          setImageIndex={setGalleryImageIndex}
          onClose={() => setGalleryFamilyId(null)}
        />
      )}
    </section>
  )
}
