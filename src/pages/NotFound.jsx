import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container not-found-inner">
        <span className="eyebrow">Page Not Found</span>
        <h1>404</h1>
        <p>
          The page you are looking for may have moved or does not exist. Return to our home page to
          explore Blessed Fingaz LLC services and booking details.
        </p>
        <Link to="/" className="btn btn-dark">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
