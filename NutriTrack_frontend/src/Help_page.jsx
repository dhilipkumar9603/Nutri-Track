import React from 'react';
import './Help_page.css';

const Help = () => {
  return (
    <div className="help-container">

      <h1>Help & Support</h1>

      {/* Section 1 */}
      <div className="section">
        <h2>📱 Getting Started</h2>
        <p>To use <span className="highlight">NutriTrack</span>, you need to create an account. 
        Once registered, you can log in and start tracking your food consumption and health index.</p>
      </div>

      {/* Section 2 */}
      <div className="section">
        <h2>🔍 How to Select Food Items?</h2>
        <ul>
          <li><strong>Step 1:</strong> Select the <span className="highlight">food type</span> from the dropdown list.</li>
          <li><strong>Step 2:</strong> Search for the specific food item in the search box.</li>
          <li><strong>Step 3:</strong> Click <span className="highlight">Submit</span> to record the food item.</li>
        </ul>
      </div>

      {/* Section 3 */}
      <div className="section">
        <h2>📊 Understanding Health Index</h2>
        <p>Your health index starts at <span className="highlight">100%</span>. 
        Each food item affects your health positively or negatively based on its nutritional value.
        Management will be notified if your index drops below the threshold.</p>
      </div>

      
      {/* Contact Section */}
      <div className="contact">
        <h2>📧 Need Help?</h2>
        <p>Contact our support team at <a href="dhilipkumarkolasanakota@gmail.com">support@nutritrack.com</a></p>
      </div>

    </div>
  );
};

export default Help;
