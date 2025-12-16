import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <p style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '2px' }}>
          NEXT - THE NEXT GENERATION
        </p>
        <p style={{ marginTop: '1rem' }}>
          A Ministry of Community Church of Seattle
        </p>
        <p style={{ marginTop: '0.5rem' }}>
          Questions? Email us at next@church.org
        </p>
        <div className="social-links">
          <a href="https://www.instagram.com/nextccs/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.facebook.com/nextccs" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="https://www.youtube.com/@nextccs/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <i className="fab fa-youtube"></i>
          </a>
          <a href="https://linktr.ee/nextccs?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGn80MnxCJ8RaXXq6c29J9jLaOOmC3AU82zZQ6YtzxNrk15MGroV6gVDUIZalE_aem_DvhV4m8l4tRjobSgSyJjiA" target="_blank" rel="noopener noreferrer" aria-label="Linktree" className="linktree-icon">
            <img src="/linktreeicon.png" alt="Linktree" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
