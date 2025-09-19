import React, { useState, useEffect } from 'react';
import type { Project } from '../types';
import VetoGame from './VetoGame';
import ImageGallery from './ImageGallery';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [showGame, setShowGame] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    if (project) {
      setShowGame(false);
      setShowGallery(false);
    }
  }, [project]);

  if (!project) return null;

  const hasGame = project.id === 'frvr';
  const hasGallery = project.images && project.images.length > 0;

  const closeGallery = () => {
    setShowGallery(false);
  };

  return (
    <>
      {showGallery && hasGallery && (
        <ImageGallery images={project.images!} onClose={closeGallery} />
      )}

      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        <div 
          className={`bg-gray-900/80 border border-[#B59410]/50 rounded-lg shadow-2xl shadow-[#B59410]/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 animate-fade-scale-in ${showGallery ? 'scale-90 opacity-70 pointer-events-none' : 'scale-100 opacity-100'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 sm:p-8">
              <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                      <img src={project.logo} alt={`${project.title} logo`} className="w-16 h-16 rounded-full mr-6 object-cover border-2 border-[#B59410] flex-shrink-0"/>
                      <div>
                          <h2 id="project-title" className="text-3xl font-bold text-white">{project.title}</h2>
                          <p className="text-lg text-[#B59410]">{project.shortDesc}</p>
                      </div>
                  </div>
                  <button 
                      onClick={onClose} 
                      className="text-gray-400 hover:text-white transition-colors ml-4"
                      aria-label="Close project details"
                  >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  </button>
              </div>
              
              {showGame ? (
                <VetoGame />
              ) : (
                <div className="flex flex-col">
                  <p className="text-gray-300 leading-relaxed">{project.description}</p>
                  <div className="flex justify-end mt-6 space-x-4">
                      {hasGame && (
                          <button onClick={() => setShowGame(true)} className="bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-2 px-5 rounded-lg transition-colors duration-300">
                              Start Veto Simulation
                          </button>
                      )}
                      {hasGallery && (
                          <button onClick={() => setShowGallery(!showGallery)} className="bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-2 px-5 rounded-lg transition-colors duration-300 w-36 text-center">
                              {showGallery ? 'Hide Images' : 'Show Images'}
                          </button>
                      )}
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectModal;