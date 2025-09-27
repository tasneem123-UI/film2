import React, { useState } from 'react';
import { Link } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-900 border-gray-200 sticky top-0 z-50">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            className="h-8 md:h-10" 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IMDB_Logo_2016.svg/2560px-IMDB_Logo_2016.svg.png" 
            alt="IMDB Logo" 
          />
        </Link>

        {/* Mobile Menu Button */}
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button 
            onClick={toggleMenu}
            type="button" 
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600" 
            aria-controls="navbar-cta" 
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div 
          className={`${isMenuOpen ? 'block' : 'hidden'} w-full md:flex md:w-auto md:order-1`} 
          id="navbar-cta"
        >
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 md:mt-0">
            <li>
              <Link 
                to="/popular" 
                className="block py-2 px-3 md:p-0 text-white hover:text-yellow-400 text-xl md:text-2xl font-bold transition-colors" 
                aria-current="page"
              >
                Popular
              </Link>
            </li>
            <li>
              <Link 
                to="/top-rated" 
                className="block py-2 px-3 md:p-0 text-white hover:text-yellow-400 text-xl md:text-2xl font-bold transition-colors"
              >
                Top Rated
              </Link>
            </li>
            <li>
              <Link 
                to="/upcoming" 
                className="block py-2 px-3 md:p-0 text-white hover:text-yellow-400 text-xl md:text-2xl font-bold transition-colors" 
              >
                Upcoming
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}