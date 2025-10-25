import React, { useEffect, useRef, useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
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

  const menuItems = [
    {
      id: 1,
      category: 'breakfast',
      name: 'Continental Breakfast',
      price: '$25',
      description: 'Fresh pastries, eggs, bacon, and seasonal fruits',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80'
    },
    {
      id: 2,
      category: 'lunch',
      name: 'Grilled Salmon',
      price: '$35',
      description: 'Atlantic salmon with roasted vegetables and herb butter',
      image: 'https://images.unsplash.com/photo-1546833369-22c3a143241c?w=800&q=80'
    },
    {
      id: 3,
      category: 'dinner',
      name: 'Prime Steak',
      price: '$45',
      description: 'Tender beef with truffle mashed potatoes and red wine jus',
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800&q=80'
    },
    {
      id: 4,
      category: 'breakfast',
      name: 'Pancake Stack',
      price: '$18',
      description: 'Fluffy pancakes with maple syrup and fresh berries',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80'
    },
    {
      id: 5,
      category: 'lunch',
      name: 'Caesar Salad',
      price: '$20',
      description: 'Crisp romaine lettuce with parmesan and homemade croutons',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80'
    },
    {
      id: 6,
      category: 'dinner',
      name: 'Lobster Thermidor',
      price: '$55',
      description: 'Premium lobster with creamy sauce and gruyere cheese',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80'
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section className="menu-section" ref={sectionRef} id="menu">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-slide-down' : ''}`}>
          <h2 className="section-title">Our Menu</h2>
          <p className="section-subtitle">Savor exquisite flavors crafted with passion</p>
        </div>

        <div className={`menu-tabs ${isVisible ? 'animate-fade-in' : ''}`}>
          {['all', 'breakfast', 'lunch', 'dinner'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`menu-card ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="menu-image">
                <img src={item.image} alt={item.name} />
                <div className="menu-price">{item.price}</div>
              </div>
              <div className="menu-content">
                <h3 className="menu-name">{item.name}</h3>
                <p className="menu-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu; 