import React, { useState } from "react";
import "./index.css";
import logo from "../assets/logo.jpeg"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        
        <div className="logo-container">
          <img src={logo} alt="logo" className="logo-img" />
          <h1 className="logo-text">Luxury Hotel</h1>
        </div>

       
        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </div>

        
        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#why-choose" onClick={() => setIsOpen(false)}>Why Choose</a></li>
          <li><a href="#reviews" onClick={() => setIsOpen(false)}>Reviews</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#contact" className="btn" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
