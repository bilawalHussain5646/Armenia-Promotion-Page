import React, { useRef } from 'react';
import './MainGrid.css';
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";

export default function MainGrid({ activeCategory, onCategorySelect, categories: allCategories = [] }) {
  const scrollRef = useRef(null);
  
  // Show all categories; desktop CSS will hide extras, and mobile will show all in a grid
  const displayCategories = allCategories;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getItemClass = (id) => {
    const isActive = activeCategory === id;
    return `grid-item item-${id} ${isActive ? 'active-category-box' : 'inactive-category-box'}`;
  };

  return (
    <div className="main-grid-outer">
      <button className="grid-nav-btn left" onClick={() => scroll('left')}>
        <SlArrowLeft size={24}/>
      </button>

      <div 
        className={`main-grid`}
        ref={scrollRef}
      >
        {displayCategories.map((cat, index) => (
          <div 
            key={cat.id}
            className={`${getItemClass(cat.id)} grid-area-${index + 1}`}
            onClick={() => onCategorySelect(cat.id)}
          >
            <picture>
              <source media="(min-width: 768px)" srcSet={cat.image_desktop} />
              <source media="(max-width: 767px)" srcSet={cat.image_mobile} />
              <img src={cat.image_desktop} alt={cat.title} className="category-bg-image" />
            </picture>
            <div className="category-overlay">
              <h2>{cat.title}</h2>
            </div>
          </div>
        ))}
      </div>

      <button className="grid-nav-btn right" onClick={() => scroll('right')}>
        <SlArrowRight size={24}/>
      </button>
    </div>
  );
}
