import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ContactPopup from './components/ContactPopup/ContactPopup';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';

// Pages
import Home from './pages/Home/Home';
import Services from './pages/Services/Services';
import Portfolio from './pages/Portfolio/Portfolio';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';

// Styles
import './App.scss';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const openContactPopup = () => {
    setShowContactPopup(true);
  };

  const closeContactPopup = () => {
    setShowContactPopup(false);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className={`app ${theme}`}>
      <AnimatePresence>
        {showContactPopup && (
          <ContactPopup onClose={closeContactPopup} />
        )}
      </AnimatePresence>

      <Header 
        theme={theme} 
        toggleTheme={toggleTheme}
        openContactPopup={openContactPopup}
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home openContactPopup={openContactPopup} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App; 