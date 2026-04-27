import React from 'react';
import './Loader.css';

const Loader = ({ fullPage = false }) => {
  return (
    <div className={`lg-loader-wrapper ${fullPage ? 'full-page' : ''}`}>
      <div className="lg-spinner"></div>
      <div className="lg-loader-text">Life's Good</div>
    </div>
  );
};

export default Loader;
