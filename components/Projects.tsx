'use client';

import { useTheme } from './ThemeProvider';
import ScrollReveal, { StaggerContainer, StaggerItem } from './ScrollReveal';

const projects = [
  {
    badge: 'What I Know',
    title: 'Sales Performance Dashboard',
    description: 'Analyzed sales data using Python and SQL to identify trends, top-performing products, and monthly revenue patterns. Created visualizations to support business decision-making.',
    skills: ['Data Cleaning', 'Python (Pandas, Matplotlib)', 'SQL', 'Data Visualization'],
    link: '#',
  },
  {
    badge: 'What I Learned',
    title: 'Customer Churn Prediction',
    description: 'Built a simple machine learning model to predict customer churn based on historical data. Learned how to prepare data, train a model, and evaluate performance.',
    skills: ['Machine Learning basics', 'Data preprocessing', 'Model training & evaluation', 'Python (Scikit-learn)'],
    link: '#',
  },
  {
    badge: 'What I Want to Do',
    title: 'Business Intelligence Forecasting Tool',
    description: 'A future-focused project that aims to combine data analytics and forecasting to help businesses predict sales and make data-driven decisions.',
    skills: ['Forecasting concepts', 'Business Intelligence', 'Advanced analytics', 'Data storytelling'],
    link: '#',
    isUpcoming: true,
  },
];

export default function Projects() {
  const { theme } = useTheme();
  
  return (
    <section id="projects" className={`py-32 relative ${theme === 'dark' ? 'bg-gradient-to-b from-black via-black to-[#0a0a0a]' : 'bg-gradient-to-b from-gray-50 via-white to-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className={`uppercase tracking-[0.3em] text-sm mb-4 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>Portfolio</p>
            <h2 className={`section-title mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              FEATURED
            </h2>
            <div className="divider mx-auto mb-6"></div>
            <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
              Key projects demonstrating expertise in data analysis and business insights
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.15}>
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <div
                className={`group p-8 h-full card-hover ${
                  theme === 'dark' 
                    ? 'bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 hover:bg-white/[0.04]' 
                    : 'bg-white/80 border border-black/10 hover:border-[#B8860B]/50 hover:bg-white shadow-lg'
                }`}
              >
              <span className={`inline-block px-4 py-2 border text-xs font-semibold uppercase tracking-wider mb-6 ${
                theme === 'dark' 
                  ? 'border-[#D4AF37] text-[#D4AF37]' 
                  : 'border-[#B8860B] text-[#B8860B]'
              }`}>
                {project.badge}
              </span>
              <h3 className={`text-2xl font-bold mb-4 transition-colors duration-500 ${
                theme === 'dark' 
                  ? 'text-white group-hover:text-[#D4AF37]' 
                  : 'text-gray-900 group-hover:text-[#B8860B]'
              }`}>{project.title}</h3>
              <p className={`mb-6 leading-relaxed ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.skills.map((skill, i) => (
                  <span key={i} className={`px-3 py-1 text-sm border ${
                    theme === 'dark' 
                      ? 'bg-white/[0.03] text-white/50 border-white/10' 
                      : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                className={`font-semibold uppercase tracking-wider text-sm inline-flex items-center gap-2 transition-colors duration-500 ${
                  theme === 'dark' 
                    ? 'text-[#D4AF37] hover:text-white' 
                    : 'text-[#B8860B] hover:text-gray-900'
                }`}
              >
                {project.isUpcoming ? 'Coming Soon' : 'View Project'}
                <span className="text-lg"></span>
              </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
