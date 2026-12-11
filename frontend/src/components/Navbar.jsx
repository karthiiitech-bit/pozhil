import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Our Work', path: '/our-work' },
    { name: 'Projects', path: '/projects' },
    { name: 'Our Impact', path: '/impact' },
    { name: 'Stories', path: '/stories' },
    { name: 'Events', path: '/events' },
    { name: 'Get Involved', path: '/get-involved' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 border-b border-[#52b788]/20'
          : 'bg-gradient-to-b from-[#e8f5e9]/90 via-[#e8f5e9]/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with Image */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-md border border-[#52b788]/30 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center overflow-hidden">
              <img
                src="/logo.png"
                alt="POZHIL Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-[#1b4332] font-['Outfit'] group-hover:text-[#40916c] transition-colors">
                POZHIL
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#40916c] font-extrabold -mt-1">
                Tamil Nadu
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-[#1b4332] bg-[#d8f3dc] shadow-sm border border-[#52b788]/30'
                    : 'text-[#2d6a4f] hover:text-[#1b4332] hover:bg-[#e8f5e9]/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Light Green Donate Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#52b788] via-[#40916c] to-[#2d6a4f] hover:from-[#74c69d] hover:to-[#40916c] text-white text-sm font-bold shadow-lg shadow-[#52b788]/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all border border-[#74c69d]/40"
            >
              <Heart className="w-4 h-4 fill-white/30" />
              <span>Donate</span>
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/donate"
              className="px-3.5 py-1.5 rounded-full bg-[#52b788] text-white text-xs font-bold flex items-center gap-1 shadow-sm"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Donate</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#1b4332] hover:bg-[#e8f5e9] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 border-b border-[#52b788]/30 px-4 pt-4 pb-6 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                  isActive(link.path)
                    ? 'text-[#1b4332] bg-[#d8f3dc]'
                    : 'text-[#2d6a4f] hover:bg-[#e8f5e9]'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 opacity-50 text-[#40916c]" />
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
              <Link
                to="/donate"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#52b788] to-[#40916c] text-center text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4" />
                <span>Support POZHIL & Donate</span>
              </Link>
              <Link
                to="/admin/login"
                className="w-full py-2.5 rounded-xl border border-[#52b788]/40 text-center text-xs text-[#2d6a4f] font-semibold hover:bg-[#e8f5e9]"
              >
                Admin Access Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
