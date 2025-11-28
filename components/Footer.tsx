import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
              The premier marketplace for booking top-tier talent. Secure, transparent, and built for the new generation of music.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-electric transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-neon transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6">Discover</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/artists" className="hover:text-neon transition-colors">Search Artists</Link></li>
              <li><Link to="/book" className="hover:text-neon transition-colors">How to Book</Link></li>
              <li><Link to="/artists" className="hover:text-neon transition-colors">Featured Talent</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6">Community</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/artist-onboard" className="hover:text-electric transition-colors">Artist Signup</Link></li>
              <li><Link to="/admin" className="hover:text-electric transition-colors">Admin Portal</Link></li>
              <li><Link to="/terms" className="hover:text-electric transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-electric transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <div>© {new Date().getFullYear()} BookMyBeat. All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex space-x-6">
             <Link to="/terms" className="hover:text-white">Terms</Link>
             <Link to="/privacy" className="hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;