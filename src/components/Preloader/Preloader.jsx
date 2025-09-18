import React, { useState, useEffect } from 'react';
import '../css/Preloader.css';

const Preloader = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return children;

  return (
    <div className="preloader-wrapper">
      <div className="loader">
        <div /><div /><div /><div />
      </div>
    </div>
  );
};

export default Preloader;
