import React from 'react';
import { Briefcase, ExternalLink, Laptop, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/getAssetUrl';

const iconMap = {
  Briefcase: Briefcase,
  Laptop: Laptop,
  User: User,
};

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="space-y-2 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textPrimary tracking-tight">
            Experience
          </h2>
          <div className="w-10 h-1 bg-accent rounded-full" />
        </div>

        {/* Horizontal Timeline Grid connected with dotted line */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-6 left-12 right-12 h-0.5 border-t-2 border-dashed border-accent/30 -z-0" />

          {portfolioData.experience.map((exp, index) => {
            const IconComponent = iconMap[exp.icon] || Briefcase;
            return (
              <div
                key={exp.id}
                className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left bg-white p-6 rounded-3xl border border-borderLight shadow-card hover:border-accent hover:shadow-soft transition-all"
              >
                {/* Initiative Logo or fallback icon */}
                <div className="w-12 h-12 rounded-2xl bg-secondary text-white flex items-center justify-center shadow-md mb-4 shrink-0 overflow-hidden">
                  {exp.logoUrl ? (
                    <img
                      src={getAssetUrl(exp.logoUrl)}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <IconComponent className="w-5 h-5 text-accent" />
                  )}
                </div>

                {/* Date Badge */}
                <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full mb-2">
                  {exp.period}
                </span>

                {/* Role Title */}
                <h3 className="text-lg font-bold text-textPrimary">
                  {exp.role}
                </h3>

                {/* Company Name */}
                <span className="text-xs font-bold text-textMuted uppercase tracking-wider mb-3 block">
                  {exp.company}
                </span>

                {/* Description */}
                <p className="text-textSecondary text-xs sm:text-sm leading-relaxed">
                  {exp.description}
                </p>

                {exp.websiteUrl && (
                  <a
                    href={exp.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-secondary transition-colors"
                  >
                    digidan.org
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
