import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dark/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Hidden on Home Page */}
          <div className={`${isHome ? 'invisible pointer-events-none' : 'visible'}`}>
            <Link to="/" className="flex items-center">
              <Logo />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/artists" className="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-1">
              <Search className="w-4 h-4" /> Find Artists
            </Link>
            <Link to="/artist-onboard" className="text-gray-300 hover:text-electric transition-colors text-sm font-medium">
              For Artists
            </Link>
            <Link to="/admin" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Admin
            </Link>
            <Link 
              to="/signin" 
              className="px-6 py-2.5 rounded-full bg-white text-dark hover:bg-gray-200 text-sm font-bold transition-all hover:scale-105"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-dark border-b border-white/10 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/artists" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10"
            >
              Find Artists
            </Link>
            <Link 
              to="/artist-onboard" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-electric hover:bg-white/10"
            >
              Artist Onboarding
            </Link>
            <Link 
              to="/admin" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10"
            >
              Admin Dashboard
            </Link>
            <Link 
              to="/signin" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-neon hover:bg-white/10"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;