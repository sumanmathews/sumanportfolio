import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  React.useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // Enhanced custom cursor functionality
    const cursor = document.createElement('div');
    const cursorTrail = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursorTrail.className = 'custom-cursor-trail';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorTrail);

    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;
    let isMoving = false;
    let moveTimeout: NodeJS.Timeout;

    const updateCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
      
      // Add movement effect
      isMoving = true;
      cursor.style.transform = 'translate(-50%, -50%) scale(1.1)';
      
      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        isMoving = false;
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      }, 150);
    };

    const updateTrail = () => {
      const speed = 0.15;
      trailX += (mouseX - trailX) * speed;
      trailY += (mouseY - trailY) * speed;
      cursorTrail.style.left = trailX + 'px';
      cursorTrail.style.top = trailY + 'px';
      requestAnimationFrame(updateTrail);
    };

    const addHoverEffect = (e: Event) => {
      cursor.classList.add('hover');
      const target = e.target as HTMLElement;
      
      // Magnetic effect for buttons
      if (target.tagName === 'BUTTON' || target.classList.contains('magnetic-element')) {
        target.classList.add('magnetic-element');
        
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (mouseX - centerX) * 0.15;
        const deltaY = (mouseY - centerY) * 0.15;
        
        target.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.02)`;
      }
    };

    const removeHoverEffect = (e: Event) => {
      cursor.classList.remove('hover');
      const target = e.target as HTMLElement;
      
      if (target.classList.contains('magnetic-element')) {
        target.style.transform = 'translate(0px, 0px) scale(1)';
      }
    };

    const addClickEffect = () => {
      cursor.classList.add('click');
      
      // Create ripple effect
      const ripple = document.createElement('div');
      ripple.style.position = 'fixed';
      ripple.style.left = mouseX + 'px';
      ripple.style.top = mouseY + 'px';
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.6) 0%, transparent 70%)';
      ripple.style.borderRadius = '50%';
      ripple.style.pointerEvents = 'none';
      ripple.style.zIndex = '9997';
      ripple.style.transform = 'translate(-50%, -50%) scale(0)';
      ripple.style.animation = 'cursor-ripple 0.8s ease-out';
      
      document.body.appendChild(ripple);
      
      setTimeout(() => {
        cursor.classList.remove('click');
        document.body.removeChild(ripple);
      }, 800);
    };

    // Add event listeners
    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousedown', addClickEffect);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .clickable, input, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', addHoverEffect);
      el.addEventListener('mouseleave', removeHoverEffect);
      el.classList.add('magnetic-element');
    });

    // Start trail animation
    updateTrail();

    // Create quantum particles
    const createQuantumParticles = () => {
      const particlesContainer = document.createElement('div');
      particlesContainer.className = 'fixed inset-0 pointer-events-none z-0';
      particlesContainer.style.overflow = 'hidden';
      
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'quantum-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (8 + Math.random() * 4) + 's';
        particlesContainer.appendChild(particle);
      }
      
      document.body.appendChild(particlesContainer);
      
      return particlesContainer;
    };

    // Create constellation stars
    const createConstellation = () => {
      const starsContainer = document.createElement('div');
      starsContainer.className = 'fixed inset-0 pointer-events-none z-0';
      starsContainer.style.overflow = 'hidden';
      
      for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'constellation-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 4 + 's';
        starsContainer.appendChild(star);
      }
      
      document.body.appendChild(starsContainer);
      
      return starsContainer;
    };

    const particlesContainer = createQuantumParticles();
    const starsContainer = createConstellation();

    // Cleanup function
    return () => {
      observer.disconnect();
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousedown', addClickEffect);
      
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', addHoverEffect);
        el.removeEventListener('mouseleave', removeHoverEffect);
      });
      
      if (cursor.parentNode) document.body.removeChild(cursor);
      if (cursorTrail.parentNode) document.body.removeChild(cursorTrail);
      if (particlesContainer.parentNode) document.body.removeChild(particlesContainer);
      if (starsContainer.parentNode) document.body.removeChild(starsContainer);
      
      clearTimeout(moveTimeout);
    };
  }, []);

  return (
    <div className="overflow-x-hidden relative">
      {/* Enhanced animated background */}
      <div className="fixed inset-0 bg-cosmic-nebula animate-nebula-flow opacity-60 z-0"></div>
      <div className="fixed inset-0 bg-quantum-field animate-holographic-shift opacity-40 z-0"></div>
      <div className="fixed inset-0 bg-holographic-grid animate-aurora-wave opacity-30 z-0"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;