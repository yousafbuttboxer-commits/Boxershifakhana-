import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, LogOut, User as UserIcon } from 'lucide-react';
import { PageRoute } from '../types';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Home', path: PageRoute.HOME },
    { name: 'Treatments', path: PageRoute.TREATMENTS },
    { name: 'About Us', path: PageRoute.ABOUT },
    { name: 'Consultation', path: PageRoute.CONTACT },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-unani-dark text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={PageRoute.HOME} className="flex items-center space-x-2 group">
            <div className="bg-white p-2 rounded-full group-hover:rotate-12 transition-transform duration-300">
              <Leaf className="h-6 w-6 text-unani-dark" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-wider">BOXER</span>
              <span className="text-xs text-emerald-200 uppercase tracking-widest">SHIFA KHANA</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-unani-gold bg-emerald-950'
                      : 'text-emerald-100 hover:text-white hover:bg-emerald-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* User Profile Section */}
              <div className="pl-4 border-l border-emerald-800 flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-700 flex items-center justify-center overflow-hidden border border-emerald-500">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                    ) : (
                      <UserIcon className="h-5 w-5 text-emerald-200" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-emerald-100 hidden lg:block">{user?.name}</span>
                </div>
                
                <button 
                  onClick={logout}
                  className="text-emerald-300 hover:text-red-400 transition-colors p-2 rounded-full hover:bg-emerald-900"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-emerald-200 hover:text-white hover:bg-emerald-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* User Info Mobile */}
            <div className="flex items-center space-x-3 px-3 py-4 border-b border-emerald-800 mb-2">
               <div className="h-10 w-10 rounded-full bg-emerald-700 flex items-center justify-center overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  ) : (
                    <UserIcon className="h-6 w-6 text-emerald-200" />
                  )}
               </div>
               <div>
                 <p className="text-white font-bold">{user?.name}</p>
                 <p className="text-xs text-emerald-300">{user?.email}</p>
               </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-white bg-emerald-950'
                    : 'text-emerald-200 hover:text-white hover:bg-emerald-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
             
             <button
               onClick={() => {
                 logout();
                 setIsOpen(false);
               }}
               className="w-full text-left flex items-center px-3 py-3 rounded-md text-red-300 hover:bg-red-900/30 hover:text-red-200 mt-2"
             >
               <LogOut className="h-5 w-5 mr-3" />
               Logout
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
