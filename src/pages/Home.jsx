import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { BUSINESS, SERVICES, GALLERY_ITEMS, PILLARS } from '../data/salonData';

export default function Home() {
  const featuredServices = SERVICES.filter((s) => s.featured);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="page-home">
      {/* Full-Bleed Editorial Hero */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            src="/images/hero-salon.jpg"
            alt="Blessed Fingaz LLC boutique hair salon interior in Cary, NC"
            className="hero-img"
          />
          <div className="hero-overlay" />
        </div>

        <div className="container hero-content">
          <div className="hero-copy fade-up">
            <span className="eyebrow eyebrow-light">Cary & Morrisville, North Carolina</span>
            <h1 className="hero-title">
              Where Precision Styling Meets <em>Healthy Hair</em> Care
            </h1>
            <p className="hero-subtitle">
              Welcome to Blessed Fingaz LLC — an independent boutique hair studio inside Suite 208
              on NC-55, crafting sleek knotless braids, stitch designs, sculpted locs, and luminous
              silk presses with calm, one-on-one attention.
            </p>
            <div className="actions-row hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Book an Appointment
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline-light">
                Explore Services
              </Link>
            </div>
          </div>

          <div className="hero-meta-bar fade-up">
            <div className="hero-meta-item">
              <MapPin size={18} className="meta-icon" />
              <div>
                <span className="meta-label">Studio Suite</span>
                <span className="meta-value">{BUSINESS.street}, Cary, NC 27519</span>
              </div>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <Phone size={18} className="meta-icon" />
              <div>
                <span className="meta-label">Direct Line</span>
                <a href={BUSINESS.phoneHref} className="meta-value meta-link">
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <Clock size={18} className="meta-icon" />
              <div>
                <span className="meta-label">Appointments</span>
                <span className="meta-value">By Appointment · Call to Confirm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Highlights Strip */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-3 pillars-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.number} className="pillar-card">
                <span className="pillar-number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Services Preview */}
      <section className="section">
        <div className="container">
          <div className="section-top-row">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Signature Menu</span>
              <h2>Crafted for Longevity, Shine & Comfort</h2>
              <p>
                Every appointment is tailored to your natural texture, parting preference, and
                protective styling goals.
              </p>
            </div>
            <Link to="/services" className="btn btn-outline">
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4 services-preview-grid">
            {featuredServices.map((service) => (
              <article key={service.id} className="service-card">
                <div className="service-card-media">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                  <span className="service-card-badge">{service.category}</span>
                </div>
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-card-foot">
                    <span className="service-price-note">{service.priceNote}</span>
                    <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-link">
                      Inquire
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Story Split */}
      <section className="section section-dark">
        <div className="container">
          <div className="split-editorial">
            <div className="split-media-wrap">
              <div className="split-media-main">
                <img
                  src="/images/studio-suite.jpg"
                  alt="Private styling chair inside Blessed Fingaz LLC Suite 208"
                  loading="lazy"
                />
              </div>
              <div className="split-media-accent">
                <img
                  src="/images/ritual-care.jpg"
                  alt="Botanical scalp oil and wooden wide-tooth comb ritual"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="split-content">
              <span className="eyebrow eyebrow-light">The Studio Philosophy</span>
              <h2>An Intimate Chair Built Around You</h2>
              <p>
                Blessed Fingaz LLC is more than a quick appointment stop. Tucked inside 2739 NC-55
                Ste 208 in Cary, our independent studio is designed for clients who value calm
                atmosphere, meticulous hygiene, and styling hands that respect the integrity of
                every strand.
              </p>
              <ul className="feature-checklist">
                <li>
                  <Sparkles size={18} />
                  <span>Tension-balanced braiding & crisp symmetrical parting</span>
                </li>
                <li>
                  <ShieldCheck size={18} />
                  <span>Hydration-first prep for silk presses, locs & protective styles</span>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>Convenient to Cary, Morrisville & greater Wake County</span>
                </li>
              </ul>
              <div className="actions-row" style={{ marginTop: '2rem' }}>
                <Link to="/about" className="btn btn-primary">
                  Our Story
                  <ArrowRight size={16} />
                </Link>
                <a href={BUSINESS.phoneHref} className="btn btn-outline-light">
                  <Phone size={15} />
                  Call the Studio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Lookbook</span>
            <h2>Signatures From the Chair</h2>
            <p>
              Explore our curated aesthetic spanning feather-light knotless braids, geometric
              stitch work, crown loc updos, and mirror-gloss silk presses.
            </p>
          </div>

          <div className="grid-4 lookbook-preview-grid">
            {previewGallery.map((item) => (
              <Link to="/gallery" key={item.id} className="lookbook-tile">
                <div className="lookbook-tile-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="lookbook-tile-overlay">
                    <span className="lookbook-cat">{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="centered-action">
            <Link to="/gallery" className="btn btn-dark">
              View Full Lookbook
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Location & Direct Booking Band */}
      <section className="section section-cream">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow">Reserve Your Seat</span>
              <h2>Ready for Your Next Signature Look?</h2>
              <p>
                Call directly for custom quotes, prep guidance, and upcoming openings at{' '}
                <strong>{BUSINESS.street}, Cary, NC 27519</strong>.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-dark">
                Request Appointment
                <ArrowRight size={16} />
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-outline">
                <Phone size={15} />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
