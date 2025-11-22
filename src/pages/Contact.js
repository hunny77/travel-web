import React from 'react';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import ContactForm from '../components/contact/ContactForm';
import CompanyAddress from '../components/contact/CompanyAddress';

const Contact = () => {
  return (
    <>
      <Navbar />
      <section className="contact-form">
        <div className="container">
          <div className="form-wrapper">
            <CompanyAddress />
            <ContactForm />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;

