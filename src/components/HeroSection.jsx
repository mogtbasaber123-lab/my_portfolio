import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HeroIllustration } from './HeroIllustration';

export const HeroSection = ({ onExploreProjects }) => {
  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Bio Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">

            {/* "Hi, i'm" header tag with orange accent underline */}
            <div className="relative inline-block">
              <span className="text-sm sm:text-base font-bold text-textPrimary tracking-wide">
                Hi, i'm
              </span>
              <span className="absolute bottom-0 left-0 w-8 h-1 bg-accent rounded-full -mb-1" />
            </div>

            {/* Main Name Heading: "Mogtaba Mohammed" */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-textPrimary leading-none">
              {portfolioData.firstName} <span className="text-accent">{portfolioData.lastName}</span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-xl font-bold text-textPrimary tracking-tight">
              {portfolioData.title}
            </h2>

            {/* Main Paragraph */}
            <p className="text-textSecondary text-sm sm:text-base leading-relaxed max-w-xl">
              {portfolioData.heroDescription}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent text-white font-bold text-xs sm:text-sm shadow-md hover:bg-primary-hover hover:-translate-y-0.5 transition-all group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={portfolioData.cvDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-borderLight bg-white text-textPrimary hover:bg-surface-light font-semibold text-xs sm:text-sm shadow-soft hover:-translate-y-0.5 transition-all"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 text-textSecondary" />
              </a>
            </div>

          </div>

          {/* Right Column: Hero Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <HeroIllustration className="w-full max-w-md lg:max-w-lg" />
          </div>

        </div>
      </div>
    </section>
  );
};
