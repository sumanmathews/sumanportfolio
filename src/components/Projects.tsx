import React from 'react';
import { ExternalLink, Code, Layers } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Employee Engagement Platform',
      description: 'Designed and implemented interactive UI components using ReactJS and Material UI. Ensured cross-browser compatibility and responsiveness using modern CSS3 techniques. Collaborated with cross-functional teams to deliver a user-centric experience.',
      technologies: ['ReactJS', 'Material UI', 'CSS3', 'JavaScript'],
      icon: Users,
      color: 'from-blue-500 to-purple-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-cyber-pattern opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold text-white mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full animate-shimmer"></div>
          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Showcasing some of the projects I've worked on during my professional journey
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll"
              >
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${project.color} rounded-2xl flex items-center justify-center shadow-2xl animate-cyber-glow`}>
                      <Layers className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="text-cyan-400">Professional Project</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-slate-700 border border-slate-600 text-cyan-300 rounded-full text-sm font-medium hover:bg-slate-600 hover:border-cyan-500 transition-all duration-300 hover:scale-105 animate-badge-glow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Users = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
  </svg>
);

export default Projects;