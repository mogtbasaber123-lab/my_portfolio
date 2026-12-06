import React, { useState } from 'react';
import { Smartphone, Code, GitBranch, MessageSquare, Info, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FlutterArchitectureTree } from './FlutterArchitectureTree';

const iconMap = {
  Smartphone: Smartphone,
  Code: Code,
  GitBranch: GitBranch,
  MessageSquare: MessageSquare,
};

export const SkillsSection = () => {
  const [activeSkillId, setActiveSkillId] = useState(null);

  const toggleSkill = (id) => {
    setActiveSkillId(activeSkillId === id ? null : id);
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-accent text-xs font-semibold uppercase tracking-wider mb-3 shadow-glow">
            <Layers className="w-3.5 h-3.5 text-secondary" />
            <span>Engineering Discipline & Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-textPrimary tracking-tight">
            Technical Stack & Capabilities
          </h2>
          <p className="mt-4 text-textSecondary text-sm sm:text-base">
            Exploring mobile engineering layers, state management, and core software design principles.
          </p>
        </div>

        {/* 1. Interactive Flutter Architecture Tree (Replaces generic percentage bars) */}
        <FlutterArchitectureTree />

        {/* 2. Skills Cards Grid */}
        <div className="mt-16 text-center mb-8">
          <h3 className="text-xl font-bold text-textPrimary">Core Engineering Pillars</h3>
          <p className="text-xs text-textSecondary mt-1">Tap any card to view detailed engineering scope.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {portfolioData.skills.map((skill) => {
            const IconComponent = iconMap[skill.iconName] || Code;
            const isSelected = activeSkillId === skill.id;

            return (
              <div
                key={skill.id}
                onClick={() => toggleSkill(skill.id)}
                className={`glass-card p-6 rounded-3xl relative overflow-hidden group cursor-pointer transition-all duration-300 ${
                  isSelected ? 'border-accent/60 shadow-glow bg-surface/90' : 'hover:border-accent/40'
                }`}
              >
                {/* Header Row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-textPrimary group-hover:text-accent transition-colors">
                        {skill.name}
                      </h3>
                      <span className="text-xs font-semibold text-secondary">
                        {skill.levelTag} Scope
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description Text */}
                <p className="text-xs text-textSecondary leading-relaxed mb-3">
                  {skill.description}
                </p>

                {/* Hint Indicator */}
                <div className="flex items-center justify-between text-[11px] font-medium text-textMuted pt-2 border-t border-accent/10 group-hover:text-accent">
                  <span className="flex items-center gap-1">
                    <Info className="w-3 h-3 text-secondary" />
                    <span>Clean Code & SOLID Compliant</span>
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
