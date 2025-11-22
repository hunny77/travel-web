import React from 'react';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import Header from '../components/home/Header';
import Showcase from '../components/home/Showcase';
import Features from '../components/home/Features';

const Home = () => {
  return (
    <>
      <Navbar withBackground={true} />
      <Header />
      <Showcase />
      <Features />
      <Footer />
    </>
  );
};

export default Home;

