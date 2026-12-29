import React from 'react';
import { Search, Pencil, Code, Rocket, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Search: Search,
  Pencil: Pencil,
  Code: Code,
  Rocket: Rocket,
  TrendingUp: TrendingUp,
};

export const ProcessSection = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="space-y-2 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
            My Process
          </h2>
          <div className="w-10 h-1 bg-accent rounded-full" />
        </div>

        {/* 5 Process Steps Horizontal Flow */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 relative">
          {portfolioData.processSteps.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Search;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-5 rounded-3xl bg-surface-card border border-borderLight shadow-card hover:border-accent hover:shadow-soft transition-all group"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-white border border-borderLight flex items-center justify-center text-textPrimary mb-3 group-hover:border-accent group-hover:text-accent shadow-sm transition-colors">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Step Number */}
                <span className="text-xs font-bold text-accent mb-1">
                  {item.step}
                </span>

                {/* Step Title */}
                <h3 className="text-base font-bold text-textPrimary mb-1">
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="text-textSecondary text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
