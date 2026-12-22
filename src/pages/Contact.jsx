import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Navigation, Clock, CheckCircle2, ArrowUpRight, Send } from 'lucide-react';
import PageHero from '../components/PageHero';
import { BUSINESS, SERVICES } from '../data/salonData';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || SERVICES[0].title,
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-contact">
      <PageHero
        eyebrow="Book & Contact"
        title="Schedule Your Appointment"
        subtitle="Call directly for the fastest scheduling or send an appointment request below. We confirm availability, custom pricing, and prep guidance personally."
        currentLabel="Contact"
      />

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Left Info Column */}
            <aside className="contact-info-panel">
              <span className="eyebrow">Studio Details</span>
              <h2>Visit Blessed Fingaz LLC</h2>
              <p className="contact-lead">
                Conveniently located along NC-55 in Cary, serving guests from Cary, Morrisville,
                and surrounding Wake County communities.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Phone size={19} />
                  </div>
                  <div>
                    <span className="detail-label">Call or Text</span>
                    <a href={BUSINESS.phoneHref} className="detail-value detail-link">
                      {BUSINESS.phoneDisplay}
                    </a>
                    <span className="detail-hint">Fastest way to confirm quotes & openings</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <span className="detail-label">Studio Address</span>
                    <span className="detail-value">{BUSINESS.street}</span>
                    <span className="detail-hint">
                      {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}, {BUSINESS.country}
                    </span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Clock size={19} />
                  </div>
                  <div>
                    <span className="detail-label">Hours & Scheduling</span>
                    <span className="detail-value">By Appointment</span>
                    <span className="detail-hint">Please call ahead to confirm studio hours</span>
                  </div>
                </div>
              </div>

              <div className="contact-quick-actions">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark btn-sm"
                >
                  <Navigation size={15} />
                  Get Directions
                </a>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Google Maps
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </aside>

            {/* Right Appointment Request Form */}
            <div className="contact-form-card">
              {submitted ? (
                <div className="form-success-state" role="status">
                  <CheckCircle2 size={44} className="success-icon" />
                  <h3>Request Received</h3>
                  <p>
                    Thank you, <strong>{form.name}</strong>. Your inquiry for{' '}
                    <strong>{form.service}</strong> has been prepared.
                  </p>
                  <p className="success-note">
                    Note: This online form confirms your request details locally — to finalize your
                    appointment slot immediately, please call{' '}
                    <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> and mention{' '}
                    <strong>{form.service}</strong>
                    {form.preferredDate ? ` for ${form.preferredDate}` : ''}.
                  </p>
                  <div className="actions-row" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
                    <a href={BUSINESS.phoneHref} className="btn btn-primary">
                      <Phone size={15} />
                      Call Now to Confirm
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          email: '',
                          service: SERVICES[0].title,
                          preferredDate: '',
                          notes: '',
                        });
                      }}
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="form-card-head">
                    <h3>Request an Appointment</h3>
                    <p>Share your preferred service and timing below.</p>
                  </div>

                  <form className="booking-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-field">
                        <label htmlFor="name">Full Name *</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="(919) 555-0199"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="preferredDate">Preferred Date</label>
                        <input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          value={form.preferredDate}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="service">Desired Service *</label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title} ({svc.category})
                          </option>
                        ))}
                        <option value="Custom Style Inquiry">Custom Style / Other</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="notes">Style Details & Hair Notes</label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        placeholder="Share preferred length, braid size, parting notes, or questions..."
                        value={form.notes}
                        onChange={handleChange}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-submit">
                      <Send size={15} />
                      Prepare Appointment Request
                    </button>

                    <p className="form-disclaimer">
                      Appointments are finalized directly by phone at {BUSINESS.phoneDisplay}.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="section section-cream map-section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Find Us</span>
            <h2>2739 NC-55 Ste 208, Cary, NC</h2>
            <p>
              Located right along NC-55 for easy access from both Cary and Morrisville.
            </p>
          </div>

          <div className="map-embed-wrap">
            <iframe
              title="Blessed Fingaz LLC location on Google Maps"
              src={BUSINESS.embedMapUrl}
              width="100%"
              height="440"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
