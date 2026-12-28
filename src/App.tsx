import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Building2,
  CarFront,
  Factory,
  HardHat,
  Hammer,
  HeartPulse,
  Leaf,
  PackageCheck,
  Zap,
  Check,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Settings,
  Wrench,
  X,
} from 'lucide-react'
import { brand, images, navigation, productRange } from './site'
import { catalogFamilies } from './catalog-families'
import CatalogSection from './CatalogSection'

const copyrightYear = new Date().getFullYear()
const whatsappMessage =
  'Hello R.K. Engineering Works, I would like to discuss an industrial engineering requirement.'
const whatsappUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`

const services = [
  {
    title: 'EOT crane systems',
    description: 'Manufacture and supply of overhead lifting systems.',
    detail: 'New crane systems',
    icon: Settings,
  },
  {
    title: 'Crane repair & maintenance',
    description: 'Maintenance and repair for existing crane systems.',
    detail: 'Uptime & reliability',
    icon: Wrench,
  },
  {
    title: 'Crane components & spares',
    description: 'Replacement components and spares for crane upkeep.',
    detail: 'Critical components',
    icon: PackageCheck,
  },
  {
    title: 'Industrial structures & fabrication',
    description: 'Project-specific industrial structures and fabrication.',
    detail: 'Built for application',
    icon: Hammer,
  },
]

const industries = [
  {
    name: 'Steel',
    description: 'Ladle handling, billet movement and continuous-casting bay lifts with attention to heat exposure and operating duty.',
    icon: Factory,
  },
  {
    name: 'Automotive',
    description: 'Crane and jib applications around assembly, press-shop and paint-line material flow.',
    icon: CarFront,
  },
  {
    name: 'Cement',
    description: 'Raw-mill, kiln and packing-plant handling where dust protection is part of the equipment brief.',
    icon: Building2,
  },
  {
    name: 'Warehousing',
    description: 'Goods lifts and light-duty EOT cranes for racking, cross-docking and dispatch operations.',
    icon: PackageCheck,
  },
  {
    name: 'Power plants',
    description: 'Turbine-hall and boiler-bay lifting planned around critical loads and site procedures.',
    icon: Zap,
  },
  {
    name: 'Paper mills',
    description: 'Reel and pulp-yard handling for humid or corrosive operating environments.',
    icon: Leaf,
  },
  {
    name: 'Pharmaceuticals',
    description: 'Hoist requirements for controlled, low-particulate environments where cleanroom compatibility is specified.',
    icon: HeartPulse,
  },
  {
    name: 'Construction',
    description: 'Site gantries and precast handling arrangements for outdoor project conditions.',
    icon: HardHat,
  },
  {
    name: 'Food processing',
    description: 'Hygienic material handling, including stainless or wash-down requirements where specified.',
    icon: Leaf,
  },
]

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`brand-lockup ${light ? 'brand-lockup-light' : ''}`} aria-label="R.K. Engineering Works home">
      <span className="brand-logo">
        <img src={images.logo} alt="" />
      </span>
      <span className="brand-name">
        <strong>R.K. ENGINEERING</strong>
        <small>WORKS · INDORE</small>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <>
      <div className="utility-bar">
        <div className="container-shell utility-bar-inner">
          <span><MapPin size={14} aria-hidden="true" /> Indore, Madhya Pradesh</span>
          <div>
            <span className="utility-phone-group">
              <Phone size={13} aria-hidden="true" />
              <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
              <span aria-hidden="true">,</span>
              <a href={`tel:${brand.phoneSecondary}`}>{brand.phoneSecondaryDisplay}</a>
            </span>
            <a className="utility-email" href={`mailto:${brand.email}`}><Mail size={13} aria-hidden="true" /> {brand.email}</a>
          </div>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <div className="container-shell site-header-inner">
          <Logo />
          <nav className="primary-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <a href="#contact" className="button-primary header-quote">
            <span className="header-quote-full">Request a Quote</span>
            <span className="header-quote-short">Quote</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </nav>
      </header>
    </>
  )
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container-shell hero-layout">
        <div className="hero-copy reveal">
          <p className="eyebrow">Industrial cranes &amp; material handling solutions</p>
          <h1>
            <span>Engineered for capacity.</span>
            <span>Built for reliability.</span>
            <strong>Custom lifting systems for demanding industries.</strong>
          </h1>
          <p className="hero-description">
            R.K. Engineering Works manufactures and supplies high-capacity EOT cranes, jib cranes, gantry cranes, goods lifts, wire rope hoists, and industrial material handling systems. Share your lifting requirement to start a project-specific conversation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="button-primary">Request a Quote <ArrowRight size={17} aria-hidden="true" /></a>
            <a href="#products" className="button-secondary">View Our Products <ArrowRight size={17} aria-hidden="true" /></a>
            <a href={`tel:${brand.phone}`} className="hero-call-action"><Phone size={14} aria-hidden="true" /> Call engineering team</a>
          </div>
          <div className="hero-proof-points" aria-label="Company information">
            <span><Check size={14} aria-hidden="true" /> Indore based</span>
            <span><Check size={14} aria-hidden="true" /> GST registered</span>
            <span><Check size={14} aria-hidden="true" /> Custom engineered</span>
            <span><Check size={14} aria-hidden="true" /> Project consultation</span>
          </div>
        </div>
        <figure className="hero-visual reveal">
          <div className="hero-image-frame">
            <img
              src={images.hero}
              alt="R.K. Engineering Works overhead crane installed in an industrial workshop"
              fetchPriority="high"
            />
            <span className="hero-tech-label hero-tech-label-hoist">Hoist assembly</span>
            <span className="hero-tech-label hero-tech-label-girder">Main girder</span>
            <figcaption>
              <span>Industrial lifting</span>
              <strong>EOT crane systems</strong>
            </figcaption>
          </div>
          <div className="hero-spec-card" aria-label="Project-specific crane parameters">
            <div className="hero-spec-card-heading">
              <span>Project parameters</span>
              <strong>Designed to requirement</strong>
            </div>
            <dl>
              <div><dt>Capacity</dt><dd>Project specific</dd></div>
              <div><dt>Span</dt><dd>Project specific</dd></div>
              <div><dt>Lift height</dt><dd>Project specific</dd></div>
              <div><dt>Duty class</dt><dd>Application based</dd></div>
            </dl>
          </div>
        </figure>
      </div>
      <div className="container-shell hero-industry-strip reveal" aria-label="Industries served">
        <span className="hero-industry-label">Industries we serve</span>
        <div>
          <span>Steel</span>
          <span>Automotive</span>
          <span>Cement</span>
          <span>Warehousing</span>
          <span>Power</span>
          <span>Infrastructure</span>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [selectedService, setSelectedService] = useState('')
  const [projectDetails, setProjectDetails] = useState('')
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null)

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12 })
    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const requestQuote = (item: string) => {
    setSelectedService(item)
    setProjectDetails(`I would like to discuss ${item}. Please contact me about the requirements and quotation.`)
    setPreparedWhatsAppUrl(null)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const data = new FormData(form)
    const message = [
      'Hello R.K. Engineering Works, I would like to discuss an industrial engineering requirement.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Product or service: ${data.get('service')}`,
      `Project details: ${data.get('details')}`,
    ].join('\n')
    const url = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setPreparedWhatsAppUrl(url)
  }

  const serviceOptions = [
    ...productRange.map((product) => product.name),
    ...catalogFamilies.map((family) => family.title),
    ...services.map((service) => service.title),
  ]

  return (
    <div className="site-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />

        <section id="about" className="page-section page-section-paper">
          <div className="container-shell about-layout">
            <div className="reveal">
              <SectionHeading
                label="About R.K. Engineering Works"
                title="A practical engineering partner for lifting and fabrication requirements."
              />
              <div className="about-copy">
                <p>
                  R.K. Engineering Works is based in Indore, Madhya Pradesh, and manufactures and supplies EOT cranes, crane components, industrial structures and engineering works.
                </p>
                <p>
                  Whether you are planning a new lifting system or discussing maintenance, components or fabrication, start with the operating requirement and site conditions.
                </p>
              </div>
              <a href="#contact" className="text-link">Discuss your requirement <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <aside className="about-facts reveal" aria-label="Company details">
              <p className="eyebrow">At a glance</p>
              <div><span>Location</span><strong>6, Panchal Market, Tejaji Nagar, Indore</strong></div>
              <div><span>Registration</span><strong>GSTIN {brand.gstin}</strong></div>
              <div><span>Product focus</span><strong>Cranes, hoists, components &amp; structures</strong></div>
            </aside>
          </div>
        </section>

        <CatalogSection onQuote={requestQuote} />

        <section id="industries" className="page-section page-section-paper">
          <div className="container-shell">
            <SectionHeading
              label="Industries served"
              title="Sector-specific lifting expertise."
              description="Every industry lifts differently. Equipment choices depend on load, duty cycle, site environment and applicable requirements."
            />
            <div className="sector-grid">
              {industries.map((industry, index) => {
                const IndustryIcon = industry.icon
                return (
                  <article className="sector-card reveal" key={industry.name}>
                    <div className="sector-card-top">
                      <span className="sector-card-icon"><IndustryIcon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className="sector-card-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{industry.name}</h3>
                    <p>{industry.description}</p>
                    <span className="sector-card-rule" aria-hidden="true" />
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="services" className="page-section page-section-paper">
          <div className="container-shell">
            <SectionHeading
              label="Services"
              title="Engineering work, from crane systems to fabrication."
              description="Discuss the equipment, service or project scope you need. Quotations are prepared on request."
            />
            <div className="service-grid">
              {services.map((service, index) => {
                const ServiceIcon = service.icon
                return (
                  <article className="service-card reveal" key={service.title}>
                    <div className="service-card-header">
                      <span className="service-card-icon"><ServiceIcon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                      <span className="service-card-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="service-card-detail">{service.detail}</p>
                    <h3>{service.title}</h3>
                    <p className="service-card-description">{service.description}</p>
                    <a
                      href="#contact"
                      className="text-link"
                      onClick={(event) => {
                        event.preventDefault()
                        requestQuote(service.title)
                      }}
                    >
                      Discuss {service.title} <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="page-section page-section-paper">
          <div className="container-shell contact-layout">
            <div className="contact-copy">
              <SectionHeading
                label="Contact"
                title="Let’s talk through your requirement."
                description="Send your requirement by WhatsApp, or call/email us directly."
              />
              <div className="contact-links">
                <a href={`tel:${brand.phone}`} className="contact-link">
                  <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                  <span><small>Call the team</small><strong>{brand.phoneDisplay}</strong></span>
                </a>
                <a href={`tel:${brand.phoneSecondary}`} className="contact-link">
                  <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                  <span><small>Alternate number</small><strong>{brand.phoneSecondaryDisplay}</strong></span>
                </a>
                <a href={`mailto:${brand.email}`} className="contact-link">
                  <span className="contact-icon"><Mail size={18} aria-hidden="true" /></span>
                  <span><small>Email</small><strong>{brand.email}</strong></span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=6%2C+Panchal+Market%2C+Tejaji+Nagar%2C+Indore%2C+Madhya+Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
                  <span><small>Visit</small><strong>{brand.address}</strong></span>
                </a>
              </div>
              <div className="contact-quick-actions">
                <a href={`tel:${brand.phone}`} className="button-secondary"><Phone size={15} aria-hidden="true" /> Call now</a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-whatsapp"><MessageCircle size={15} aria-hidden="true" /> WhatsApp</a>
              </div>
            </div>

            <form className="quote-form" onSubmit={submitEnquiry} onChange={() => setPreparedWhatsAppUrl(null)}>
              <div className="quote-form-heading">
                <span className="eyebrow">Request a quote</span>
                <h3>Request a quote</h3>
                <p>We’ll prepare a WhatsApp message for you to review and send.</p>
              </div>
              <div className="form-grid">
                <label htmlFor="quote-name">Name <span>*</span>
                  <input id="quote-name" name="name" autoComplete="name" required />
                </label>
                <label htmlFor="quote-phone">Phone <span>*</span>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    pattern={'\\+?[0-9][0-9 \\(\\)\\-]{5,15}[0-9]'}
                    required
                  />
                </label>
                <label className="form-full" htmlFor="quote-service">Product or service <span>*</span>
                  <select
                    id="quote-service"
                    name="service"
                    value={selectedService}
                    onChange={(event) => setSelectedService(event.currentTarget.value)}
                    required
                  >
                    <option value="" disabled>Select a product or service</option>
                    {selectedService && !serviceOptions.includes(selectedService) && (
                      <option value={selectedService}>{selectedService}</option>
                    )}
                    <optgroup label="R.K. Engineering Works products">
                      {productRange.map((product) => <option key={product.name} value={product.name}>{product.name}</option>)}
                    </optgroup>
                    <optgroup label="Expanded product catalogue">
                      {catalogFamilies.map((family) => <option key={family.id} value={family.title}>{family.title}</option>)}
                    </optgroup>
                    <optgroup label="Services">
                      {services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}
                    </optgroup>
                  </select>
                </label>
                <label className="form-full" htmlFor="quote-details">Project details <span>*</span>
                  <textarea
                    id="quote-details"
                    name="details"
                    rows={5}
                    value={projectDetails}
                    onChange={(event) => setProjectDetails(event.currentTarget.value)}
                    placeholder="Application, capacity, span, lifting height, location or any other details you have."
                    required
                  />
                </label>
              </div>
              <button type="submit" className="button-primary quote-submit">
                Open WhatsApp to Send Enquiry <ArrowRight size={17} aria-hidden="true" />
              </button>
              {preparedWhatsAppUrl && (
                <div className="form-status" role="status" aria-live="polite">
                  <p>Your message is prepared. Review it in WhatsApp and press Send to contact the team.</p>
                  <a href={preparedWhatsAppUrl} target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowRight size={14} aria-hidden="true" /></a>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container-shell footer-grid">
          <div className="footer-about">
            <Logo light />
            <p>R.K. Engineering Works manufactures and supplies EOT cranes, crane components, industrial structures and engineering works in Indore.</p>
            <a href={brand.instagram} target="_blank" rel="noreferrer" className="footer-social">Follow on Instagram <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-link-list">{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-link-list footer-contact-list">
              <span>{brand.address}</span>
              <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
              <a href={`tel:${brand.phoneSecondary}`}>{brand.phoneSecondaryDisplay}</a>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <span>GSTIN: {brand.gstin}</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container-shell footer-bottom-inner">
            <span>© {copyrightYear} R.K. Engineering Works. All rights reserved.</span>
            <span>{brand.tagline}</span>
          </div>
        </div>
      </footer>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with R.K. Engineering Works on WhatsApp" className="floating-whatsapp">
        <MessageCircle size={22} aria-hidden="true" /><span>WhatsApp</span>
      </a>
    </div>
  )
}

export default App
