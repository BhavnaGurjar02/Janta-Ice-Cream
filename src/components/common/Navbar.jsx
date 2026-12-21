import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MapPin, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/siteData';
import { useScrolled } from '../../hooks/useScrolled';
import { BrandLogo } from './BrandLogo';
import { Button } from '../ui/Button';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrolled(20);
  const location = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-vanilla-cream/92 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(91,53,40,0.22)] border-b border-chocolate-brown/8 py-3'
          : 'bg-vanilla-cream/75 backdrop-blur-sm py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-chocolate-brown/40 rounded-xl"
          aria-label="Janta Ice Cream Home"
          
        >
          <BrandLogo variant="dark" />
          
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-pure-white/80 px-2 py-1.5 border border-chocolate-brown/8 shadow-[0_6px_20px_-14px_rgba(91,53,40,0.2)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);

            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'text-chocolate-brown'
                    : 'text-chocolate-brown/70 hover:text-chocolate-brown'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ice-cream-peach/80 shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Button to="/contact" size="sm" variant="primary">
            <MapPin className="h-4 w-4" />
            Visit Parlour
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-full p-2.5 bg-pure-white border border-chocolate-brown/10 text-chocolate-brown shadow-xs hover:bg-ice-cream-peach/50 transition-colors cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden border-b border-chocolate-brown/10 bg-vanilla-cream/98 backdrop-blur-md"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-ice-cream-peach/80 text-chocolate-brown'
                        : 'text-chocolate-brown/75 hover:bg-pure-white/80 hover:text-chocolate-brown'
                    }`}
                  >
                    {link.label}
                  </NavLink>
                );
              })}
              <div className="pt-2">
                <Button
                  to="/contact"
                  variant="primary"
                  className="w-full justify-center"
                  onClick={closeMenu}
                >
                  <MapPin className="h-4 w-4" />
                  Visit Parlour
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
