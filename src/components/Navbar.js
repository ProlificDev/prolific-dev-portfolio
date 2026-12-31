import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { to: '/', label: 'HOME', type: 'route' },
    { to: '/about', label: 'ABOUT', type: 'route' },
    { to: '/projects', label: 'PROJECTS', type: 'route' },
    { to: '/blog', label: 'BLOG', type: 'route' },
    { to: '/new-year', label: 'NEW YEAR', type: 'route' },
    { to: '/referral', label: 'REFERRAL', type: 'route' },
    { to: '/contact', label: 'CONTACT', type: 'route' },
    { to: '/hire-me', label: 'HIRE ME', type: 'route', highlight: true },
  ];

  const isActive = (link) => {
    if (link.type !== 'route') return false;
    if (link.to === '/') return pathname === '/';
    return pathname.startsWith(link.to);
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-[100] px-6 lg:px-12 py-8 flex items-center justify-between pointer-events-auto bg-transparent">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 group">
        <img src="/my logo.jpg" alt="Logo" className="w-8 h-8 rounded-full object-cover grayscale contrast-125" />
        <span className="font-display text-xs tracking-widest uppercase text-[#111] mt-1 hidden sm:block">PROLIFICDEV</span>
      </Link>

      {/* Links */}
      <nav className="hidden md:flex items-center gap-7 lg:gap-9">
        {navLinks.map((link) => {
          const active = isActive(link);
          const baseClass = link.highlight
            ? 'text-[10px] font-sans font-bold tracking-[0.15em] uppercase px-3.5 py-1.5 rounded-full bg-[#111] text-white hover:opacity-80 transition-opacity'
            : `text-[10px] font-sans font-bold tracking-[0.15em] transition-colors duration-300 uppercase ${
                active ? 'text-[#111] underline underline-offset-4' : 'text-[#111] hover:text-gray-500'
              }`;

          return link.type === 'route' ? (
            <Link key={link.label} to={link.to} className={baseClass}>
              {link.label}
            </Link>
          ) : (
            <a key={link.label} href={link.to} className={baseClass}>
              {link.label}
            </a>
          );
        })}
      </nav>
      
      {/* Mobile Menu Icon */}
      <button 
        className="md:hidden flex flex-col gap-1.5 p-2 z-50 relative"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <div className={`w-6 h-0.5 bg-spaceBlack transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-spaceBlack transition-opacity ${isOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-spaceBlack transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-0 left-0 w-full bg-white shadow-xl flex flex-col items-center justify-center pt-24 pb-8 gap-6 md:hidden">
          {navLinks.map((link) => {
            const cls = link.highlight
              ? 'text-sm font-sans font-bold tracking-[0.2em] uppercase px-5 py-2 rounded-full bg-[#111] text-white'
              : 'text-sm font-sans font-bold tracking-[0.2em] text-[#111] uppercase';

            return link.type === 'route' ? (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={cls}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.to}
                onClick={() => setIsOpen(false)}
                className={cls}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Navbar;
