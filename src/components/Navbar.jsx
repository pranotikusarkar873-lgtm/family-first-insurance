import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenModal, isDarkMode, onToggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Health Checkup', path: '/checkup' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled || isOpen
        ? 'glass-nav py-3 shadow-md shadow-primary/5'
        : 'glass-nav py-3 shadow-md shadow-primary/5 lg:bg-transparent lg:py-5 lg:shadow-none lg:border-b-0'
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-500 bg-primary text-white font-sans text-lg font-black shadow-[0_4px_20px_rgba(30,64,175,0.25)] group-hover:scale-105 transition-transform">
              RK
            </div>
            <div>
              <span className="block font-sans text-lg font-extrabold tracking-wider text-primary dark:text-white">
                RAHUL KULKARNI
              </span>
              <span className="block text-[11px] tracking-widest text-slate-500 dark:text-gold-500 uppercase font-bold flex items-center gap-1.5">
                <span className="live-pulse-dot"></span> 
Financial Advisor
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-7 md:flex">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-[13px] font-bold tracking-wider uppercase transition-colors hover:text-primary ${location.pathname === link.path
                    ? 'text-primary font-extrabold dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-200'
                    }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-emerald-700 dark:bg-emerald-400 rounded-full"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-emerald-700 hover:bg-slate-100/60 dark:hover:bg-slate-800 transition-all cursor-pointer shadow-xs"
              aria-label="Toggle Theme Mode"
            >
              {isDarkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-emerald-700" />}
            </button>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 10px 25px -5px rgba(4, 120, 87, 0.4)" }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenModal}
              className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-800 hover:to-emerald-700 px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-emerald-700/25 transition-all cursor-pointer border border-emerald-600/30"
            >
              <Calendar className="h-4 w-4 text-amber-400" />
              Book Consult
            </motion.button>
          </div>

          {/* Mobile hamburger and toggle */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Theme Toggle for Mobile */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-primary transition-all cursor-pointer"
              aria-label="Toggle Theme Mode Mobile"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-gold-500" /> : <Moon className="h-4.5 w-4.5 text-primary" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-600 hover:text-primary focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-slate-100 px-4 pt-2 pb-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-xs font-semibold tracking-wider uppercase py-2 transition-colors hover:text-primary ${location.pathname === link.path
                    ? 'text-primary font-bold'
                    : 'text-slate-600'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setIsOpen(false);
                  onOpenModal();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-primary/15"
              >
                <Calendar className="h-4.5 w-4.5" />
                Book Consultation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
