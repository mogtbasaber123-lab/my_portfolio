import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/getAssetUrl';

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
            Skills & Technologies
          </h2>
          <div className="w-10 h-1 bg-accent rounded-full" />
        </div>

        {/* 5 Technology Logo Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-5xl">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white border border-borderLight shadow-card hover:border-accent hover:shadow-soft hover:-translate-y-1.5 transition-all group"
            >
              {/* Technology Logo Image Container */}
              <div className="w-20 h-20 rounded-2xl bg-surface-light p-3 flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <img
                  src={getAssetUrl(skill.logoUrl)}
                  alt={skill.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Technology Name */}
              <span className="text-sm font-bold text-textPrimary text-center mb-1">
                {skill.name}
              </span>

              {/* Technology Description Subtitle */}
              {skill.description && (
                <span className="text-[11px] font-medium text-textMuted text-center">
                  {skill.description}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
