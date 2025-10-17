import React from 'react';
import './home_page.css';
import Cards from './Cards.jsx';

const HomePage = () => {
  return (
    <div className="homepage">
      
      <div className="cards-container">
        <Cards />
      </div>
    </div>
  );
};

export default HomePage;
