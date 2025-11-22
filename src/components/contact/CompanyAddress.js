import React from 'react';

const CompanyAddress = () => {
  return (
    <div className="company-address">
      <div className="address-group">
        <i className="fas fa-map-marker-alt fa-3x text-red"></i>
        <h2 className="text-gray md-heading">Location</h2>
        <p>#2661 Janakpuri Colony, city name, town name</p>
      </div>
      <div className="address-group">
        <i className="far fa-envelope fa-3x text-red"></i>
        <h2 className="text-gray md-heading">Email</h2>
        <p>harshitvashisth@mycompany.com</p>
      </div>
      <div className="address-group">
        <i className="fas fa-phone-square-alt fa-3x text-red"></i>
        <h2 className="text-gray md-heading">Call</h2>
        <p>+910101010101</p>
      </div>
      <img src="/img/company-img.jpg" alt="Company office location" />
    </div>
  );
};

export default CompanyAddress;

