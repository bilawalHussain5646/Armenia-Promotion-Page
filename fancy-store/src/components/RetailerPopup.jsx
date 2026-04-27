import React, { useRef } from 'react';
import './RetailerPopup.css';
import { SlArrowLeft, SlArrowRight } from 'react-icons/sl';

const RetailerPopup = ({ product, onClose }) => {
  const scrollRef = useRef(null);

  if (!product) return null;

  const originalRetailers = product.retailers || [];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      // On mobile (clientWidth < 500ish), scroll by full width. 
      // On desktop, scroll by one card width (roughly 290px including gap).
      const scrollAmount = clientWidth < 500 ? clientWidth : 290;
      
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const hasMultiple = originalRetailers.length > 1;

  return (
    <div className="retailer-modal-overlay" onClick={onClose}>
      <div className="retailer-modal-content" onClick={e => e.stopPropagation()}>
        <button className="retailer-close-btn" onClick={onClose}>×</button>
        <h2 className="retailer-modal-title">Find Online</h2>
        
        <div className="retailer-slider-container">
          {hasMultiple && (
            <button className="retailer-nav-btn left" onClick={() => scroll('left')}>
              <SlArrowLeft />
            </button>
          )}

          <div 
            className={`retailers-grid ${originalRetailers.length === 1 ? 'single-retailer' : ''}`}
            ref={scrollRef}
          >
            {originalRetailers.length > 0 ? (
              originalRetailers.map((retailer, index) => (
                <div key={index} className="retailer-card">
                  <div className="retailer-logo-container">
                    <img src={retailer.image} alt={retailer.name} />
                  </div>
                  <p className="retailer-name">{retailer.name}</p>
                  <button 
                    className="retailer-buy-now-btn"
                    onClick={() => window.open(retailer.url, '_blank')}
                  >
                    BUY NOW
                  </button>
                </div>
              ))
             ) : (
                <p className="no-retailers">No retailers available for this product.</p>
              )}
          </div>

          {hasMultiple && (
            <button className="retailer-nav-btn right" onClick={() => scroll('right')}>
              <SlArrowRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RetailerPopup;
