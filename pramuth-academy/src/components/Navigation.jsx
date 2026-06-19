import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Image, Info, Mail, Menu, X } from 'lucide-react';

// If logo is in public folder:
// const logoSrc = "/logo.png";

// If logo is in assets folder (uncomment this and comment above):
// import logoSrc from '../assets/logo.png';

const Navigation = ({ activePage, setActivePage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'gallery', label: 'Gallery', icon: Image },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo Area */}
            <div 
              onClick={() => setActivePage('home')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              {/* Logo Image */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative w-28 h-14 md:w-36 md:h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-110">
                  {/* Replace with your actual logo image */}
                  <img
                    src="/LOGO.png"
                    srcSet="/LOGO@2x.png 2x, /LOGO.png 1x"
                    sizes="(max-width: 768px) 7rem, 9rem"
                    alt="Pramith Academy Logo"
                    className="h-full w-auto max-w-full object-contain p-2"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<span class="text-amber-500 font-bold text-xl">PA</span>';
                    }}
                  />
                </div>
              </div>
              
              {/* Text logo removed per request */}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 font-medium ${
                    activePage === item.id
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md transform scale-105'
                      : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button className="px-5 py-2 bg-white text-amber-600 rounded-full text-sm font-semibold border border-amber-500 hover:bg-amber-50 transition-all duration-300">
                Enroll Now
              </button>
              <a
                href="https://demo.learnspire.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                LearnSpire.ai Login
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20 px-4 animate-fade-in">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  activePage === item.id
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
            <div className="mt-4 flex gap-3">
              <button className="px-6 py-3 bg-white text-amber-600 rounded-full font-semibold">Enroll Now</button>
              <a href="https://demo.learnspire.ai" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold">LearnSpire.ai Login</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
