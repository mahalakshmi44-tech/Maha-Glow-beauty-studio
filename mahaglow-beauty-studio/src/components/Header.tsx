/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Calendar, Menu, X, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { IMAGES } from '../data';

interface HeaderProps {
  onBookClick: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Header({ onBookClick, activeSection, setActiveSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'stylists', label: 'Our Experts' },
    { id: 'consultation', label: 'AI Advisor' },
    { id: 'reviews', label: 'Testimonials' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-accent/20 transition-all duration-300 shadow-sm" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 group text-left cursor-pointer"
            id="header-brand"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/20 transition-transform duration-500 group-hover:rotate-12">
              <img 
                src={IMAGES.logo} 
                alt="MahaGlow Logo" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-primary block leading-none">
                MahaGlow
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-[0.2em] text-secondary">
                Beauty Studio
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-2 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-primary font-semibold' 
                    : 'text-secondary hover:text-primary'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in" />
                )}
              </button>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+15556242456" 
              className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-primary transition-colors duration-300 px-3 py-2 rounded-full border border-accent/40"
              id="call-us-link"
            >
              <PhoneCall className="w-3.5 h-3.5 text-primary" />
              <span>Call Us</span>
            </a>
            <button
              onClick={onBookClick}
              className="bg-dark hover:bg-primary text-white font-medium text-xs uppercase tracking-widest px-5 py-3 rounded-full transition-all duration-300 hover:shadow-ambient flex items-center gap-2 cursor-pointer"
              id="header-book-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onBookClick}
              className="p-2.5 rounded-full bg-accent/30 text-primary hover:bg-primary hover:text-white transition-colors duration-300"
              title="Book Appointment"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full text-secondary hover:text-primary hover:bg-accent/20 transition-all duration-300 cursor-pointer"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-lg border-b border-accent/20 transition-all duration-300 animate-slide-down" id="mobile-menu">
          <div className="px-4 pt-2 pb-6 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? 'bg-accent/30 text-primary font-semibold pl-6 border-l-4 border-primary'
                    : 'text-secondary hover:bg-accent/10 hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-accent/10 flex flex-col gap-3 px-4">
              <a 
                href="tel:+15556242456" 
                className="flex items-center justify-center gap-2 text-sm font-semibold text-secondary py-3 rounded-xl border border-accent/40"
              >
                <PhoneCall className="w-4 h-4 text-primary" />
                <span>Call +1 (555) 624-2456</span>
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onBookClick();
                }}
                className="w-full bg-dark hover:bg-primary text-white font-medium text-sm uppercase tracking-widest py-3.5 rounded-xl transition-all duration-300 flex justify-center items-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
