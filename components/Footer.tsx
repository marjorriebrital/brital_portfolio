'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from './ThemeProvider';

export default function Footer() {
  const { theme } = useTheme();

  const currentYear = new Date().getFullYear();

  return (
    <footer className={`w-full border-t ${theme === 'dark' ? 'bg-black/50 text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'}`}>
      {/* Main Footer Content */}
      <div className="w-full px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">

          {/* Brand Section - Takes more space */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37]/50">
                <Image
                  src="/profile.jpg"
                  alt="Marj"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div>
                <h3 className={`text-xl font-bold tracking-wide ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Marjorrie Brital
                </h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>
                  Data Scientist
                </p>
              </div>
            </div>
            <p className={`text-sm leading-relaxed mb-6 ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
              Passionate about transforming complex data into clear, actionable insights that drive informed business decisions.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="https://github.com/marjorriebrital"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-lg border flex items-center justify-center group transition-all duration-300 ${
                  theme === 'dark'
                    ? 'border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10'
                    : 'border-gray-300 hover:border-[#B8860B] hover:bg-[#B8860B]/10'
                }`}
                aria-label="GitHub Profile"
              >
                <svg className={`w-5 h-5 transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-white/60 group-hover:text-[#D4AF37]'
                    : 'text-gray-600 group-hover:text-[#B8860B]'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a
                href="mailto:marjorriebrital0@gmail.com"
                className={`w-10 h-10 rounded-lg border flex items-center justify-center group transition-all duration-300 ${
                  theme === 'dark'
                    ? 'border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10'
                    : 'border-gray-300 hover:border-[#B8860B] hover:bg-[#B8860B]/10'
                }`}
                aria-label="Email Contact"
              >
                <svg className={`w-5 h-5 transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-white/60 group-hover:text-[#D4AF37]'
                    : 'text-gray-600 group-hover:text-[#B8860B]'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-lg border flex items-center justify-center group transition-all duration-300 ${
                  theme === 'dark'
                    ? 'border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10'
                    : 'border-gray-300 hover:border-[#B8860B] hover:bg-[#B8860B]/10'
                }`}
                aria-label="LinkedIn Profile"
              >
                <svg className={`w-5 h-5 transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'text-white/60 group-hover:text-[#D4AF37]'
                    : 'text-gray-600 group-hover:text-[#B8860B]'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 lg:col-span-4">
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>
              Navigation
            </h4>
            <nav className="grid grid-cols-2 gap-x-8 gap-y-3">
              <Link
                href="#home"
                className={`text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/60 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}
              >
                Home
              </Link>
              <Link
                href="#projects"
                className={`text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/60 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}
              >
                Projects
              </Link>
              <Link
                href="#learning"
                className={`text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/60 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}
              >
                Learning
              </Link>
              <Link
                href="#contact"
                className={`text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/60 hover:text-[#D4AF37]' : 'text-gray-600 hover:text-[#B8860B]'}`}
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 lg:col-span-4">
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>
              Get In Touch
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className={`text-xs uppercase tracking-wider mb-1 ${theme === 'dark' ? 'text-white/40' : 'text-gray-500'}`}>Email</p>
                  <a
                    href="mailto:marjorriebrital0@gmail.com"
                    className={`text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-white/70 hover:text-[#D4AF37]' : 'text-gray-700 hover:text-[#B8860B]'}`}
                  >
                    marjorriebrital0@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className={`text-xs uppercase tracking-wider mb-1 ${theme === 'dark' ? 'text-white/40' : 'text-gray-500'}`}>Location</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-white/70' : 'text-gray-700'}`}>
                    Philippines
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Centered */}
      <div className={`border-t ${theme === 'dark' ? 'border-white/10 bg-black/30' : 'border-gray-200 bg-gray-100/50'}`}>
        <div className="w-full px-6 sm:px-10 lg:px-16 py-6">
          <div className="flex flex-col items-center justify-center text-center gap-2">
            <p className={`text-xs tracking-wider ${theme === 'dark' ? 'text-white/40' : 'text-gray-500'}`}>
               {currentYear} Marjorrie Brital. All rights reserved.
            </p>
            <p className={`text-xs tracking-wider ${theme === 'dark' ? 'text-white/30' : 'text-gray-400'}`}>
              Built with Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
