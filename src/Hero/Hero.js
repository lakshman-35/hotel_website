import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80',
      title: 'Luxury Redefined',
      subtitle: 'Experience Elegance & Comfort'
    },
    {
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=80',
      title: 'World-Class Hospitality',
      subtitle: 'Your Perfect Stay Awaits'
    },
    {
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80',
      title: 'Unforgettable Memories',
      subtitle: 'Where Dreams Come True'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-carousel">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <h1 className="hero-title animate-fade-in">{slide.title}</h1>
              <p className="hero-subtitle animate-fade-in-delay">{slide.subtitle}</p>
              <button className="hero-cta animate-fade-in-delay-2">Book Now</button>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-btn prev" onClick={goToPrev}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="carousel-btn next" onClick={goToNext}>
        <i className="fas fa-chevron-right"></i>
      </button>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero; 