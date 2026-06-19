import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-48 h-28 md:w-72 md:h-36 bg-white rounded-xl flex items-center justify-center overflow-hidden transform transition-transform duration-300 hover:scale-110">
                <img
                  src="/LOGO.png"
                  srcSet="/LOGO@2x.png 2x, /LOGO.png 1x"
                  sizes="(max-width: 768px) 12rem, 18rem"
                  alt="Pramith Academy logo"
                  className="h-full w-auto max-w-full object-contain"
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    if (parent) {
                      parent.innerHTML = '<span class="text-amber-400 font-bold text-2xl">PA</span>';
                    }
                  }}
                />
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Gateway for your future - Empowering careers through quality education and placement training.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Courses</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Placements</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><Phone size={16} /> +91 98402 58064</li>
              <li className="flex items-center gap-2"><Phone size={16} /> +91 94457 56337</li>
              <li className="flex items-center gap-2"><Mail size={16} /> pramithacademy@gamil.com</li>
              <li className="flex items-center gap-2"><MapPin size={16} /> Perungudi, Chennai 600096</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-3">
              {/* Using simple text links instead of icons if needed */}
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition text-sm">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition text-sm">
                t
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition text-sm">
                in
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition text-sm">
                ig
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Pramith Academy. All rights reserved. | Gateway for your future</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;