import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to a server
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      username: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <form action="" className="form" onSubmit={handleSubmit}>
      <h1 className="lg-heading text-black">Contact Us</h1>
      <p className="text-gray">Let us know your questions, suggestions and concerns by filling out the contact form below.</p>
      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input 
          type="text" 
          name="username" 
          id="username" 
          value={formData.username}
          onChange={handleChange}
          required 
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input 
          type="email" 
          name="email" 
          id="email" 
          value={formData.email}
          onChange={handleChange}
          required 
        />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input 
          type="text" 
          name="phone" 
          id="phone" 
          value={formData.phone}
          onChange={handleChange}
          required 
        />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea 
          name="message" 
          id="message"
          value={formData.message}
          onChange={handleChange}
        ></textarea>
      </div>
      <button type="submit" className='form-btn'>Submit</button>
    </form>
  );
};

export default ContactForm;

