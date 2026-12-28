import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Custom Desktop Monitor / Laptop Graphic Component for BigBrains & BoardInsight
const DesktopMockup = ({ type = 'dashboard' }) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className="w-full max-w-[240px] bg-white rounded-lg shadow-md border border-borderLight overflow-hidden">
        {/* Browser Top Bar */}
        <div className="px-3 py-1.5 bg-surface-light border-b border-borderLight flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <div className="ml-2 w-28 h-2 rounded-full bg-white border border-borderLight" />
        </div>
        {/* Screen Content */}
        <div className="p-3 bg-surface space-y-2">
          {type === 'dashboard' ? (
            <>
              <div className="flex items-center justify-between">
                <div className="w-16 h-3 rounded bg-accent/20" />
                <div className="w-8 h-3 rounded bg-secondary/10" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-12 rounded-lg bg-surface-light border border-borderLight p-2 space-y-1">
                  <div className="w-8 h-2 rounded bg-accent/30" />
                  <div className="w-12 h-3 rounded bg-secondary/20" />
                </div>
                <div className="h-12 rounded-lg bg-surface-light border border-borderLight p-2 space-y-1">
                  <div className="w-8 h-2 rounded bg-emerald-300" />
                  <div className="w-12 h-3 rounded bg-secondary/20" />
                </div>
              </div>
              <div className="h-10 rounded-lg bg-accent-light/50 border border-accent/20 p-2 flex items-end justify-between">
                <div className="w-3 h-4 bg-accent/40 rounded-t" />
                <div className="w-3 h-7 bg-accent rounded-t" />
                <div className="w-3 h-5 bg-accent/60 rounded-t" />
                <div className="w-3 h-8 bg-accent rounded-t" />
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-accent/20" />
                <div className="space-y-1">
                  <div className="w-16 h-2.5 rounded bg-secondary/30" />
                  <div className="w-10 h-2 rounded bg-textMuted/40" />
                </div>
              </div>
              <div className="h-16 rounded-lg bg-surface-light border border-borderLight p-2 space-y-1.5">
                <div className="w-24 h-2 rounded bg-accent/40" />
                <div className="w-32 h-2 rounded bg-textMuted/30" />
                <div className="w-20 h-2 rounded bg-textMuted/20" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Custom Mobile Phone Graphic Component for PGS Learning App
const MobileMockup = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className="w-28 h-40 bg-white rounded-2xl shadow-md border-2 border-borderLight p-1.5 flex flex-col justify-between">
        {/* Notch */}
        <div className="w-8 h-1 bg-secondary/20 rounded-full mx-auto mb-1" />
        {/* App Content */}
        <div className="flex-1 bg-surface-light rounded-xl p-2 space-y-2">
          <div className="w-10 h-3 rounded-full bg-accent/30" />
          <div className="h-16 rounded-lg bg-white border border-borderLight p-1.5 space-y-1">
            <div className="w-12 h-2 rounded bg-accent" />
            <div className="w-16 h-1.5 rounded bg-textMuted/40" />
            <div className="w-8 h-1.5 rounded bg-emerald-400" />
          </div>
          <div className="flex gap-1">
            <div className="w-full h-6 rounded bg-accent-light" />
            <div className="w-full h-6 rounded bg-surface border border-borderLight" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="work" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header with View All Projects link */}
        <div className="flex items-center justify-between mb-12">
          <div className="relative inline-block">
            <span className="text-[#FF6B00] font-bold text-lg md:text-xl block -mb-1">
              —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              Selected Work
            </h2>
            <span className="absolute -top-3 left-0 w-6 h-1 bg-accent rounded-full" />
          </div>

          <a
            href="#work"
            className="inline-flex items-center gap-1 text-accent font-bold text-xs sm:text-sm hover:underline group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.selectedProjects.map((project) => (
            <div
              key={project.id}
              className="bg-surface border border-borderLight rounded-3xl overflow-hidden shadow-soft hover:shadow-card hover:border-accent/50 transition-all flex flex-col group"
            >
              {/* Top Graphic Container */}
              <div
                className="h-48 w-full flex items-center justify-center border-b border-borderLight/60 group-hover:bg-accent-light/30 transition-colors"
                style={{ backgroundColor: project.mockupBg }}
              >
                {project.deviceType === 'desktop' ? (
                  <DesktopMockup type={project.id === 'boardinsight' ? 'dashboard' : 'content'} />
                ) : (
                  <MobileMockup />
                )}
              </div>

              {/* Bottom Details Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-textPrimary group-hover:text-accent transition-colors flex items-center gap-1.5">
                      <span>{project.title}</span>
                    </h3>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:scale-110 transition-transform"
                      aria-label="View Project"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-textSecondary leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="text-xs font-semibold text-textMuted pt-3 border-t border-borderLight/60">
                  {project.techStack.join(' • ')}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
