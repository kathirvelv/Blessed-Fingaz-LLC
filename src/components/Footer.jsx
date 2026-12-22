import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS } from '../data/salonData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Blessed Fingaz LLC Home">
              <Logo tone="light" />
            </Link>
            <p className="footer-tagline">
              An independent boutique hair salon in Cary, NC dedicated to crisp parting,
              protective styling, healthy scalp rituals, and unhurried one-on-one care.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services & Menu</Link></li>
              <li><Link to="/gallery">Lookbook Gallery</Link></li>
              <li><Link to="/about">About the Studio</Link></li>
              <li><Link to="/contact">Book & Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Specialties</h3>
            <ul className="footer-links">
              <li><Link to="/services?category=Braids+%26+Protective">Knotless Box Braids</Link></li>
              <li><Link to="/services?category=Braids+%26+Protective">Stitch & Feed-In Braids</Link></li>
              <li><Link to="/services?category=Locs+%26+Natural">Loc Retwist & Styling</Link></li>
              <li><Link to="/services?category=Styling+%26+Silk+Press">Signature Silk Press</Link></li>
              <li><Link to="/services?category=Care+%26+Treatments">Scalp Care Rituals</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Visit & Call</h3>
            <ul className="footer-contact">
              <li>
                <MapPin size={17} className="footer-icon" />
                <span>
                  {BUSINESS.street}
                  <br />
                  {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                </span>
              </li>
              <li>
                <Phone size={17} className="footer-icon" />
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </li>
            </ul>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-link"
            >
              Open in Google Maps
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <p className="footer-service-area">Proudly serving {BUSINESS.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
