const projects = [
  {
    badge: 'What I Know',
    badgeColor: 'bg-blue-600',
    title: 'Sales Performance Dashboard',
    description: 'Analyzed sales data using Python and SQL to identify trends, top-performing products, and monthly revenue patterns. Created visualizations to support business decision-making.',
    skills: ['Data Cleaning', 'Python (Pandas, Matplotlib)', 'SQL', 'Data Visualization'],
    link: '#',
  },
  {
    badge: 'What I Learned',
    badgeColor: 'bg-blue-600',
    title: 'Customer Churn Prediction',
    description: 'Built a simple machine learning model to predict customer churn based on historical data. Learned how to prepare data, train a model, and evaluate performance.',
    skills: ['Machine Learning basics', 'Data preprocessing', 'Model training & evaluation', 'Python (Scikit-learn)'],
    link: '#',
  },
  {
    badge: 'What I Want to Do',
    badgeColor: 'bg-blue-600',
    title: 'Business Intelligence Forecasting Tool',
    description: 'A future-focused project that aims to combine data analytics and forecasting to help businesses predict sales and make data-driven decisions.',
    skills: ['Forecasting concepts', 'Business Intelligence', 'Advanced analytics', 'Data storytelling'],
    link: '#',
    isUpcoming: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4"><span className="gradient-text">Featured Projects</span></h2>
          <p className="text-xl text-gray-300">Key projects demonstrating expertise in data analysis and business insights</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-8 border-t-4 border-blue-500"
            >
              <span className={`inline-block px-4 py-2 ${project.badgeColor} text-white text-sm font-semibold rounded-full mb-4`}>
                {project.badge}
              </span>
              <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-md border border-white/20">
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                className="text-blue-400 font-semibold hover:text-blue-300 inline-flex items-center"
              >
                {project.isUpcoming ? 'Coming Soon →' : 'View Project →'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
