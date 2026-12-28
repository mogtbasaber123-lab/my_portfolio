import React from 'react';
import { Lightbulb, Target, Code2, BookOpen, Users, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { AboutIllustration } from './AboutIllustration';

const traitIcons = {
  Lightbulb: Lightbulb,
  Target: Target,
  Code2: Code2,
  BookOpen: BookOpen,
  Users: Users,
  Sparkles: Sparkles,
};

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Heading with Orange Accent */}
        <div className="mb-12">
          <div className="relative inline-block">
            <span className="text-[#FF6B00] font-bold text-lg md:text-xl block -mb-1">
              —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              About Me
            </h2>
            <span className="absolute -top-3 left-0 w-6 h-1 bg-accent rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: About Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <AboutIllustration className="w-full max-w-sm lg:max-w-md" />
          </div>

          {/* Right Column: Bio & 6 Trait Cards */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <p className="text-textSecondary text-sm sm:text-base leading-relaxed font-normal">
              {portfolioData.aboutText}
            </p>

            {/* 2x3 Trait Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              {portfolioData.aboutTraits.map((trait, index) => {
                const IconComponent = traitIcons[trait.icon] || Lightbulb;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface border border-borderLight shadow-soft hover:border-accent/40 transition-all"
                  >
                    <div className="w-9 h-9 rounded-full bg-accent-light flex items-center justify-center text-accent shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-textPrimary leading-tight">
                      {trait.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
