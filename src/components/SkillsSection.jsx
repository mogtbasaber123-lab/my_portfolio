import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-12">
          <div className="relative inline-block">
            <span className="text-[#FF6B00] font-bold text-lg md:text-xl block -mb-1">
              —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              Skills & Technologies
            </h2>
            <span className="absolute -top-3 left-0 w-6 h-1 bg-accent rounded-full" />
          </div>
        </div>

        {/* Horizontal Grid of Tech Cards */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className="bg-surface border border-borderLight rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-soft hover:shadow-card hover:border-accent/50 hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-light flex items-center justify-center text-base sm:text-lg font-black text-textPrimary mb-2 group-hover:bg-accent-light group-hover:text-accent transition-colors">
                {skill.tag}
              </div>
              <span className="text-xs font-bold text-textSecondary group-hover:text-textPrimary transition-colors truncate w-full">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
