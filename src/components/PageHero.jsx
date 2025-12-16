import React from 'react';
import '../styles/PageHero.css';

const PageHero = ({ title, subtitle }) => {
  return (
    <section className="page-hero">
      <div className="page-hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
};

export default PageHero;
