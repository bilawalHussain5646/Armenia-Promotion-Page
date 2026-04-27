import React, { useRef } from 'react';
import './StickyNav.css';
import { SlArrowRight } from 'react-icons/sl';

export default function StickyNav({ visible, categories, activeCategory, onCategorySelect }) {
  const scrollRef = useRef(null);

  const scroll = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  if (!visible) return null;

  return (
    <div className="sticky-nav">
      <div className="sticky-nav-inner">
        <div className="sticky-nav-scroll" ref={scrollRef}>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`sticky-nav-item ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => onCategorySelect(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>
        <button className="sticky-nav-arrow" onClick={scroll} aria-label="Scroll nav">
          <SlArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
