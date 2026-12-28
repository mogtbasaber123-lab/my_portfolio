import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-28 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
            Skills & Technologies
          </h2>
          <div className="w-10 h-1 bg-accent rounded-full" />
        </div>

        {/* 9 Skill Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white border border-borderLight shadow-card hover:border-accent hover:shadow-soft hover:-translate-y-1 transition-all group"
            >
              {/* Skill Icon / Tag badge */}
              <div className="w-12 h-12 rounded-xl bg-surface-light flex items-center justify-center text-textPrimary text-lg font-black mb-3 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                {skill.tag}
              </div>

              {/* Skill Name */}
              <span className="text-xs sm:text-sm font-bold text-textPrimary text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
