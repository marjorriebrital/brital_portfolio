'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 glass-card backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-full mx-auto px-2 sm:px-3 lg:px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold gradient-text">
            Marj | Data Scientist
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="#home" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">
              Home
            </Link>
            <Link href="#projects" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">
              Projects
            </Link>
            <Link href="#learning" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">
              Learning
            </Link>
            <Link href="#contact" className="text-gray-300 hover:text-blue-400 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-gray-300 transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-gray-300 transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-gray-300 transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#home" onClick={() => setIsOpen(false)} className="block py-2 text-gray-300 hover:text-blue-400 font-medium">
              Home
            </Link>
            <Link href="#projects" onClick={() => setIsOpen(false)} className="block py-2 text-gray-300 hover:text-blue-400 font-medium">
              Projects
            </Link>
            <Link href="#learning" onClick={() => setIsOpen(false)} className="block py-2 text-gray-300 hover:text-blue-400 font-medium">
              Learning
            </Link>
            <Link href="#contact" onClick={() => setIsOpen(false)} className="block py-2 text-gray-300 hover:text-blue-400 font-medium">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
