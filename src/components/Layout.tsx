import React from 'react';
import Navbar from './Navbar';
import TechNav from './TechNav';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <TechNav />
      <motion.main 
        style={{ minHeight: '100vh' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
};

export default Layout;
