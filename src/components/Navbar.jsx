import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export const navItems = [
  { name: 'Home', sectionId: 'hero' },
  { name: 'About', sectionId: 'about' },
  { name: 'Skills', sectionId: 'skills' },
  { name: 'Work', sectionId: 'work' },
  { name: 'Experience', sectionId: 'experience' },
  { name: 'Contact', sectionId: 'contact' },
];

export const Navbar = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-borderLight py-4 shadow-soft'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* LOGO "MM." */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="text-2xl font-black tracking-tight text-textPrimary flex items-center group focus:outline-none"
        >
          <span>MM</span>
          <span className="w-2 h-2 rounded-full bg-accent inline-block ml-0.5 group-hover:scale-125 transition-transform" />
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                onClick={() => handleLinkClick(item.sectionId)}
                className={`relative text-sm font-semibold transition-colors duration-200 py-1 ${
                  isActive ? 'text-accent font-bold' : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-accent rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ACTION BUTTON "Let's Talk ->" */}
        <div className="hidden md:block">
          <button
            onClick={() => handleLinkClick('contact')}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-secondary text-white text-xs font-bold tracking-wide hover:bg-black hover:shadow-lg transition-all group"
          >
            <span>Let's Talk</span>
            <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </span>
          </button>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-surface border border-borderLight text-textPrimary hover:text-accent focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 bg-secondary/10 backdrop-blur-[2px] z-40"
          />
          <div className="md:hidden absolute top-full left-4 right-4 mt-3 rounded-3xl bg-surface/95 backdrop-blur-xl border border-borderLight px-4 pt-4 pb-5 shadow-2xl z-50">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  onClick={() => handleLinkClick(item.sectionId)}
                  className={`w-full text-center px-3 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-accent/10 text-accent border border-accent/20 font-bold'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surface-light'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <div className="col-span-2 pt-2 border-t border-borderLight">
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full py-3 rounded-full bg-secondary text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <span>Let's Talk</span>
                <span className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </span>
              </button>
            </div>
          </div>
          </div>
        </>
      )}
    </header>
  );
};
