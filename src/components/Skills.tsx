import React, { useEffect, useRef, useState } from 'react';
import { Code2, Database, GitBranch, Layers, Smartphone, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming Languages',
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Layers,
      title: 'Frameworks/Libraries',
      skills: ['ReactJs', 'Redux', 'Material UI'],
      color: 'from-cyan-500 to-teal-600'
    },
    {
      icon: GitBranch,
      title: 'Version Control',
      skills: ['Git', 'GitHub', 'Bitbucket'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Users,
      title: 'Agile Methodologies',
      skills: ['Sprint planning', 'Daily stand-ups', 'Retrospective meeting', 'Backlog grooming'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animate-gradient-shift relative overflow-hidden" ref={sectionRef}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-cyber-pattern opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full animate-shimmer"></div>
          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            Passionate about creating robust and scalable applications with modern technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className={`bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 group relative overflow-hidden ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${categoryIndex * 200}ms` }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-700/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer-bg"></div>
              
              <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative overflow-hidden animate-cyber-glow`}>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-icon-shine"></div>
                <category.icon className="w-8 h-8 text-white relative z-10 group-hover:animate-bounce" />
              </div>
              
              <h3 className="text-xl font-bold text-white text-center mb-6 group-hover:text-cyan-400 transition-colors duration-300">
                {category.title}
              </h3>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className={`bg-slate-700 border border-slate-600 rounded-lg p-3 text-center font-medium text-gray-200 hover:bg-gradient-to-r hover:from-cyan-900/50 hover:to-blue-900/50 hover:text-cyan-300 hover:border-cyan-500/50 transition-all duration-300 cursor-default hover:scale-105 hover:shadow-md hover:shadow-cyan-500/20 relative overflow-hidden ${
                      isVisible ? 'animate-slide-in-left' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${(categoryIndex * 200) + (skillIndex * 100)}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10">
                    {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;