import React from 'react';
import { Search, Pencil, Code2, Rocket, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const processIcons = {
  Search: Search,
  Pencil: Pencil,
  Code: Code2,
  Rocket: Rocket,
  TrendingUp: TrendingUp,
};

export const ProcessSection = () => {
  return (
    <section id="process" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-12">
          <div className="relative inline-block">
            <span className="text-[#FF6B00] font-bold text-lg md:text-xl block -mb-1">
              —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              My Process
            </h2>
            <span className="absolute -top-3 left-0 w-6 h-1 bg-accent rounded-full" />
          </div>
        </div>

        {/* 5 Step Nodes Grid with Dashed Line */}
        <div className="relative">
          {/* Dashed line on desktop */}
          <div className="hidden lg:block absolute top-10 left-12 right-12 h-0.5 border-t-2 border-dashed border-accent/20 z-0" />

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {portfolioData.processSteps.map((step) => {
              const IconComponent = processIcons[step.icon] || Search;
              return (
                <div
                  key={step.step}
                  className="bg-surface border border-borderLight rounded-3xl p-5 flex flex-col items-center text-center shadow-soft hover:shadow-card hover:border-accent/40 transition-all group"
                >
                  {/* Icon Circle */}
                  <div className="w-12 h-12 rounded-2xl bg-accent-light border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform mb-3">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Step Number */}
                  <span className="text-xs font-black text-textMuted uppercase tracking-wider mb-1">
                    {step.step}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm font-extrabold text-textPrimary group-hover:text-accent transition-colors mb-1.5">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] text-textSecondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
