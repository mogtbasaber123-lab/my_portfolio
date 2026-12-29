import React from 'react';
import { Lightbulb, Target, Code2, BookOpen, Users, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { AboutIllustration } from './AboutIllustration';

const iconMap = {
  Lightbulb: Lightbulb,
  Target: Target,
  Code2: Code2,
  BookOpen: BookOpen,
  Users: Users,
  Sparkles: Sparkles,
};

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: About Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <AboutIllustration className="w-full max-w-md" />
          </div>

          {/* Right Column: Text & Feature Badges */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-8">
            {/* Heading with Orange Bar Accent */}
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
                {portfolioData.aboutHeading}
              </h2>
              <div className="w-10 h-1 bg-accent rounded-full" />
            </div>

            {/* Paragraph */}
            <p className="text-textSecondary text-base sm:text-lg leading-relaxed font-normal">
              {portfolioData.aboutText}
            </p>

            {/* 6 Feature Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full pt-2">
              {portfolioData.aboutTraits.map((trait, idx) => {
                const IconComponent = iconMap[trait.icon] || Lightbulb;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-warm border border-borderLight hover:border-accent/40 transition-all shadow-soft"
                  >
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-textPrimary">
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
