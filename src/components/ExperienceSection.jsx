import React from 'react';
import { Briefcase, Laptop, User, Users, Award, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const expIcons = {
  Briefcase: Briefcase,
  Laptop: Laptop,
  User: User,
  Users: Users,
  Award: Award,
  BookOpen: BookOpen,
};

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-12">
          <div className="relative inline-block">
            <span className="text-[#FF6B00] font-bold text-lg md:text-xl block -mb-1">
              —
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-textPrimary tracking-tight">
              Experience & Volunteering
            </h2>
            <span className="absolute -top-3 left-0 w-6 h-1 bg-accent rounded-full" />
          </div>
        </div>

        {/* 3-Column Timeline Sequence */}
        <div className="relative">
          {/* Dashed Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-10 left-12 right-12 h-0.5 border-t-2 border-dashed border-accent/30 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {portfolioData.experience.map((item) => {
              const IconComponent = expIcons[item.icon] || Briefcase;
              return (
                <div
                  key={item.id}
                  className="bg-surface border border-borderLight rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-soft hover:shadow-card hover:border-accent/40 transition-all group"
                >
                  {/* Circle Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-textPrimary shadow-soft group-hover:border-accent group-hover:bg-accent-light group-hover:text-accent transition-all mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Period Tag */}
                  <span className="inline-block px-3 py-1 rounded-full bg-accent-light text-accent text-xs font-extrabold mb-3">
                    {item.period}
                  </span>

                  {/* Role Title & Company */}
                  <h3 className="text-lg font-extrabold text-textPrimary group-hover:text-accent transition-colors mb-0.5">
                    {item.role}
                  </h3>
                  <h4 className="text-xs font-semibold text-textMuted mb-3">
                    {item.company}
                  </h4>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">
                    {item.description}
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
