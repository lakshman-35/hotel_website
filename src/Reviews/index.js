import React, { useRef, useState } from "react";
import "./index.css";


const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    review: "Absolutely amazing stay! The rooms were luxurious and the service was impeccable. I will definitely return!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Michael Chen",
    review: "Best hotel experience I've ever had. The staff went above and beyond to make our stay memorable.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    review: "The infinity pool and spa were incredible! Perfect for a relaxing weekend getaway.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: 4,
    name: "David Williams",
    review: "Exquisite dining and beautiful accommodations. This hotel exceeded all our expectations!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=4",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    review: "The perfect blend of luxury and comfort. Highly recommend the wellness center!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5",
  },
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      if (scrollRef.current) {
        const cardWidth = scrollRef.current.children[0]?.offsetWidth || 400;
        scrollRef.current.scrollTo({
          left: newIndex * (cardWidth + 30),
          behavior: "smooth"
        });
      }
    }
  };

  const scrollRight = () => {
    if (currentIndex < reviews.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      if (scrollRef.current) {
        const cardWidth = scrollRef.current.children[0]?.offsetWidth || 400;
        scrollRef.current.scrollTo({
          left: newIndex * (cardWidth + 30),
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <section className="reviews-section" id="reviews">
      <h2 className="reviews-title">
        <i className="fas fa-star"></i> Guest Reviews
      </h2>
      <p className="reviews-subtitle">See what our guests are saying about their stay</p>

      <div className="reviews-wrapper">
        <button 
          className="scroll-btn left" 
          onClick={scrollLeft}
          disabled={currentIndex === 0}
          style={{ opacity: currentIndex === 0 ? 0.3 : 1 }}
        >
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="reviews-container" ref={scrollRef}>
          {reviews.map((item, index) => (
            <div 
              className={`review-card ${index === currentIndex ? 'active' : ''}`} 
              key={item.id}
            >
              <img src={item.image} alt={item.name} className="review-img" />
              <h3>{item.name}</h3>
              <p className="review-text">"{item.review}"</p>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={
                      i < item.rating ? "fas fa-star" : "far fa-star"
                    }
                  ></i>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button 
          className="scroll-btn right" 
          onClick={scrollRight}
          disabled={currentIndex === reviews.length - 1}
          style={{ opacity: currentIndex === reviews.length - 1 ? 0.3 : 1 }}
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="review-dots">
        {reviews.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              setCurrentIndex(index);
              if (scrollRef.current) {
                const cardWidth = scrollRef.current.children[0]?.offsetWidth || 400;
                scrollRef.current.scrollTo({
                  left: index * (cardWidth + 30),
                  behavior: "smooth"
                });
              }
            }}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
