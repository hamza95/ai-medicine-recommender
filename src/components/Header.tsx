import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="app-title">Medicine Recommender</h1>
        <p className="app-subtitle">AI-powered medicine recommendations</p>
      </div>
    </header>
  );
};

export default Header;
