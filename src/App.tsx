import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import { AI, Telecom, Robotics, Company, Contact, Quantum, Security, Services, Solutions, Products } from './pages/Pages';
import RealEstate from './pages/RealEstate';
import TrainingPlatform from './pages/TrainingPlatform';
import SmoothScroll from './components/SmoothScroll';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/telecom" element={<Telecom />} />
        <Route path="/robotics" element={<Robotics />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/support" element={<Contact />} />
        <Route path="/quantum" element={<Quantum />} />
        <Route path="/security" element={<Security />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/products" element={<Products />} />
        <Route path="/real-estate" element={<RealEstate />} />
        <Route path="/training" element={<TrainingPlatform />} />
        <Route path="/trainings" element={<TrainingPlatform />} />
        <Route path="/lms" element={<TrainingPlatform />} />
        <Route path="/certification" element={<TrainingPlatform />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <SmoothScroll>
        <AnimatedRoutes />
      </SmoothScroll>
    </Router>
  );
};

export default App;
