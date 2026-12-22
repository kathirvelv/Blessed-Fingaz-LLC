import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Lightbox from '../components/Lightbox';
import { GALLERY_ITEMS } from '../data/salonData';

const GALLERY_FILTERS = ['All', 'Braids', 'Locs', 'Silk Press', 'Natural', 'Studio'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="page-gallery">
      <PageHero
        eyebrow="Lookbook Gallery"
        title="Craftsmanship in Every Detail"
        subtitle="Browse curated style inspiration and glimpses inside our quiet Suite 208 sanctuary in Cary, NC. Select any frame to inspect closely."
        currentLabel="Gallery"
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter gallery by style">
            {GALLERY_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title}`}
              >
                <div className="gallery-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="gallery-card-hover">
                    <span className="gallery-zoom-icon">
                      <Maximize2 size={18} />
                    </span>
                  </div>
                </div>
                <div className="gallery-card-meta">
                  <span className="gallery-card-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-copy">
              <span className="eyebrow">Inspired by a Look?</span>
              <h2>Bring Your Vision to Suite 208</h2>
              <p>
                Share your favorite inspiration style when booking so we can prepare your exact
                parting plan, prep tips, and custom timing.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-dark">
                Book This Style
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
