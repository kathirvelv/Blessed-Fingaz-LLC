import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close gallery preview"
        onClick={onClose}
      >
        <X size={26} />
      </button>

      <button
        type="button"
        className="lightbox-nav lightbox-prev"
        aria-label="Previous look"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex - 1 + items.length) % items.length);
        }}
      >
        <ChevronLeft size={28} />
      </button>

      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-image-wrap">
          <img src={item.image} alt={item.title} />
        </div>
        <figcaption className="lightbox-caption">
          <span className="lightbox-tag">{item.category}</span>
          <h3>{item.title}</h3>
          <p>{item.caption}</p>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox-nav lightbox-next"
        aria-label="Next look"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((activeIndex + 1) % items.length);
        }}
      >
        <ChevronRight size={28} />
      </button>
    </div>
  );
}
