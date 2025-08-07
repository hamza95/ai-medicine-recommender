import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          ⚠️ Disclaimer: This application provides general recommendations only. 
          Always consult with a healthcare professional before taking any medication.
        </p>
        <p className="footer-copyright">
          © 2024 Medicine Recommender. Built with React & TypeScript.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
