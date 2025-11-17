import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronRight } from 'react-icons/fi';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/produits', label: 'Produits' },
    { path: '/formations', label: 'Formations' },
    { path: '/a-propos', label: 'À Propos' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="text-2xl md:text-3xl font-display font-bold text-primary-700"
            >
              Ceramio
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-primary-600 ${
                    isActive ? 'text-primary-700' : 'text-secondary-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-secondary-700"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - full-screen drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] md:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.aside
                key="drawer"
                id="mobile-menu"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed top-0 left-0 bottom-0 z-[70] w-80 max-w-[85%] bg-gradient-to-b from-white to-primary-50 md:hidden shadow-2xl p-6 overflow-y-auto border-r border-gray-100"
              >
                {/* Drawer header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-600 text-white rounded-lg flex items-center justify-center font-display text-xl">C</div>
                    <div>
                      <p className="font-display font-bold text-lg text-secondary-900">Ceramio</p>
                      <p className="text-xs text-secondary-500">Catalogue</p>
                    </div>
                  </div>
                  <button aria-label="Fermer" className="p-2 text-secondary-700 hover:text-primary-700" onClick={() => setIsMobileMenuOpen(false)}>
                    <FiX size={22} />
                  </button>
                </div>

                <nav className="space-y-1 mt-2">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                          isActive ? 'bg-primary-100 text-primary-800' : 'text-secondary-800 hover:bg-white/70'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <FiChevronRight className="opacity-60 group-hover:opacity-100" />
                    </NavLink>
                  ))}
                </nav>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <a href="/contact" className="btn-primary w-full block text-center">Contactez-nous</a>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
