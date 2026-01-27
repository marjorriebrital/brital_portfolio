'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.querySelector(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Floating Data Science Icons
const DataNode = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-20`} style={{ animationDelay: delay }}>
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="4" />
    </svg>
  </div>
);

const ChartBar = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-15`} style={{ animationDelay: delay }}>
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="8" width="4" height="13" rx="1" />
      <rect x="17" y="4" width="4" height="17" rx="1" />
    </svg>
  </div>
);

const PieChart = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-spin-slow opacity-15`} style={{ animationDelay: delay }}>
    <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 1 10 10h-10V2z" fill="currentColor" opacity="0.3" />
    </svg>
  </div>
);

const BinaryCode = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-10 font-mono text-xs`} style={{ animationDelay: delay }}>
    <div>01001</div>
    <div>10110</div>
    <div>01101</div>
  </div>
);

const ScatterPlot = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-15`} style={{ animationDelay: delay }}>
    <svg className="w-14 h-14" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="4" cy="18" r="1.5" />
      <circle cx="8" cy="14" r="1.5" />
      <circle cx="10" cy="10" r="1.5" />
      <circle cx="14" cy="12" r="1.5" />
      <circle cx="16" cy="6" r="1.5" />
      <circle cx="20" cy="4" r="1.5" />
    </svg>
  </div>
);

const NetworkNode = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-pulse-slow opacity-20`} style={{ animationDelay: delay }}>
    <svg className="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <circle cx="4" cy="6" r="2" />
      <circle cx="20" cy="6" r="2" />
      <circle cx="4" cy="18" r="2" />
      <circle cx="20" cy="18" r="2" />
      <line x1="9" y1="10" x2="6" y2="7" />
      <line x1="15" y1="10" x2="18" y2="7" />
      <line x1="9" y1="14" x2="6" y2="17" />
      <line x1="15" y1="14" x2="18" y2="17" />
    </svg>
  </div>
);

const LineGraph = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-15`} style={{ animationDelay: delay }}>
    <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 20L7 14L11 16L15 10L21 4" />
      <circle cx="7" cy="14" r="1.5" fill="currentColor" />
      <circle cx="11" cy="16" r="1.5" fill="currentColor" />
      <circle cx="15" cy="10" r="1.5" fill="currentColor" />
    </svg>
  </div>
);

const BrainIcon = ({ className, delay = '0s' }: { className: string; delay?: string }) => (
  <div className={`absolute ${className} animate-float-slow opacity-10`} style={{ animationDelay: delay }}>
    <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5" />
      <path d="M12 4.5v15M8 8l4 4 4-4" />
    </svg>
  </div>
);

export default function Hero() {
  const { theme } = useTheme();
  const accentColor = theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]';

  return (
    <section id="home" className={`min-h-screen flex items-center justify-center relative overflow-hidden pt-16 ${theme === 'dark' ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Animated background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 left-10 w-72 h-72 ${theme === 'dark' ? 'bg-[#D4AF37]/10' : 'bg-[#B8860B]/10'} rounded-full blur-3xl animate-float`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 ${theme === 'dark' ? 'bg-[#D4AF37]/10' : 'bg-[#B8860B]/10'} rounded-full blur-3xl animate-float`} style={{animationDelay: '2s'}}></div>
        <div className={`absolute top-1/2 left-1/3 w-64 h-64 ${theme === 'dark' ? 'bg-[#D4AF37]/5' : 'bg-[#B8860B]/5'} rounded-full blur-3xl animate-float`} style={{animationDelay: '4s'}}></div>
      </div>

      {/* Floating Data Science Elements */}
      <div className={`absolute inset-0 overflow-hidden ${accentColor}`}>
        {/* Left side elements */}
        <ChartBar className="top-[15%] left-[5%]" delay="0s" />
        <DataNode className="top-[35%] left-[8%]" delay="1s" />
        <BinaryCode className="top-[55%] left-[3%]" delay="2s" />
        <ScatterPlot className="top-[75%] left-[10%]" delay="0.5s" />
        <NetworkNode className="top-[25%] left-[15%]" delay="3s" />
        
        {/* Right side elements */}
        <PieChart className="top-[10%] right-[8%]" delay="1.5s" />
        <LineGraph className="top-[30%] right-[5%]" delay="2.5s" />
        <DataNode className="top-[50%] right-[12%]" delay="0.8s" />
        <BrainIcon className="top-[65%] right-[6%]" delay="1.2s" />
        <ChartBar className="top-[80%] right-[10%]" delay="3.5s" />
        
        {/* Top elements */}
        <ScatterPlot className="top-[8%] left-[30%]" delay="2.2s" />
        <DataNode className="top-[5%] right-[35%]" delay="1.8s" />
        
        {/* Bottom elements */}
        <LineGraph className="bottom-[10%] left-[25%]" delay="0.3s" />
        <NetworkNode className="bottom-[15%] right-[25%]" delay="2.8s" />
        <BinaryCode className="bottom-[20%] left-[45%]" delay="1.3s" />
      </div>

      {/* Grid overlay */}
      <div className={`absolute inset-0 opacity-[0.02] ${theme === 'dark' ? 'bg-white' : 'bg-black'}`} 
           style={{ backgroundImage: 'linear-gradient(0deg, currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in-up flex flex-col items-center">
          {/* Profile Picture */}
          <div className="mb-8">
            <div className={`profile-image relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 ${theme === 'dark' ? 'border-[#D4AF37]/50' : 'border-[#B8860B]/50'} shadow-2xl glow`}>
              <Image
                src="/profile.jpg"
                alt="Marj - Data Scientist"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Text Content */}
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Hello, I&apos;m <span className="gradient-text">Marj</span>
          </h1>
          <p className={`text-xl md:text-2xl mb-8 max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            I am a Data Scientist who analyzes data to deliver meaningful insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#projects"
              onClick={(e) => scrollToSection(e, '#projects')}
              className={`px-8 py-4 glass-card font-semibold rounded-xl hover:-translate-y-1 transition-all ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className={`px-8 py-4 glass-card font-semibold rounded-xl hover:-translate-y-1 transition-all ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
