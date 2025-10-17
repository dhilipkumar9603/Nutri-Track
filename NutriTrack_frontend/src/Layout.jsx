import React from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <div className="content-container">
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
