import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" ref={sectionRef} id="about">
      <div className="about-container">
        <div className={`section-header ${isVisible ? 'animate-fade-in' : ''}`}>
          <h2 className="section-title">About Luxury Hotel</h2>
          <p className="section-subtitle">Where elegance meets excellence</p>
        </div>

        <div className="about-content">
          <div className={`about-image ${isVisible ? 'animate-slide-left' : ''}`}>
            <img 
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80" 
              alt="Luxury Hotel" 
            />
          </div>

          <div className={`about-text ${isVisible ? 'animate-slide-right' : ''}`}>
            <h3>Welcome to Excellence</h3>
            <p>
              Nestled in the heart of the city, Luxury Hotel stands as a beacon of sophistication 
              and unparalleled service. For over two decades, we have been committed to providing 
              our guests with an extraordinary experience that combines timeless elegance with modern 
              amenities.
            </p>
            <p>
              Our beautifully designed rooms and suites offer breathtaking views, plush furnishings, 
              and state-of-the-art facilities. From our world-class restaurants to our rejuvenating 
              spa, every detail has been carefully crafted to ensure your complete comfort and satisfaction.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <i className="fas fa-crown"></i>
                <div>
                  <h4>Premium Services</h4>
                  <p>Unmatched luxury and attention to detail</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-shield-alt"></i>
                <div>
                  <h4>Safe & Secure</h4>
                  <p>Your safety is our top priority</p>
                </div>
              </div>
              <div className="feature-item">
                <i className="fas fa-heart"></i>
                <div>
                  <h4>Excellence</h4>
                  <p>Dedicated to exceeding expectations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`about-stats ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Guests</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Rooms & Suites</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 