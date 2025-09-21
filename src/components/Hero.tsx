import React, { useEffect, useState } from 'react';
import {  Mail, ArrowDownToLine } from 'lucide-react';
import Resume from '../../src/assets/suman-s-resume (2).pdf'

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const texts = [
    'Software Developer',
    'React Developer',
    'Frontend Specialist',
    'UI/UX Enthusiast'
  ];

  useEffect(() => {
    const typeSpeed = 100;
    const deleteSpeed = 50;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      const currentText = texts[textIndex];

      if (!isDeleting && charIndex < currentText.length) {
        setText(currentText.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setText(currentText.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }
    }, isDeleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animate-gradient-shift">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-cyber-pattern animate-dark-wave"></div>
      <div className="absolute inset-0 bg-dark-grid animate-grid-move opacity-30"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-30 animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Shooting Stars */}
      <div className="absolute top-20 left-10 w-1 h-12 bg-gradient-to-b from-cyan-400 to-transparent rounded-full animate-shooting-star opacity-70"></div>
      <div className="absolute top-40 right-20 w-1 h-8 bg-gradient-to-b from-purple-400 to-transparent rounded-full animate-shooting-star-delayed opacity-60"></div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
        <div className="container mx-auto text-center">
          <div className="animate-hero-entrance">
            <div className="mb-8">

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-shimmer">
                  Suman
                </span>
              </h1>

              <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-12">
                <span>{text}</span>
                <span className="animate-cursor-blink text-cyan-400">|</span>
              </div>
            </div>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in-scale delay-500">
              Passionate Software Developer with expertise in ReactJS, creating innovative solutions and exceptional user experiences with modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-buttons-entrance delay-700">
              <a
               onClick={() => scrollToSection('contact')}
                className="group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 flex items-center gap-3 animate-pulse-glow"
              >
                <Mail className="w-5 h-5 group-hover:animate-bounce" />
                Get In Touch
              </a>

              <a
               href={Resume}
                className="group border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 flex items-center gap-3 animate-border-glow"
              >
                <ArrowDownToLine className="w-5 h-5 group-hover:animate-bounce" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;