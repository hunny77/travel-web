import React from 'react';

const Header = () => {
  const headerStyle = {
    background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${process.env.PUBLIC_URL}/img/header-image.jpg)`,
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat'
  };

  return (
    <header className='header' style={headerStyle}>
      <div className="header-content">
        <h1 className='lg-heading text-light main-heading'>travel the world</h1>
        <p className='text-light'>travel the world, experience the greateness, it's the best gift given by nature</p>
        <a href="#showcase" className='btn btn-primary text-red md-heading'>Explore Places</a>
      </div>
    </header>
  );
};

export default Header;

