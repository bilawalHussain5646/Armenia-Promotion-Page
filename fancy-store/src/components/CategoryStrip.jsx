import React, { useRef, useState, useEffect } from 'react';
import './CategoryStrip.css';
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";

export default function CategoryStrip({ activeCategory, onCategorySelect, categories = [] }) {
  const scrollRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  
  // Show categories from index 5 onwards (the "others")
  const stripItems = categories.slice(5);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener('scroll', updateArrows);
    return () => el.removeEventListener('scroll', updateArrows);
  }, [stripItems.length]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 250;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`category-strip-container ${stripItems.length <= 2 ? 'hide-nav-desktop' : ''}`}>
       <button
        className={`strip-nav-btn left ${atStart ? 'faded' : ''}`}
        onClick={() => scroll('left')}
      >
        <SlArrowLeft size={30}/>
      </button>

      <div className="category-strip" ref={scrollRef}>
        {stripItems.map(item => (
          <div 
            key={item.id} 
            className={`category-card ${activeCategory === item.id ? 'active' : ''}`}
            onClick={() => onCategorySelect(item.id)}
          >
            {item.image_desktop && (
              <picture>
                <source media="(min-width: 768px)" srcSet={item.image_desktop} />
                <source media="(max-width: 767px)" srcSet={item.image_mobile} />
                <img src={item.image_desktop} alt={item.title} className="category-bg-image" />
              </picture>
            )}
            <div className="category-overlay">
              <span>{item.title}</span>
            </div>
          </div>
        ))}
         <div style={{minWidth: '10px'}}></div>
      </div>

      <button
        className={`strip-nav-btn right ${atEnd ? 'faded' : ''}`}
        onClick={() => scroll('right')}
      >
        <SlArrowRight size={30}/>
      </button>
    </div>
  );
}
