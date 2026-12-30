import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  CarFront,
  ClipboardCheck,
  Factory,
  HardHat,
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
  UsersRound,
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

const companyStats = [
  { value: 1200, label: 'Projects completed', icon: ClipboardCheck },
  { value: 12, label: 'Industries served', icon: Factory },
  { value: 450, label: 'Clients', icon: UsersRound },
  { value: 25, label: 'Years experience', icon: CalendarDays },
]

const services = [
  {
    title: 'Crane Manufacturing',
    description: 'EOT, gantry and jib cranes configured for your capacity, span, duty and site.',
    icon: Settings,
    cta: 'Discuss a New Crane',
  },
  {
    title: 'Erection & Installation',
    description: 'Survey, rigging, structural alignment and controlled commissioning at your facility.',
    icon: HardHat,
    cta: 'Plan Erection',
  },
  {
    title: 'Repair & Breakdown',
    description: 'On-site diagnosis and repair of hoists, brakes, motors and electrical systems.',
    icon: Wrench,
    cta: 'Request Breakdown Help',
  },
  {
    title: 'Maintenance & AMC',
    description: 'Scheduled inspection, lubrication, adjustment and documented servicing.',
    icon: CalendarDays,
    cta: 'Plan AMC',
  },
  {
    title: 'Load Testing & Safety',
    description: 'Load testing, deflection checks and safety inspections before continued use.',
    icon: ClipboardCheck,
    cta: 'Schedule Load Testing',
  },
  {
    title: 'Upgrades & Modification',
    description: 'Capacity, span, controls or duty upgrades based on your crane condition.',
    icon: Zap,
    cta: 'Discuss an Upgrade',
  },
  {
    title: 'Dismantling & Shifting',
    description: 'Safe dismantling, transport planning and re-erection at the new location.',
    icon: Building2,
    cta: 'Plan Crane Relocation',
  },
  {
    title: 'Genuine Spare Parts',
    description: 'Hoist, wire rope, wheel, brake and electrical components for existing cranes.',
    icon: PackageCheck,
    cta: 'Find the Right Spare',
  },
]

const serviceProcess = [
  'Site Visit & Survey',
  'Design & Estimate',
  'Execution & Testing',
  'Handover & Support',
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
        <strong>R.K. ENGINEERING WORKS</strong>
        <small>INDORE (M.P.)</small>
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

function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden bg-[#111827] text-white py-16 lg:py-24"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container-shell hero-layout relative z-10 lg:min-h-[520px]">
        <div className="hero-copy lg:col-span-5 xl:col-span-5 lg:flex lg:flex-col lg:justify-center lg:py-2 text-left">
          <p className="eyebrow">INDUSTRIAL CRANES &amp; MATERIAL HANDLING SOLUTIONS</p>
          <h1>Engineering reliable <em className="hero-highlight">lifting solutions</em> for industrial work.</h1>
          <p className="hero-description">
            R.K. Engineering Works manufactures and supplies high-capacity EOT cranes, jib cranes, gantry cranes, goods lifts, wire rope hoists, and industrial material handling systems. Share your lifting requirement to start a project-specific conversation.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="button-primary">Request a Quote <ArrowRight size={17} aria-hidden="true" /></a>
            <a href="#products" className="button-secondary">View Our Products <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="hero-proof-points" aria-label="Company information">
            <span><Check size={14} aria-hidden="true" /> ISO 9001:2015 Certified</span>
            <span><Check size={14} aria-hidden="true" /> Custom Industrial Engineering</span>
            <span><Check size={14} aria-hidden="true" /> Trusted Across India</span>
          </div>
        </div>
        <figure className="hero-visual lg:col-span-7 xl:col-span-7 lg:min-h-[530px] lg:ml-16 lg:pr-8">
          <div className="hero-image-frame relative w-full overflow-hidden rounded-2xl border border-slate-700/40 shadow-2xl lg:min-h-[530px]">
            <img
              src={images.hero}
              alt="R.K. Engineering Works yellow EOT crane with the company nameplate and red hoist"
              fetchPriority="high"
            />
            <figcaption className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10">
              <span className="block text-[10px] tracking-widest text-slate-300 font-bold uppercase">HEAVY-DUTY • 5T CAPACITY</span>
              <strong className="block text-sm font-bold text-white mt-0.5">EOT Crane Systems</strong>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

function AnimatedStatNumber({ value, active }: { value: number; active: boolean }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!active || started.current) return

    started.current = true
    let startTime: number | null = null
    let frame = 0
    const duration = 1900
    const animate = (time: number) => {
      if (startTime === null) startTime = time
      const progress = Math.min((time - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(value * easedProgress))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [active, value])

  return (
    <strong className="stat-value">
      {count.toLocaleString('en-IN')}<span aria-hidden="true">+</span>
    </strong>
  )
}

function StatsStrip() {
  const stripRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return

    if (!('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setActive(true)
      observer.disconnect()
    }, { threshold: 0.2 })

    observer.observe(strip)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={stripRef} className="stats-strip" aria-label="R.K. Engineering Works at a glance">
      <div className="container-shell stats-grid">
        {companyStats.map(({ value, label, icon: Icon }) => (
          <div className="stat-item" key={label}>
            <span className="stat-icon-badge">
              <Icon className="stat-icon" size={22} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <AnimatedStatNumber value={value} active={active} />
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function VideoShowcase() {
  return (
    <section
      className="video-showcase-section relative overflow-hidden bg-white"
      style={{
        backgroundImage: "url('/images/facility-bg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container-shell relative z-10">
        <div className="video-showcase-heading">
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5">
            Inside R.K. Engineering Works
          </p>
          <h2>Watch Our Cranes &amp; Facility in Action</h2>
          <p>A closer look at our manufacturing quality, heavy-duty EOT cranes, and material handling solutions.</p>
        </div>
        <div className="video-player-frame w-full aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-200/80 bg-[#182032]">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onMouseEnter={(e) => e.currentTarget.pause()}
            onMouseLeave={(e) => e.currentTarget.play()}
          >
            <source src="/videos/company-video.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [selectedService, setSelectedService] = useState('')
  const [projectDetails, setProjectDetails] = useState('')
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null)
  const [contactIsVisible, setContactIsVisible] = useState(false)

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

  useEffect(() => {
    const contactSection = document.getElementById('contact')
    if (!contactSection || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      setContactIsVisible(entry.isIntersecting)
    }, { threshold: 0.1 })
    observer.observe(contactSection)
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
    const optionalMessageLine = (label: string, value: FormDataEntryValue | null) =>
      typeof value === 'string' && value.trim() ? `${label}: ${value.trim()}` : null
    const optionalMessageLines = [
      optionalMessageLine('Company', data.get('company')),
      optionalMessageLine('Email', data.get('email')),
      optionalMessageLine('City / Site location', data.get('city')),
      optionalMessageLine('Required capacity', data.get('capacity')),
      optionalMessageLine('Required span', data.get('span')),
    ].filter((line): line is string => line !== null)
    const message = [
      'Hello R.K. Engineering Works, I would like to discuss about requirements.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Product / equipment: ${data.get('service')}`,
      ...optionalMessageLines,
      `Project details / Message: ${data.get('details')}`,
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
        <StatsStrip />
        <VideoShowcase />

        <div className="about-products-backdrop relative isolate overflow-hidden bg-[#F4F6F9] border-y border-slate-200/80">
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-45"
            style={{
              backgroundImage: 'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
            aria-hidden="true"
          />
          <section id="about" className="about-section relative z-10">
            <div className="container-shell about-layout relative z-10">
              <div className="about-content reveal">
                <p className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5">
                  About R.K. Engineering Works
                </p>
                <h2>Your trusted engineering partner for industrial lifting and fabrication.</h2>
                <div className="about-copy">
                  <p>
                    Based in Indore, Madhya Pradesh, R.K. Engineering Works is a leading manufacturer and supplier of heavy-duty EOT cranes, jib cranes, gantry cranes, hoists, industrial steel structures, and customized material handling solutions.
                  </p>
                  <p>
                    From designing new lifting systems to maintenance, spares, and heavy fabrication—we deliver tailored engineering solutions built for performance and safety.
                  </p>
                </div>
                <a href="#contact" className="about-cta">
                  Discuss Your Requirement <ArrowRight size={17} aria-hidden="true" />
                </a>
                <div className="about-highlights" aria-label="Company highlights">
                  <span><BadgeCheck size={17} aria-hidden="true" /> Govt. Registered MSME</span>
                  <span><Award size={17} aria-hidden="true" /> 25+ Years Experience</span>
                  <span><Wrench size={17} aria-hidden="true" /> Custom Fabrication &amp; Lifting Solutions</span>
                </div>
              </div>
              <aside className="about-glance reveal" aria-labelledby="about-glance-heading">
                <p
                  className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5"
                  id="about-glance-heading"
                >
                  At a glance
                </p>
                <div className="about-card-grid">
                  <article className="about-info-card transition-all duration-150 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-xl hover:border-[#D96B27]/60 cursor-pointer">
                    <span className="about-info-card-icon">
                      <MapPin size={24} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Based in &amp; location</h3>
                      <p>6, Panchal Market, Tejaji Nagar, Indore, Madhya Pradesh</p>
                    </div>
                  </article>
                  <article className="about-info-card transition-all duration-150 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-xl hover:border-[#D96B27]/60 cursor-pointer">
                    <span className="about-info-card-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 5h18M6 5v16m0-12 4 2-4 2 4 2-4 2 4 2-4 2 4 2M10 5v16m0-16h7l4 2v2h-4M17 5v9m0 0v2a2 2 0 1 0 4 0v-1" />
                      </svg>
                    </span>
                    <div>
                      <h3>Business &amp; product focus</h3>
                      <p>EOT Cranes, Jib Cranes, Hoists, Spares &amp; Industrial Structures</p>
                    </div>
                  </article>
                  <article className="about-info-card transition-all duration-150 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-xl hover:border-[#D96B27]/60 cursor-pointer">
                    <span className="about-info-card-icon">
                      <BadgeCheck size={24} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Registration (GSTIN)</h3>
                      <p>GSTIN: {brand.gstin}<br />Registered Industrial Manufacturer</p>
                    </div>
                  </article>
                  <article className="about-info-card transition-all duration-150 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-xl hover:border-[#D96B27]/60 cursor-pointer">
                    <span className="about-info-card-icon">
                      <Phone size={24} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Direct contact</h3>
                      <p>
                        <a href={`tel:${brand.phone}`}>+91 7354911279</a>,{' '}
                        <a href={`tel:${brand.phoneSecondary}`}>+91 8827562007</a><br />
                        <a href={`mailto:${brand.email}`}>{brand.email}</a>
                      </p>
                    </div>
                  </article>
                </div>
              </aside>
            </div>
          </section>

          <CatalogSection onQuote={requestQuote} />
        </div>

        <section
          id="industries"
          className="page-section industries-section relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9] py-20 lg:py-24 border-b border-slate-200/80"
        >
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
            aria-hidden="true"
          />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D96B27]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 industries-content">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center industries-layout">
              <div className="lg:col-span-4 industries-intro">
                <p className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5">
                  Industries served
                </p>
                <h2 className="industries-title">Lifting solutions built for your industry.</h2>
                <p className="industries-description">
                  From EOT cranes and hoists to goods lifts, we deliver safe, custom-engineered equipment tailored to your plant&apos;s load, space, and duty needs.
                </p>
                <a className="industries-case-link" href="#contact">
                  Explore Industrial Case Studies <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="lg:col-span-8">
                <div className="sector-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {industries.map((industry) => {
                    const IndustryIcon = industry.icon
                    return (
                      <article
                        className="sector-card reveal transition-all duration-150 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-xl hover:border-[#D96B27]/60 cursor-pointer"
                        key={industry.name}
                      >
                        <div className="sector-card-top">
                          <span className="sector-card-icon"><IndustryIcon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                        </div>
                        <h3>{industry.name}</h3>
                        <p>{industry.description}</p>
                      </article>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="services-contact-background relative isolate overflow-hidden bg-[#F4F6F9] border-t border-slate-200/80">
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-45"
            style={{
              backgroundImage: 'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
            aria-hidden="true"
          />
          <section id="services" className="services-page relative z-10">
            <div className="container-shell relative z-10">
              <header className="services-hero">
                <p className="text-sm md:text-base font-bold uppercase tracking-[0.14em] text-[#D96B27] mb-3 inline-flex items-center gap-2.5">
                  Our Services
                </p>
                <h2>Complete EOT Crane &amp; Engineering Services.</h2>
                <p className="services-hero-description">
                  From a new crane to on-site breakdown support and planned maintenance.
                </p>
                <div className="services-hero-actions">
                  <button type="button" className="services-primary-button" onClick={() => requestQuote('Service quote')}>
                    Get Service Quote <ArrowRight size={17} aria-hidden="true" />
                  </button>
                  <a href="#service-process" className="services-secondary-button">
                    View Work Process <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </header>
  
              <section className="services-grid-section" aria-labelledby="services-grid-title">
                <div className="services-grid-heading">
                  <h2 id="services-grid-title">Engineering Support Across the Crane Lifecycle</h2>
                  <p>Practical lifting solutions for manufacture, operation and upkeep</p>
                </div>
                <div className="services-cards-grid">
                  {services.map((service) => {
                    const ServiceIcon = service.icon
                    return (
                      <article className="services-card" key={service.title}>
                        <span className="services-card-icon">
                          <ServiceIcon size={23} strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <button type="button" className="services-card-link" onClick={() => requestQuote(service.title)}>
                          {service.cta} <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </article>
                    )
                  })}
                </div>
              </section>
  
              <section id="service-process" className="services-process" aria-labelledby="services-process-title">
                <h2 id="services-process-title">Our Process</h2>
                <div className="services-process-steps">
                  {serviceProcess.map((step, index) => (
                    <article className="services-process-step" key={step}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <h3>{step}</h3>
                    </article>
                  ))}
                </div>
              </section>
  
              <section
                className="services-final-cta bg-[#182032] border border-slate-700/60"
                aria-labelledby="services-cta-title"
              >
                <div>
                  <h2 id="services-cta-title">Need Reliable Crane Services?</h2>
                  <p>Talk to our team for manufacturing, AMC, breakdown repairs, or custom lifting solutions.</p>
                  <p className="services-cta-contact">
                    Call / WhatsApp:{' '}
                    <a href={`tel:${brand.phone}`}>+91 7354911279</a>,{' '}
                    <a href={`tel:${brand.phoneSecondary}`}>+91 8827562007</a>
                  </p>
                </div>
                <button type="button" className="services-primary-button" onClick={() => requestQuote('Free service quote')}>
                  Get a Free Quote <ArrowRight size={17} aria-hidden="true" />
                </button>
              </section>
            </div>
          </section>
  
          <section id="contact" className="page-section contact-section relative z-10">
            <div className="container-shell contact-layout relative z-10">
              <section
                className="contact-direct-card bg-[#182032] border border-slate-700/60"
                aria-labelledby="contact-direct-title"
              >
                <h2 id="contact-direct-title">Reach us directly</h2>
                <div className="contact-direct-list">
                  <a href={`tel:${brand.phone}`} className="contact-direct-row">
                    <span className="contact-direct-icon"><Phone size={18} aria-hidden="true" /></span>
                    <span className="contact-direct-row-copy"><small>Phone</small><strong>+91 7354911279</strong></span>
                  </a>
                  <a href={`tel:${brand.phoneSecondary}`} className="contact-direct-row">
                    <span className="contact-direct-icon"><Phone size={18} aria-hidden="true" /></span>
                    <span className="contact-direct-row-copy"><small>Alternate Number</small><strong>+91 8827562007</strong></span>
                  </a>
                  <a href={`mailto:${brand.email}`} className="contact-direct-row">
                    <span className="contact-direct-icon"><Mail size={18} aria-hidden="true" /></span>
                    <span className="contact-direct-row-copy"><small>Email</small><strong>enquiry@rk.engineering.com</strong></span>
                  </a>
                  <div className="contact-direct-row">
                    <span className="contact-direct-icon"><MapPin size={18} aria-hidden="true" /></span>
                    <span className="contact-direct-row-copy">
                      <small>Visit</small>
                      <strong>6, Panchal Market, Tejaji Nagar, Indore, Madhya Pradesh, India.</strong>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=6%2C+Panchal+Market%2C+Tejaji+Nagar%2C+Indore%2C+Madhya+Pradesh"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-directions-link"
                      >
                        Get Directions <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </span>
                  </div>
                  <div className="contact-direct-row">
                    <span className="contact-direct-icon"><CalendarDays size={18} aria-hidden="true" /></span>
                    <span className="contact-direct-row-copy">
                      <small>Response time</small>
                      <strong>Within 1 business day • Mon – Sat: 9:30 AM – 7:00 PM</strong>
                    </span>
                  </div>
                </div>
                <div className="contact-quick-actions">
                  <a href={`tel:${brand.phone}`} className="contact-call-button"><Phone size={16} aria-hidden="true" /> Call now</a>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="contact-whatsapp-button">
                    <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                  </a>
                </div>
              </section>
  
              <form className="quote-form" onSubmit={submitEnquiry} onChange={() => setPreparedWhatsAppUrl(null)}>
                <div className="quote-form-heading">
                  <span className="eyebrow">Quick Enquiry</span>
                  <h3>Request a Quotation</h3>
                  <p>Tell us what you need — we'll prepare a WhatsApp message with your technical specs.</p>
                </div>
                <div className="form-grid">
                  <label htmlFor="quote-name">
                    <span className="form-field-label">Full name <span className="required-mark">*</span></span>
                    <input id="quote-name" name="name" autoComplete="name" required />
                  </label>
                  <label htmlFor="quote-company">
                    <span className="form-field-label">Company</span>
                    <input id="quote-company" name="company" autoComplete="organization" />
                  </label>
                  <label htmlFor="quote-phone">
                    <span className="form-field-label">Phone <span className="required-mark">*</span></span>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      pattern={'\\+?[0-9][0-9 \\(\\)\\-]{5,15}[0-9]'}
                      required
                    />
                  </label>
                  <label htmlFor="quote-email">
                    <span className="form-field-label">Email</span>
                    <input id="quote-email" name="email" type="email" autoComplete="email" />
                  </label>
                  <label htmlFor="quote-city">
                    <span className="form-field-label">City / Site location</span>
                    <input id="quote-city" name="city" autoComplete="address-level2" />
                  </label>
                  <label htmlFor="quote-service">
                    <span className="form-field-label">Product / equipment <span className="required-mark">*</span></span>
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
                  <label htmlFor="quote-capacity">
                    <span className="form-field-label">Required capacity</span>
                    <input id="quote-capacity" name="capacity" placeholder="e.g. 10 T" />
                  </label>
                  <label htmlFor="quote-span">
                    <span className="form-field-label">Required span</span>
                    <input id="quote-span" name="span" placeholder="e.g. 22 m" />
                  </label>
                  <label className="form-full" htmlFor="quote-details">
                    <span className="form-field-label">Project details / Message <span className="required-mark">*</span></span>
                    <textarea
                      id="quote-details"
                      name="details"
                      rows={5}
                      value={projectDetails}
                      onChange={(event) => setProjectDetails(event.currentTarget.value)}
                      placeholder="Tell us about your application, site conditions, or other requirements."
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
        </div>
      </main>

      <footer className="site-footer">
        <div className="container-shell footer-grid">
          <div className="footer-about">
            <a href="#home" className="footer-brand" aria-label="R.K. Engineering Works home">
              <span className="footer-brand-logo"><img src={images.logo} alt="" /></span>
              <strong>R.K. ENGINEERING WORKS</strong>
            </a>
            <p>Manufacturing and supplying high-performance EOT cranes, crane components, industrial structures, and custom lifting solutions across India.</p>
            <div className="footer-social-icons" aria-label="Social media">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle size={17} aria-hidden="true" />
              </a>
              <a href={brand.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
            <a href={brand.instagram} target="_blank" rel="noreferrer" className="footer-social">
              Follow us on Instagram <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-link-list">
              <a href="#home">Home</a>
              <a href="#products">Products</a>
              <a href="#industries">Industries</a>
              <a href="#services">Services</a>
              <a href="#about">About Us</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-link-list footer-contact-list">
              <a href="https://www.google.com/maps/search/?api=1&query=6%2C+Panchal+Market%2C+Tejaji+Nagar%2C+Indore%2C+Madhya+Pradesh" target="_blank" rel="noreferrer" className="footer-contact-item">
                <MapPin size={15} aria-hidden="true" /><span>6, Panchal Market, Tejaji Nagar, Indore, Madhya Pradesh, India.</span>
              </a>
              <a href={`tel:${brand.phone}`} className="footer-contact-item">
                <Phone size={15} aria-hidden="true" /><span>+91 7354911279</span>
              </a>
              <a href={`tel:${brand.phoneSecondary}`} className="footer-contact-item">
                <Phone size={15} aria-hidden="true" /><span>+91 8827562007</span>
              </a>
              <a href={`mailto:${brand.email}`} className="footer-contact-item">
                <Mail size={15} aria-hidden="true" /><span>enquiry@rk.engineering.com</span>
              </a>
              <span className="footer-gstin">GSTIN: 23FWMPS4434K1Z0</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container-shell footer-bottom-inner">
            <span>© {copyrightYear} R.K. Engineering Works. All rights reserved.</span>
            <span>QUALITY ENGINEERING • STRONG RELATIONSHIPS • RELIABLE SOLUTIONS</span>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with R.K. Engineering Works on WhatsApp"
        className={`floating-whatsapp${contactIsVisible ? ' floating-whatsapp-hidden' : ''}`}
      >
        <MessageCircle size={22} aria-hidden="true" /><span>WhatsApp</span>
      </a>
    </div>
  )
}

export default App
