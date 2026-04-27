import React, { useEffect, useState } from 'react';
import './HeroBanner.css';
import { fetchBanners } from '../api';

export default function HeroBanner({ onExplore }) {
  const [banners, setBanners] = useState(null);

  useEffect(() => {
    const getBanners = async () => {
      try {
        const data = await fetchBanners();
        setBanners(data);
      } catch (error) {
        console.error("Failed to fetch banners:", error);
      }
    };
    getBanners();
  }, []);

  if (!banners) return <div className="hero-banner-placeholder"></div>;

  return (
    <div className="hero-banner">
      <picture>
        <source media="(min-width: 768px)" srcSet={banners.desktop} />
        <source media="(max-width: 767px)" srcSet={banners.mobile} />
        <img src={banners.desktop} alt="LG Electronics Banner" className="hero-banner-image" />
      </picture>
      <button className="explore-btn" onClick={onExplore}>
        Բացահայտե՛ք հիմա
      </button>
    </div>
  );
}
