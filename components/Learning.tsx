'use client';

import { useTheme } from './ThemeProvider';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';

const learningItems = [
  {
    title: 'Advanced SQL',
    description: 'Complex joins, window functions, and query optimization',
  },
  {
    title: 'Machine Learning',
    description: 'Deep learning, neural networks, and ensemble methods',
  },
  {
    title: 'Power BI / Tableau',
    description: 'Interactive dashboards and business intelligence tools',
  },
  {
    title: 'Data Storytelling',
    description: 'Communicating insights effectively to stakeholders',
  },
];

// SVG Icons for each learning item
const SqlIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7" />
    <path d="M20 7c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    <ellipse cx="12" cy="7" rx="8" ry="4" />
    <path d="M4 12c0 2.21 3.582 4 8 4s8-1.79 8-4" />
  </svg>
);

const MlIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="5" r="2" />
    <circle cx="19" cy="12" r="2" />
    <circle cx="12" cy="19" r="2" />
    <circle cx="5" cy="12" r="2" />
    <path d="M12 8v1M12 15v1M15 12h-1M9 12H8" />
    <path d="M16.24 7.76l-.7.7M8.46 15.54l-.7.7M16.24 16.24l-.7-.7M8.46 8.46l-.7-.7" />
  </svg>
);

const DashboardIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);

const StorytellingIcon = () => (
  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 3v18h18" />
    <path d="M7 16l4-6 4 4 5-8" />
    <circle cx="20" cy="6" r="2" />
  </svg>
);

const icons = [SqlIcon, MlIcon, DashboardIcon, StorytellingIcon];

export default function Learning() {
  const { theme } = useTheme();
  
  return (
    <section id="learning" className={`py-32 relative ${theme === 'dark' ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Section divider */}
      <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent ${theme === 'dark' ? 'via-[#D4AF37]/30' : 'via-[#B8860B]/30'} to-transparent`}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className={`uppercase tracking-[0.3em] text-sm mb-4 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>Growth</p>
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              LEARNING
            </h2>
            <div className={`w-20 h-0.5 mx-auto mb-6 ${theme === 'dark' ? 'bg-[#D4AF37]' : 'bg-[#B8860B]'}`}></div>
            <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
              Continuously developing expertise in advanced data science methodologies
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {learningItems.map((item, index) => {
            const IconComponent = icons[index];
            return (
              <StaggerItem key={index}>
                <div
                  className={`group p-8 text-center h-full transition-all duration-300 hover:-translate-y-2 ${
                    theme === 'dark' 
                      ? 'bg-white/5 border border-white/10 hover:border-[#D4AF37]/50' 
                      : 'bg-white border border-gray-200 hover:border-[#B8860B]/50 shadow-sm hover:shadow-lg'
                  }`}
                >
                  <div className={`flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${
                    theme === 'dark' 
                      ? 'text-[#D4AF37]' 
                      : 'text-[#B8860B]'
                  }`}>
                    <IconComponent />
                  </div>
                  <h3 className={`text-xl font-semibold mb-3 uppercase tracking-wider transition-colors ${
                    theme === 'dark' 
                      ? 'text-white group-hover:text-[#D4AF37]' 
                      : 'text-gray-900 group-hover:text-[#B8860B]'
                  }`}>{item.title}</h3>
                  <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-white/50' : 'text-gray-600'}`}>{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
