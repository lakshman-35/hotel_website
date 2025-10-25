import React, { useEffect, useRef, useState } from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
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

  const features = [
    {
      icon: 'fas fa-hotel',
      title: 'Luxurious Accommodations',
      description: 'Elegantly designed rooms with premium amenities and stunning views'
    },
    {
      icon: 'fas fa-utensils',
      title: 'Fine Dining',
      description: 'World-class restaurants serving authentic local and international cuisine'
    },
    {
      icon: 'fas fa-spa',
      title: 'Wellness Center',
      description: 'Relax and rejuvenate with our state-of-the-art spa and fitness facilities'
    },
    {
      icon: 'fas fa-wifi',
      title: 'Free High-Speed WiFi',
      description: 'Stay connected with complimentary high-speed internet throughout the hotel'
    },
    {
      icon: 'fas fa-swimming-pool',
      title: 'Infinity Pool',
      description: 'Swim in style with our stunning infinity pool overlooking the city'
    },
    {
      icon: 'fas fa-concierge-bell',
      title: '24/7 Concierge',
      description: 'Our dedicated staff is available round the clock to assist you'
    }
  ];

  return (
    <section className="why-choose-us" ref={sectionRef} id="why-choose">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-slide-down' : ''}`}>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Experience unmatched hospitality and world-class amenities</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-card ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs; 