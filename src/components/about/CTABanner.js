import React from 'react';
import { Link } from 'react-router-dom';

const CTABanner = () => {
  return (
    <div className="cta-banner">
      <div className="cta-banner-left">
        <p className="cta-line">What are you waiting for, reach us right now.</p>
      </div>
      <div className="cta-banner-right">
        <Link to="/contact" className='btn-cta'>Contact Us</Link>
      </div>
    </div>
  );
};

export default CTABanner;

