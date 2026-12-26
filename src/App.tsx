import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CircleGauge,
  Cog,
  Hammer,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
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
    description: 'Manufacturing and supply enquiries for overhead lifting systems and material handling requirements.',
    icon: Cog,
  },
  {
    title: 'Crane repair & maintenance',
    description: 'Maintenance and repair enquiries for existing crane systems and related equipment.',
    icon: Wrench,
  },
  {
    title: 'Crane components & spares',
    description: 'Crane components and spare parts for equipment upkeep or replacement requirements.',
    icon: CircleGauge,
  },
  {
    title: 'Industrial structures & fabrication',
    description: 'Engineering and fabrication enquiries for project-specific industrial structures.',
    icon: Hammer,
  },
]

const applications = [
  {
    title: 'Manufacturing & workshops',
    description: 'Overhead cranes and hoists for moving materials within production and service bays.',
    icon: Cog,
  },
  {
    title: 'Warehousing & logistics',
    description: 'Lifting equipment and goods lifts for material movement between work and storage areas.',
    icon: Building2,
  },
  {
    title: 'Steel & fabrication',
    description: 'Crane and hoist arrangements for handling stock, components and fabricated sections.',
    icon: Hammer,
  },
  {
    title: 'Construction & infrastructure',
    description: 'Gantry and lifting equipment for site, yard and project-material handling needs.',
    icon: ShieldCheck,
  },
]

const workPhotos = [
  {
    title: 'Crane maintenance',
    description: 'Inspection and maintenance activity around an industrial hoist.',
    image: images.services.repair,
    alt: 'Technician inspecting an industrial hoist in a workshop',
  },
  {
    title: 'Welding & fabrication',
    description: 'Steel fabrication work in a workshop environment.',
    image: images.products.fabrication,
    alt: 'Worker welding steel with sparks in a fabrication workshop',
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

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <>
      <div className="utility-bar">
        <div className="container-shell utility-bar-inner">
          <span><MapPin size={14} aria-hidden="true" /> Indore, Madhya Pradesh</span>
          <div>
            <a href={`tel:${brand.phone}`}><Phone size={13} aria-hidden="true" /> {brand.phoneDisplay}</a>
            <a className="utility-email" href={`mailto:${brand.email}`}><Mail size={13} aria-hidden="true" /> {brand.email}</a>
          </div>
        </div>
      </div>
      <header className="site-header">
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
          <p className="eyebrow">Industrial engineering · Indore, Madhya Pradesh</p>
          <h1>Engineering reliable lifting solutions <span>for industrial work.</span></h1>
          <p className="hero-description">
            R.K. Engineering Works manufactures and supplies EOT cranes, crane components, industrial structures and engineering works. Share your lifting or fabrication requirement to start a project-specific conversation.
          </p>
          <div className="hero-actions">
            <a href="#products" className="button-primary">Explore Products <ArrowRight size={17} aria-hidden="true" /></a>
            <a href="#contact" className="button-secondary">Request a Quote</a>
          </div>
          <a href={`tel:${brand.phone}`} className="hero-direct-contact">
            <Phone size={15} aria-hidden="true" /> Talk to our team <strong>{brand.phoneDisplay}</strong>
          </a>
        </div>
        <figure className="hero-visual reveal">
          <img
            src={images.hero}
            alt="Orange EOT crane spanning an industrial manufacturing workshop"
            fetchPriority="high"
          />
          <figcaption>
            <span>Material handling</span>
            <strong>EOT crane systems</strong>
          </figcaption>
        </figure>
      </div>
      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><ArrowDown size={16} aria-hidden="true" /></a>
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
      `Company: ${data.get('company') || 'Not provided'}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || 'Not provided'}`,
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

        <section className="trust-strip" aria-label="Business information">
          <div className="container-shell trust-strip-inner">
            <div><span>Based in</span><strong>Indore, Madhya Pradesh</strong></div>
            <div><span>Business focus</span><strong>EOT cranes &amp; material handling</strong></div>
            <div><span>Direct contact</span><strong>Phone, WhatsApp &amp; email</strong></div>
          </div>
        </section>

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

        <section id="industries" className="page-section">
          <div className="container-shell">
            <SectionHeading
              label="Typical applications"
              title="Equipment for the movement of materials."
              description="These are common industrial contexts for cranes, hoists and lifts. Final suitability depends on capacity, layout, duty and site conditions."
            />
            <div className="application-grid">
              {applications.map((application) => {
                const Icon = application.icon
                return (
                  <article className="application-card reveal" key={application.title}>
                    <span className="application-icon"><Icon size={20} aria-hidden="true" /></span>
                    <div>
                      <h3>{application.title}</h3>
                      <p>{application.description}</p>
                    </div>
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
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-card reveal" key={service.title}>
                    <span className="service-icon"><Icon size={22} aria-hidden="true" /></span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a
                      href="#contact"
                      className="text-link"
                      onClick={(event) => {
                        event.preventDefault()
                        requestQuote(service.title)
                      }}
                    >
                      Discuss this service <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="work" className="page-section">
          <div className="container-shell">
            <SectionHeading
              label="Workshop & field work"
              title="Engineering work, in context."
              description="A closer look at crane maintenance and fabrication activity. Contact us to discuss the scope for your site."
            />
            <div className="work-grid">
              {workPhotos.map((photo) => (
                <figure className="work-card reveal" key={photo.title}>
                  <img src={photo.image} alt={photo.alt} loading="lazy" />
                  <figcaption>
                    <span>Workshop activity</span>
                    <strong>{photo.title}</strong>
                    <small>{photo.description}</small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section page-section-paper">
          <div className="container-shell">
            <SectionHeading
              label="How to get started"
              title="A clear brief makes a better first conversation."
              description="Share the details you already know. The team can follow up on the remaining requirements before preparing a quotation."
            />
            <div className="approach-grid">
              {[
                ['01', 'Describe the application', 'Tell us what needs to be lifted or moved, and where the equipment will operate.'],
                ['02', 'Share key requirements', 'Include capacity, span, lifting height, travel, duty and site constraints where available.'],
                ['03', 'Choose how to connect', 'Request a quote through the form, or contact the team directly by phone or WhatsApp.'],
              ].map(([number, title, description]) => (
                <article className="approach-step reveal" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-band">
          <div className="container-shell quote-band-inner">
            <div>
              <p className="eyebrow">Project enquiries</p>
              <h2>Have a lifting or fabrication requirement?</h2>
              <p>Share the application and site details to start a conversation with R.K. Engineering Works.</p>
            </div>
            <div className="quote-band-actions">
              <a href="#contact" className="button-primary">Request a Quote <ArrowRight size={16} aria-hidden="true" /></a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-on-dark"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            </div>
          </div>
        </section>

        <section id="contact" className="page-section page-section-paper">
          <div className="container-shell contact-layout">
            <div className="contact-copy">
              <SectionHeading
                label="Contact"
                title="Let’s talk through your requirement."
                description="Call, email or send a short brief. The enquiry form prepares a WhatsApp message for you to review and send."
              />
              <div className="contact-links">
                <a href={`tel:${brand.phone}`} className="contact-link">
                  <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                  <span><small>Call the team</small><strong>{brand.phoneDisplay}</strong></span>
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
                <h3>Tell us what you need.</h3>
                <p>Required fields are marked *. Your details are placed into a WhatsApp message; nothing is sent until you review and press Send there.</p>
              </div>
              <div className="form-grid">
                <label htmlFor="quote-name">Name <span>*</span>
                  <input id="quote-name" name="name" autoComplete="name" required />
                </label>
                <label htmlFor="quote-company">Company
                  <input id="quote-company" name="company" autoComplete="organization" />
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
                <label htmlFor="quote-email">Email
                  <input id="quote-email" name="email" type="email" autoComplete="email" />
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
            <h3>Product families</h3>
            <div className="footer-link-list">{catalogFamilies.slice(0, 6).map((family) => <a key={family.id} href="#products">{family.title}</a>)}</div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-link-list footer-contact-list">
              <span>{brand.address}</span>
              <a href={`tel:${brand.phone}`}>{brand.phoneDisplay}</a>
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
