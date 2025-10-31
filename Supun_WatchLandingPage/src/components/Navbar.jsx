import React, { useState } from 'react';
import { Menu as MenuIcon, X as XIcon } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['Home', 'Brand Experience', 'Learn Manual', 'Guarantee', 'Contact Us'];
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <span className="text-xl font-bold">Storm Watch</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-gray-300 hover:text-white transition-colors text-sm">
                {link}
              </a>)}
            <button className="bg-lime-400 text-black px-6 py-2 rounded font-semibold hover:bg-lime-500 transition-colors">
              Pre-order - $1900
            </button>
          </div>
          
          <button
            className="md:hidden text-white p-2 rounded hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {isMenuOpen && <>
          <div className="fixed inset-0 bg-black/60" onClick={() => setIsMenuOpen(false)}></div>
          <div className="md:hidden fixed left-0 right-0 top-16 bg-black/95 border-b border-gray-800 py-4 space-y-4 shadow-xl">
            {navLinks.map(link => <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="block text-gray-300 hover:text-white transition-colors" onClick={() => setIsMenuOpen(false)}>
                {link}
              </a>)}
            <button className="w-full bg-lime-400 text-black px-6 py-3 rounded font-semibold hover:bg-lime-500 transition-colors">
              Pre-order - $1900
            </button>
          </div>
        </>}
      </div>
    </nav>;
};

export default Navbar;