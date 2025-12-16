import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <nav>
        <Link to="/" className="logo-container">
          <img src="/NEXT-LOGO.jpg" alt="NEXT Logo" className="logo-image" />
          <div className="logo">NEXT</div>
        </Link>
        <ul className="nav-links">
          <li><Link to="/about">About</Link></li>
          <li><Link to="/events">Events</Link></li>
          <li><Link to="/connect">Connect</Link></li>
          <li><Link to="/service">Service</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
