import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Zap, Laptop, Mail, Linkedin, Github, ExternalLink, CheckCircle, ArrowRight, Sparkles, ChevronUp } from 'lucide-react';

export default function WebDevPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-element');
    fadeElements.forEach(el => observer.observe(el));

    return () => {
      fadeElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const skills = [
    { category: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Responsive Design"] },
    { category: "Testing & QA", items: ["Java", "Playwright", "Postman", "Test Rail", "API Testing", "Test Automation"] },
    { category: "Tools & Others", items: ["Git & GitHub", "VS Code", "Netlify", "Chrome DevTools", "Agile/Scrum"] }
  ];

  const projects = [
    {
      title: "WyzentWay E-Learning Platform",
      description: "A comprehensive e-learning platform built with modern web technologies. Features responsive design, interactive UI components, and seamless navigation for optimal user experience.",
      technologies: ["React", "JavaScript", "CSS3", "Responsive Design"],
      highlights: [
        "Fully responsive across all devices",
        "Optimized performance and loading times",
        "Intuitive user interface design",
        "Deployed on Netlify with CI/CD"
      ],
      link: "https://wyzentway.netlify.app/",
      image: "featured"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <style>{`
        .fade-in-element {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        
        .fade-in-visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .fade-in-delay-1 {
          transition-delay: 0.1s;
        }
        
        .fade-in-delay-2 {
          transition-delay: 0.2s;
        }
        
        .fade-in-delay-3 {
          transition-delay: 0.3s;
        }
        
        .fade-in-delay-4 {
          transition-delay: 0.4s;
        }
      `}</style>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg shadow-purple-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                Andrewi's Portfolio
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['hero', 'about', 'skills', 'project', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 hover:text-purple-400 relative ${
                    activeSection === section ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {section === 'hero' ? 'Home' : section}
                  {activeSection === section && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-900 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-950/98 backdrop-blur-lg border-t border-slate-800">
            <div className="px-6 py-4 space-y-3">
              {['hero', 'about', 'skills', 'project', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-2 px-4 rounded-lg hover:bg-slate-900 transition-colors"
                >
                  {section === 'hero' ? 'Home' : section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-950 to-pink-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-8 backdrop-blur-sm">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-sm text-purple-300">Transitioning from QA to Web Development</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="block mb-2">Hi, I'm a</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              Web Developer
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Leveraging <span className="text-purple-400 font-semibold">4 years of QA experience</span> to build 
            user-centric, high-quality web applications with attention to detail and performance
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => scrollToSection('project')}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all duration-300 backdrop-blur-sm"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                My Journey
              </span>
            </h2>
            <p className="text-gray-400 text-lg">From Quality Assurance to Web Development</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 fade-in-element">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-lg">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">QA Foundation</h3>
                    <p className="text-gray-400">
                      4 years as a QA Engineer taught me the importance of user experience, edge cases, 
                      and building robust, bug-free applications from the ground up.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 fade-in-element fade-in-delay-1">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-pink-600 to-purple-600 p-3 rounded-lg">
                    <Code size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Web Development Passion</h3>
                    <p className="text-gray-400">
                      Combining my testing expertise with modern web technologies to create 
                      applications that are not only functional but also maintainable and scalable.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 fade-in-element fade-in-delay-2">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-3 rounded-lg">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Quality-Driven Development</h3>
                    <p className="text-gray-400">
                      My unique perspective ensures every line of code is written with quality, 
                      performance, and user satisfaction in mind.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-sm fade-in-element fade-in-delay-3">
              <h3 className="text-2xl font-bold mb-6 text-center">Why Hire Me?</h3>
              <ul className="space-y-4">
                {[
                  "Deep understanding of the full software development lifecycle",
                  "Strong debugging and problem-solving skills from QA background",
                  "Attention to detail that ensures pixel-perfect implementations",
                  "Experience with automated testing and CI/CD pipelines",
                  "Collaborative mindset from working with cross-functional teams",
                  "Quick learner with a proven track record of adapting to new technologies"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Technologies and tools I work with</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillSet, index) => (
              <div
                key={index}
                className={`bg-slate-950/50 p-8 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 fade-in-element fade-in-delay-${index + 1}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg">
                    <Laptop size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">{skillSet.category}</h3>
                </div>
                <div className="space-y-3">
                  {skillSet.items.map((skill, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section id="project" className="py-24 px-6 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-in-element">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Featured Project
              </span>
            </h2>
            <p className="text-gray-400 text-lg">My transition into web development</p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 fade-in-element">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                      <p className="text-gray-300 text-lg max-w-3xl">{project.description}</p>
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 lg:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 whitespace-nowrap"
                    >
                      Visit Site <ExternalLink size={18} />
                    </a>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-400 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-sm text-purple-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-400 mb-3">Project Highlights:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle size={18} className="text-purple-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Demo */}
                  <div className="bg-slate-950/70 p-2 sm:p-4 rounded-xl border-2 border-purple-500/30 hover:border-purple-500/50 transition-all duration-300">
                    <div className="mb-3 flex items-center justify-between px-2">
                      <h4 className="text-base sm:text-lg font-semibold text-purple-300">Live Demo</h4>
                      <span className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        Active
                      </span>
                    </div>
                    <div className="relative w-full bg-slate-900 rounded-lg overflow-hidden" style={{ paddingBottom: '75%', minHeight: '400px' }}>
                      <iframe
                        src={project.link}
                        className="absolute top-0 left-0 w-full h-full"
                        title={project.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
                        style={{ border: 'none' }}
                      />
                    </div>
                    <div className="mt-3 px-2">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center py-2 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                      >
                        Open in Full Screen
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 fade-in-element">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Amazing
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 fade-in-element fade-in-delay-1">
            I'm actively seeking opportunities to contribute as a web developer. 
            Let's connect and discuss how I can add value to your team!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12 fade-in-element fade-in-delay-2">
            <a
              href="mailto:c.andrei0207@gmail.com"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <Mail size={24} />
              <span>Email Me</span>
            </a>
            <a
              href="https://ro.linkedin.com/in/andrei-catalin-chiritoiu-010a19180"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-900 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all duration-300"
            >
              <Linkedin size={24} className="text-purple-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/a-ndrewi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-900 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all duration-300"
            >
              <Github size={24} className="text-purple-400" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8 rounded-xl border border-purple-500/30 backdrop-blur-sm fade-in-element fade-in-delay-3">
            <p className="text-gray-300 text-lg leading-relaxed">
              With a solid foundation in quality assurance and a passion for creating exceptional web experiences, 
              I bring a unique perspective to development. I'm ready to leverage my skills in building, testing, 
              and delivering high-quality applications that users love.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p className="mb-2">© 2025 Andrewi's Portfolio.</p>
          <p className="text-sm text-gray-500">Transitioning from QA to Web Development - Building quality into every line of code</p>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 z-40 group"
          aria-label="Back to top"
        >
          <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </div>
  );
}