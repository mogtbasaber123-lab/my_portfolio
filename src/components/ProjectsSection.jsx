import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Top Header Bar */}
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
              Selected Work
            </h2>
            <div className="w-10 h-1 bg-accent rounded-full" />
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-textPrimary hover:text-accent transition-colors group"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.selectedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="flex flex-col rounded-3xl bg-surface-card border border-borderLight overflow-hidden hover:border-accent hover:shadow-card transition-all cursor-pointer group"
            >
              {/* Display Mockup Frame */}
              <div
                className="w-full h-52 p-6 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: project.mockupBg }}
              >
                {project.deviceType === 'desktop' ? (
                  /* Desktop Monitor Mockup Frame */
                  <div className="w-full max-w-[220px] bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="bg-gray-100 px-3 py-1.5 border-b border-gray-200 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                      <span className="text-[9px] font-bold text-gray-500 ml-auto">{project.title}</span>
                    </div>
                    <div className="p-4 bg-white flex flex-col items-center justify-center min-h-[90px] text-center">
                      <span className="text-xs font-black text-gray-800">{project.title}</span>
                      <span className="text-[10px] text-gray-400 mt-1">Interactive Web App</span>
                    </div>
                  </div>
                ) : (
                  /* Mobile Phone Mockup Frame */
                  <div className="w-28 bg-white rounded-2xl shadow-md border-4 border-gray-800 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="bg-gray-800 h-3 flex items-center justify-center">
                      <div className="w-8 h-1 bg-gray-600 rounded-full" />
                    </div>
                    <div className="p-3 bg-white flex flex-col items-center justify-center min-h-[110px] text-center">
                      <span className="text-[11px] font-black text-gray-800">{project.title}</span>
                      <span className="text-[9px] text-gray-400 mt-1">Mobile Engine</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow space-y-3 bg-white">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-textPrimary group-hover:text-accent transition-colors flex items-center gap-1.5">
                    <span>{project.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-accent" />
                  </h3>
                </div>

                <p className="text-textSecondary text-xs sm:text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-textMuted">
                  {project.techStack.map((tech, idx) => (
                    <React.Fragment key={idx}>
                      <span>{tech}</span>
                      {idx < project.techStack.length - 1 && <span className="text-accent">•</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail view */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
