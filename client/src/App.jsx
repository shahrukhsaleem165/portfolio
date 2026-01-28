import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features/Features';
import Projects from './components/Projects/Projects';
import ExperienceLevel from './components/ExperienceLevel/ExperienceLevel';
import Footer from './components/Footer/Footer';
import FooterBottom from './components/Footer/FooterBottom';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';

function Portfolio() {
  return (
    <div className="w-full h-auto bg-body text-textLight px-4">
      <div className="max-w-screen-xl mx-auto">
        <Navbar />
        <div className="px-4">
          <Hero />
          <Features />
          <Projects />
          <ExperienceLevel />
          <Footer />
          <FooterBottom />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
