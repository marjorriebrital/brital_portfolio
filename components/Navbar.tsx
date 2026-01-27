'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? (theme === 'dark' ? 'bg-black/90 backdrop-blur-md' : 'bg-white/90 backdrop-blur-md') : 'bg-transparent'}`}>
      <div className="w-full">
        <div className="flex justify-between items-center h-20 px-4 sm:px-6 lg:px-8">
          {/* Left side - Logo and Profile */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#D4AF37]">
              <Image
                src="/profile.jpg"
                alt="Marj"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-lg font-semibold tracking-wide">
              <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Marj</span>
              <span className={theme === 'dark' ? 'text-white/50' : 'text-gray-400'}> | </span>
              <span className={theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}>Data Scientist</span>
            </div>
          </div>

          {/* Right side - Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#home" className={`font-medium uppercase tracking-widest text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Home
            </Link>
            <Link href="#projects" className={`font-medium uppercase tracking-widest text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Projects
            </Link>
            <Link href="#learning" className={`font-medium uppercase tracking-widest text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Learning
            </Link>
            <Link href="#contact" className={`font-medium uppercase tracking-widest text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Contact
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'dark' ? 'text-[#D4AF37] hover:bg-white/10' : 'text-[#B8860B] hover:bg-gray-100'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              <div className="space-y-2">
                <span className={`block w-7 h-0.5 transition-all duration-300 ${theme === 'dark' ? 'bg-[#D4AF37]' : 'bg-[#B8860B]'} ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
                <span className={`block w-7 h-0.5 transition-all duration-300 ${theme === 'dark' ? 'bg-[#D4AF37]' : 'bg-[#B8860B]'} ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-7 h-0.5 transition-all duration-300 ${theme === 'dark' ? 'bg-[#D4AF37]' : 'bg-[#B8860B]'} ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-64 pb-6' : 'max-h-0'}`}>
          <div className={`space-y-4 pt-4 mx-4 border-t ${theme === 'dark' ? 'border-white/10' : 'border-gray-200'}`}>
            <Link href="#home" onClick={() => setIsOpen(false)} className={`block py-2 font-medium uppercase tracking-widest text-sm ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Home
            </Link>
            <Link href="#projects" onClick={() => setIsOpen(false)} className={`block py-2 font-medium uppercase tracking-widest text-sm ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Projects
            </Link>
            <Link href="#learning" onClick={() => setIsOpen(false)} className={`block py-2 font-medium uppercase tracking-widest text-sm ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Learning
            </Link>
            <Link href="#contact" onClick={() => setIsOpen(false)} className={`block py-2 font-medium uppercase tracking-widest text-sm ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
