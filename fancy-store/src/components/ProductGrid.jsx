import React, { useState, useEffect } from 'react';
import './ProductGrid.css';
import { SlArrowLeft, SlArrowRight } from 'react-icons/sl';
import { fetchProducts, fetchCategories } from '../api';
import RetailerPopup from './RetailerPopup';

export default function ProductGrid({ activeCategory }) {
  const scrollRef = React.useRef(null);
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('PRODUCTS');
  
  const [currentIndex, setCurrentIndex] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  useEffect(() => {
    if (!activeCategory) return;

    const getData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(activeCategory),
          fetchCategories()
        ]);
        
        setProducts(productsData);
        const cat = categoriesData.find(c => c.id === activeCategory);
        if (cat) setCategoryName(cat.title);
      } catch (error) {
        console.error("Failed to fetch product data:", error);
      }
    };
    getData();
  }, [activeCategory]);

  useEffect(() => {
    const ref = scrollRef.current;
    if (!ref || products.length === 0) return;

    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = ref;
      
      const width = window.innerWidth;
      let itemsPerView = 1;
      if (width > 1024) itemsPerView = 4;
      else if (width > 600) itemsPerView = 2;
      
      const newTotalPages = Math.ceil(products.length / itemsPerView);
      setTotalPages(newTotalPages);

      // Calculate current page based on scroll position
      const pageIndex = Math.round(scrollLeft / clientWidth) + 1;
      setCurrentIndex(Math.min(pageIndex, newTotalPages));
      
      setIsAtStart(scrollLeft <= 10);
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 10);
    };

    ref.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    // Slight delay to allow DOM render calculation
    setTimeout(handleScroll, 50);

    return () => {
      ref.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [products]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth + 20; // clientWidth + gap

      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!activeCategory) return null;

  return (
    <div className="product-section">
      <div className="section-header">
        <h3 className="section-title">{categoryName}</h3>
        <div className="pagination-controls">
          <span className="page-indicator">
            <span className="current-page">{currentIndex}</span> / {totalPages}
          </span>
          <button 
            className={`nav-btn ${isAtStart ? 'disabled' : ''}`} 
            aria-disabled={isAtStart} 
            onClick={() => { if(!isAtStart) scroll('left'); }}
          >
            <SlArrowLeft />
          </button>
          <button 
            className={`nav-btn ${isAtEnd ? 'disabled' : ''}`} 
            aria-disabled={isAtEnd} 
            onClick={() => { if(!isAtEnd) scroll('right'); }}
          >
            <SlArrowRight />
          </button>
        </div>
      </div>
      
      <div className="product-scroller" ref={scrollRef}>
        {products.length > 0 ? products.map((product) => (
          <div key={product.id} className="product-card">
            {product.isOffer && (
              <div className="offer-tag">Հատուկ առաջարկ</div>
            )}
            <div className="product-code">
              {product.code} 
              <span 
                className={`copy-icon ${copiedId === product.id ? 'copied' : ''}`}
                onClick={() => handleCopy(product.code, product.id)}
                title="Copy code"
              >
                {copiedId === product.id ? '✓' : '❐'}
              </span>
            </div>
            <div className="product-name">{product.name}</div>
            <div className="product-image-container">
              <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <div className="product-pricing">
              <div className="price-row">
                <span className="price-original">
                  {product.originalPrice ? `ԵՂԵԼ Է ${product.originalPrice.replace(/^WAS\s*/i, '')}` : ''}
                </span>
                <span className="price-main">{product.price} <span className="member-only">Միայն անդամների համար<br/>{product.price}</span></span>
              </div>
              <div className="price-note">Գնե՛ք հիմա, վճարե՛ք հետո: Մինչև 12 ամիս ապառիկ Tamara-ով: Կիրառվում են Պայմաններ և Դրույթներ:</div>
            </div>
            
            {(product.retailers || []).length > 0 && (
              <div className="card-retailers">
                {(product.retailers || []).map((retailer, i) => (
                  <img key={i} src={retailer.image} alt={retailer.name} className="mini-retailer-logo" title={retailer.name} />
                ))}
              </div>
            )}

            <div className="product-actions">
              <button 
                className="btn-learn-more"
                onClick={() => {
                  if (product.learnMoreUrl) window.open(product.learnMoreUrl, '_blank');
                }}
              >
                Իմացեք ԱՎԵԼԻՆ
              </button>
              <button 
                className="btn-where-to-buy" 
                onClick={() => {
                  if (product.retailers && product.retailers.length > 0) {
                    setSelectedProduct(product);
                  } else if (product.url) {
                    window.open(product.url, '_blank');
                  }
                }}
              >
                ՈՐՏԵՂ ԳՆԵԼ
              </button>
            </div>
          </div>
        )) : (
          <p className="no-products">No products found in this category.</p>
        )}
      </div>

      {selectedProduct && (
        <RetailerPopup 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}
