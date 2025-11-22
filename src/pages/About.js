import React from 'react';
import Navbar from '../components/shared/Navbar';
import AboutSection from '../components/about/AboutSection';
import Counts from '../components/about/Counts';
import CTABanner from '../components/about/CTABanner';

const About = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <div className="container">
          <h2 className='lg-heading text-black about-heading'>About Us</h2>
          <p className="text-gray">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam pariatur, eum veritatis minima tempore laborum ad aspernatur quod itaque. Nostrum.</p>
          <AboutSection />
          <Counts />
          <CTABanner />
        </div>
      </section>
    </>
  );
};

export default About;

