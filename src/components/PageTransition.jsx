import React, { useEffect, useState } from 'react';
import '../styles/PageTransition.css';

const PageTransition = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade in after component mounts
    setIsVisible(true);

    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`page-transition ${isVisible ? 'fade-in' : ''}`}>
      {children}
    </div>
  );
};

export default PageTransition;
