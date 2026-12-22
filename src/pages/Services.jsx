import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Phone, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import { BUSINESS, SERVICES, SERVICE_CATEGORIES } from '../data/salonData';

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(
    SERVICE_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && SERVICE_CATEGORIES.includes(param)) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="page-services">
      <PageHero
        eyebrow="Service Menu"
        title="Tailored Hair Artistry & Scalp Care"
        subtitle="Explore our protective styles, loc maintenance, silk presses, and restorative treatments. Every appointment includes personalized consultation and clear prep guidance."
        currentLabel="Services"
      />

      <section className="section">
        <div className="container">
          {/* Category Filter Bar */}
          <div className="filter-bar" role="tablist" aria-label="Filter services by category">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => handleSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Transparent Pricing Notice */}
          <div className="pricing-note-banner">
            <p>
              <strong>Custom Quotes:</strong> Final pricing and timing depend on hair length,
              density, braid size, and design complexity. Call{' '}
              <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> or submit an inquiry for an
              exact estimate.
            </p>
          </div>

          {/* Equal-Height Service Cards Grid */}
          <div className="grid-2 services-catalog-grid">
            {filteredServices.map((service) => (
              <article key={service.id} className="catalog-card">
                <div className="catalog-card-media">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                  <span className="service-card-badge">{service.category}</span>
                </div>
                <div className="catalog-card-body">
                  <div className="catalog-card-head">
                    <h3>{service.title}</h3>
                    <span className="catalog-price">{service.priceNote}</span>
                  </div>
                  <div className="catalog-duration">
                    <Clock size={14} />
                    <span>{service.duration}</span>
                  </div>
                  <p>{service.description}</p>
                  <ul className="catalog-highlights">
                    {service.highlights.map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="catalog-card-foot">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn btn-dark btn-sm"
                    >
                      Request Booking
                      <ArrowRight size={14} />
                    </Link>
                    <a href={BUSINESS.phoneHref} className="btn-link">
                      <Phone size={14} />
                      Call for Quote
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Prep & Booking Band */}
      <section className="section section-cream">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow">Not Sure Where to Start?</span>
              <h2>Schedule a Brief Hair Consultation</h2>
              <p>
                Tell us your desired style, hair history, and upcoming event date — we will guide
                you on the best protective or natural option for your crown.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact?service=One-on-One+Hair+Consultation" className="btn btn-dark">
                Book Consultation
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
