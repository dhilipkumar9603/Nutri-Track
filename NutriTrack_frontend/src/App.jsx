import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Layout from "./Layout.jsx";
import HomePage from "./HomePage";
import Login from "./Login_page";
import Management from "./Management.jsx";
import Security from './Security.jsx'
import Canteen from './Canteen.jsx'
import About from './About.jsx'
import Help from './Help_page.jsx'
import './Layout.css';

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/management" element={<Management />} />
          <Route path="/security" element={<Security />} />
          <Route path="/canteen" element={<Canteen />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
