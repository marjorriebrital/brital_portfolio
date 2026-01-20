const learningItems = [
  {
    icon: '📊',
    title: 'Advanced SQL queries',
    description: 'Complex joins, window functions, and query optimization',
  },
  {
    icon: '🤖',
    title: 'Machine Learning models',
    description: 'Deep learning, neural networks, and ensemble methods',
  },
  {
    icon: '📈',
    title: 'Power BI / Tableau',
    description: 'Interactive dashboards and business intelligence tools',
  },
  {
    icon: '📖',
    title: 'Data storytelling and dashboards',
    description: 'Communicating insights effectively to stakeholders',
  },
];

export default function Learning() {
  return (
    <section id="learning" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4"><span className="gradient-text">Currently Learning</span></h2>
          <p className="text-xl text-gray-300">Continuously developing expertise in advanced data science methodologies and analytics tools</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {learningItems.map((item, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6 text-center hover:border-blue-500 transition-all border-2"
            >
              <div className="text-5xl mb-4 animate-float">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
