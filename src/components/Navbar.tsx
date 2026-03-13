import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, Sun, Moon } from 'lucide-react';
import { navLinks } from '../data/collegeData';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';
  const useSolidHeader = isScrolled || !isHome;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-1.5 bg-amber-300 rounded group-hover:scale-110 transition-transform">
              <GraduationCap className="h-6 w-6 text-slate-950" />
            </div>
            <span className={`text-xl font-black tracking-tighter ${
              useSolidHeader
                ? 'text-slate-900 dark:text-white' 
                : 'text-white'
            }`}>
              EXCELIA<span className="text-amber-300">UNI</span>
            </span>
          </Link>

          {/* Centered Desktop Links */}
          <div className="hidden lg:flex items-center space-x-6 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold transition-all hover:text-amber-400 ${
                  useSolidHeader
                    ? 'text-slate-700 dark:text-slate-300' 
                    : 'text-white/90'
                } ${location.pathname === link.path ? 'text-amber-500 underline underline-offset-4' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center space-x-4 ml-auto">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded transition-colors ${
                useSolidHeader
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            <Link
              to="/admissions"
              className="bg-amber-300 text-slate-950 px-6 py-2.5 rounded text-sm font-black hover:bg-amber-200 transition-all shadow-lg shadow-amber-300/30 hover:-translate-y-0.5"
            >
              APPLY NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded ${
                useSolidHeader ? 'text-slate-700 dark:text-slate-300' : 'text-white'
              }`}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className={`${useSolidHeader ? 'text-slate-700 dark:text-slate-300' : 'text-white'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-4 py-3 text-base font-bold text-slate-700 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admissions"
                className="block px-4 py-4 text-base font-black bg-amber-300 text-slate-950 rounded text-center shadow-lg shadow-amber-300/20"
              >
                APPLY NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
