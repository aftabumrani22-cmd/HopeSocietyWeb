import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: 'About Us', path: '/manifesto' },
    { name: 'Programs', path: '/#events' },
    { name: 'Join Us', path: '/#join-us' },
    { name: 'Digital Library', path: '/library' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-3 focus-ring rounded-md p-1">
          <img
            src="/hope-society-logo.jpeg"
            alt="Hope Society Pakistan logo"
            className="h-[4.5rem] w-[4.5rem] rounded-xl bg-white object-contain object-center md:h-20 md:w-20"
          />
          <span className="hidden text-lg font-extrabold tracking-tight text-blue-800 sm:block md:text-2xl">
            Hope Society Pakistan
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-4 lg:gap-7 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm lg:text-base text-zinc-600 hover:text-emerald-600 font-medium transition-colors focus-ring rounded-sm px-1 py-1"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg focus-ring text-zinc-900"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
          className="md:hidden border-t border-zinc-200 bg-white p-4 absolute w-full left-0 top-20 shadow-xl"
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium p-2 hover:bg-zinc-100 rounded-lg focus-ring text-zinc-800"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
};
