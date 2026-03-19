
import React from 'react';
import { Leaf, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageRoute } from '../types';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-6 w-6 text-unani-gold" />
              <span className="font-serif text-xl font-bold text-white">BOXER SHIFA KHANA</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Karo Knockout Har Beemari Ko! Restoring balance through the wisdom of Unani medicine. Treating the root cause from head to toe.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1BXiETTT8a/" target="_blank" rel="noopener noreferrer" className="hover:text-unani-gold transition-colors" aria-label="Facebook Page"><Facebook size={20} /></a>
              <a href="#" className="hover:text-unani-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-unani-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to={PageRoute.HOME} className="hover:text-unani-gold transition-colors">Home</Link></li>
              <li><Link to={PageRoute.TREATMENTS} className="hover:text-unani-gold transition-colors">Treatments</Link></li>
              <li><Link to={PageRoute.ABOUT} className="hover:text-unani-gold transition-colors">About Hakeem</Link></li>
              <li><Link to={PageRoute.CONTACT} className="hover:text-unani-gold transition-colors">Book Consultation</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-4">Therapies</h3>
            <ul className="space-y-2">
              <li><span className="text-stone-400">Cupping (Hijama)</span></li>
              <li><span className="text-stone-400">Massage (Dalak)</span></li>
              <li><span className="text-stone-400">Dietotherapy</span></li>
              <li><span className="text-stone-400">Herbal Medicine</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-unani-gold shrink-0 mt-0.5" />
                <span>123 Herbal Lane, Wellness District, Green City</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-unani-gold shrink-0" />
                <span>+92 341 7764717</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-unani-gold shrink-0" />
                <span>yousafbuttboxer@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Boxer Shifa Khana. All rights reserved.</p>
          <Link to={PageRoute.ADMIN} className="mt-4 md:mt-0 flex items-center text-stone-700 hover:text-stone-500 transition-colors">
             <Lock className="h-3 w-3 mr-1" /> Hakeem Panel
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
