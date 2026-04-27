import React, { useEffect, useState, useRef } from 'react';
import HeroBanner from './components/HeroBanner';
import MainGrid from './components/MainGrid';
import CategoryStrip from './components/CategoryStrip';
import ProductGrid from './components/ProductGrid';
import StickyNav from './components/StickyNav';
import { fetchCategories } from './api';
import Loader from './components/Loader';

function App() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const productSectionRef = useRef(null);
  const categoriesSectionRef = useRef(null);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const data = await fetchCategories();
        
        // Move refrigerator to be first category
        const refIndex = data.findIndex(c => c.id === 'ref');
        if (refIndex > -1) {
          const [refCategory] = data.splice(refIndex, 1);
          data.unshift(refCategory);
        }

        setCategories(data);
        
        // Set washing machine as default active category
        const wmCategoryItem = data.find(c => c.id === 'wm');
        if (wmCategoryItem && !wmCategoryItem.url) {
          setActiveCategory('wm');
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };
    getCategories();
  }, []);

  // Show sticky nav only after crossing categories and reaching products
  useEffect(() => {
    const handleScroll = () => {
      if (!productSectionRef.current) {
        setShowStickyNav(false);
        return;
      }
      
      const rect = productSectionRef.current.getBoundingClientRect();
      // Show if the products section has reached within 100px of the top
      setShowStickyNav(rect.top <= 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory]);

  const handleCategorySelect = (categoryId) => {
    if (categoryId === null) {
      setActiveCategory(null);
      setTimeout(() => {
        if (categoriesSectionRef.current) {
          categoriesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      return;
    }

    const categoryInfo = categories.find(c => c.id === categoryId);
    
    if (categoryInfo && categoryInfo.url) {
      window.open(categoryInfo.url, '_blank');
      return; 
    }

    setActiveCategory(categoryId);
    
    setTimeout(() => {
        if (productSectionRef.current) {
            productSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
  };

  const scrollToProducts = () => {
    const target = productSectionRef.current || document.querySelector('.top-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loading) return <Loader fullPage={true} />;

  return (
    <div className="app-container">
      <StickyNav
        visible={showStickyNav}
        categories={categories}
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
      />
      <main className="main-content">
        <HeroBanner onExplore={scrollToProducts} />
        
        <div className="contentBoxContainer">
          <section className="top-section">
             <MainGrid activeCategory={activeCategory} onCategorySelect={handleCategorySelect} categories={categories} />
          </section>

          {categories.length > 5 && (
            <section className="strip-section">
              <CategoryStrip categories={categories} activeCategory={activeCategory} onCategorySelect={handleCategorySelect} />
            </section>
          )}

          {activeCategory && (
              <section className="products-section" ref={productSectionRef}>
                <ProductGrid activeCategory={activeCategory} />
              </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

