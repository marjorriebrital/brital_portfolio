'use client';

import Link from 'next/link';

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.querySelector(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hello, I&apos;m <span className="gradient-text">Marj</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            I am a Data Scientist who analyzes data to deliver meaningful insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#projects"
              onClick={(e) => scrollToSection(e, '#projects')}
              className="px-8 py-4 glass-card text-white font-semibold rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:glow hover:-translate-y-1 transition-all"
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="px-8 py-4 glass-card text-white font-semibold rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:glow hover:-translate-y-1 transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
