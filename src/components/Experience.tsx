import React from 'react';
import { Calendar, MapPin, Code, Users, Database, Wrench } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'Sampurva Info Tech Pvt. Ltd, Chennai',
      role: 'Software Developer',
      period: '2025 - PRESENT',
      project: 'Current Position',
      achievements: [
        'Currently working on innovative software solutions using modern technologies.',
        'Developing scalable web applications with ReactJS and advanced frameworks.',
        'Collaborating with cross-functional teams to deliver high-quality products.',
        'Implementing best practices for code quality and performance optimization.',
        'Contributing to system architecture and technical decision making.'
      ],
      status: 'current'
    },
    {
      company: 'CultureKrea Technologies Pvt.Ltd, Chennai',
      role: 'Developer',
      period: '2024 - 2025',
      project: 'GlueBlu',
      achievements: [
        'Developed and maintained features for GlueBlu, a community application using ReactJS and Material UI (MUI).',
        'Integrated the external library Attendance Tracker to enhance the application\'s attendance functionality, streamlining user feedback collection and analysis.',
        'Wrote and maintained clean, reusable, and efficient codebase following best practices.',
        'Mentored junior developers, improving team knowledge-sharing and productivity.',
        'Involved in developing and updating new screens based on requirements.',
        'Collaborated with team members to validate code using Bitbucket.',
        'Assisted in troubleshooting, bug fixing, and performance optimization on frontend.'
      ],
      status: 'completed'
    },
    {
      company: 'Talexo solutions. Pvt.Ltd, Chennai',
      role: 'Developer',
      period: '2023 - 2024',
      project: 'EngagingStars',
      achievements: [
        'Contributed to the development of scalable web solutions for an employee engagement platform.',
        'Worked on key modules such as People Directory, Events, and Admin functionalities.'
      ],
      status: 'completed'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 animate-gradient-shift">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold text-white mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full animate-shimmer"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full animate-pulse-glow"></div>
            
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative mb-12 animate-on-scroll group ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2'
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 ${
                  exp.status === 'current' 
                    ? 'bg-gradient-to-r from-green-400 to-cyan-500' 
                    : 'bg-gradient-to-r from-cyan-400 to-blue-500'
                } rounded-full flex items-center justify-center shadow-2xl group-hover:scale-125 group-hover:shadow-2xl transition-all duration-500 animate-cyber-glow`}>
                  <Code className="w-4 h-4 text-white group-hover:animate-spin" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full opacity-0 group-hover:opacity-50 animate-ping"></div>
                </div>
                
                <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 relative overflow-hidden group-hover:border-cyan-500/50">
                    {/* Animated background overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer-bg"></div>
                    
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 animate-badge-glow ${
                        exp.status === 'current'
                          ? 'bg-gradient-to-r from-green-100 to-cyan-100 text-green-800 animate-pulse'
                          : 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-800'
                      }`}>
                        {exp.period}
                      </span>
                      {exp.status === 'current' && (
                        <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                          CURRENT
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Chennai, India</span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 relative z-10">{exp.role}</h3>
                    <h4 className="text-lg font-semibold text-cyan-400 mb-2 group-hover:text-blue-400 transition-colors duration-300 relative z-10">{exp.company}</h4>
                    <h5 className="text-md font-medium text-gray-300 mb-6 relative z-10">{exp.project}</h5>
                    
                    <div className="space-y-3 relative z-10">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-start gap-3 hover:bg-slate-700/30 p-2 rounded-lg transition-all duration-300 hover:scale-105">
                          <div className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-2 animate-pulse-dot"></div>
                          <p className="text-gray-300 leading-relaxed hover:text-white transition-colors duration-300">{achievement}</p>
                        </div>
                      ))}
                    </div>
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

export default Experience;