import React from 'react';
import './About.css';  // Import CSS for styling

const About = () => {
  return (
    <div className="about-container">
      <h1>About <span className="highlight">NutriTrack</span></h1>

      <section className="section">
        <h2>Our Mission</h2>
        <p>
          At <span className="highlight">NutriTrack</span>, we aim to revolutionize how students monitor and manage their food consumption. 
          Our goal is to promote **healthier eating habits** by tracking food choices and providing insightful health metrics.
        </p>
      </section>

      <section className="section">
        <h2>How It Works</h2>
        <ul>
          <li>📊 <strong>Health Index Tracking:</strong> Your health starts at 100% and adjusts based on your food choices.</li>
          <li>🥗 <strong>Healthy Choices:</strong> Increase your index with nutritious food selections.</li>
          <li>🍕 <strong>Unhealthy Choices:</strong> Decrease your index with frequent junk food consumption.</li>
          <li>📢 <strong>Management Notifications:</strong> If your index drops below the healthy threshold, the management is notified with your food history.</li>
        </ul>
      </section>

      <section className="section">
        <h2>Why Choose NutriTrack?</h2>
        <p>
          <span className="highlight">NutriTrack</span> is designed to create a healthier environment by providing real-time insights into 
          students' dietary habits. With a user-friendly interface and smart analytics, you can make better food choices and 
          stay on top of your health goals.
        </p>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <p>📧 <strong>Email:</strong> dhilipkumarkolasanakota@gmail.com</p>
        <p>📞 <strong>Phone:</strong> +91-6300094389</p>
      </section>
    </div>
  );
};

export default About;
