import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Departments } from './pages/Departments';
import { Leadership } from './pages/Leadership';
import { DigitalLibrary } from './pages/DigitalLibrary';
import { Governance } from './pages/Governance';

function AnimatedRoutes() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        className="flex-grow page-transition"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/manifesto" element={<Leadership />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/library" element={<DigitalLibrary />} />
          <Route path="/board-of-advisors" element={<Governance type="advisors" />} />
          <Route path="/board-of-directors" element={<Governance type="directors" />} />
          <Route path="/expert-forum" element={<Governance type="expert" />} />
          <Route path="/alumni-forum" element={<Governance type="alumni" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
