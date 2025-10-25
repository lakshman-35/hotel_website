import React, { useState } from 'react';
import './Community.css';

const Community = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for joining our community! We will keep you updated with exclusive offers and news.');
    setFormData({ name: '', email: '' });
  };

  return (
    <section className="community-section">
      <div className="community-container">
        <div className="community-content">
          <div className="community-text">
            <h2 className="community-title">Join Our Community</h2>
            <p className="community-subtitle">
              Be the first to know about exclusive offers, special events, and luxury experiences.
            </p>
            <div className="community-benefits">
              <div className="benefit-item">
                <i className="fas fa-gift"></i>
                <span>Exclusive Discounts</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-calendar-star"></i>
                <span>VIP Event Invitations</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-star"></i>
                <span>Early Access to Special Deals</span>
              </div>
            </div>
          </div>

          <div className="community-form-wrapper">
            <form className="community-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <i className="fas fa-user"></i>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="join-button">
                <span>Join Now</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community; 