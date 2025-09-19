import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';
import useScrollAnimation from '../hooks/useScrollAnimation';
import ProjectModal from './ProjectModal';

const ProjectsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="py-20 lg:py-32" ref={ref}>
        <h2 className={`text-5xl md:text-6xl font-black tracking-tighter text-center mb-12 text-white reveal ${isVisible ? 'visible' : ''}`}>
          Development <span className="text-[#B59410]">Projects</span>
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <button 
              key={project.id} 
              onClick={() => openModal(project)}
              className={`group text-center bg-gray-800/50 rounded-lg border border-gray-700/50 overflow-hidden p-6 hover:border-[#B59410] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#B59410]/10 focus:outline-none focus:ring-2 focus:ring-[#B59410] focus:ring-offset-2 focus:ring-offset-black reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              aria-label={`View details for ${project.title}`}
            >
              <img 
                src={project.logo} 
                alt={`${project.title} logo`} 
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover transition-transform duration-300 group-hover:scale-110" 
              />
              <h3 className="text-lg font-bold text-white truncate">{project.title}</h3>
              <p className="text-sm text-[#B59410]">{project.shortDesc}</p>
            </button>
          ))}
        </div>
      </section>
      <ProjectModal project={selectedProject} onClose={closeModal} />
    </>
  );
};

export default ProjectsSection;