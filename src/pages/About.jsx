import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, HeartHandshake, Sparkles, Award } from 'lucide-react';
import PageHero from '../components/PageHero';
import { BUSINESS, PILLARS, FAQS } from '../data/salonData';

export default function About() {
  return (
    <div className="page-about">
      <PageHero
        eyebrow="About Blessed Fingaz LLC"
        title="Independent Artistry Rooted in Care"
        subtitle="Serving Cary and Morrisville from our private studio suite on NC-55 with unhurried appointments, clean technique, and genuine hospitality."
        currentLabel="About"
      />

      {/* Story Split */}
      <section className="section">
        <div className="container">
          <div className="split-editorial split-editorial--light">
            <div className="about-photo-frame">
              <img
                src="/images/studio-suite.jpg"
                alt="Warm minimalist interior of Blessed Fingaz LLC styling suite"
                loading="lazy"
              />
            </div>

            <div className="split-content">
              <span className="eyebrow">Our Story</span>
              <h2>Dedicated Hands, Thoughtful Pace</h2>
              <p>
                Blessed Fingaz LLC was founded as an independent hair studio built around a simple
                belief: great hair looks effortless when the scalp beneath it is respected and
                nurtured.
              </p>
              <p>
                Rather than rushing clients through a noisy chair lineup, our private studio at{' '}
                <strong>{BUSINESS.street}, Cary, NC 27519</strong> keeps every appointment calm,
                focused, and customized. Whether you visit us for feather-light knotless braids,
                sharp stitch cornrows, loc maintenance, or a silky blowout, you leave feeling
                polished, confident, and genuinely cared for.
              </p>

              <div className="about-facts-row">
                <div className="about-fact">
                  <span className="fact-label">Studio Type</span>
                  <span className="fact-value">Independent Salon</span>
                </div>
                <div className="about-fact">
                  <span className="fact-label">Service Area</span>
                  <span className="fact-value">Cary & Morrisville</span>
                </div>
                <div className="about-fact">
                  <span className="fact-label">Suite Location</span>
                  <span className="fact-value">2739 NC-55, Ste 208</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">What Defines Us</span>
            <h2>Three Standards Behind Every Style</h2>
          </div>

          <div className="grid-3">
            <article className="value-card">
              <div className="value-icon">
                <Sparkles size={22} />
              </div>
              <h3>{PILLARS[1].title}</h3>
              <p>{PILLARS[1].description}</p>
            </article>
            <article className="value-card">
              <div className="value-icon">
                <Award size={22} />
              </div>
              <h3>{PILLARS[0].title}</h3>
              <p>{PILLARS[0].description}</p>
            </article>
            <article className="value-card">
              <div className="value-icon">
                <HeartHandshake size={22} />
              </div>
              <h3>{PILLARS[2].title}</h3>
              <p>{PILLARS[2].description}</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Visit Details</span>
            <h2>Frequently Asked Questions</h2>
            <p>Everything to know before visiting Suite 208 on NC-55 in Cary.</p>
          </div>

          <div className="faq-grid">
            {FAQS.map((faq) => (
              <article key={faq.question} className="faq-card">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Location CTA */}
      <section className="section section-dark">
        <div className="container">
          <div className="cta-band cta-band--dark">
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">Come Visit Us</span>
              <h2>Located Minutes from Morrisville & West Cary</h2>
              <p>
                <MapPin size={16} className="inline-icon" /> {BUSINESS.fullAddress}
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-primary">
                Book Your Visit
                <ArrowRight size={16} />
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-outline-light">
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
