import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from './BrandIcons';

export const Footer = () => {
  return (
    <footer id="contact" className="py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Soft Beige Banner Box */}
        <div className="rounded-3xl bg-surface-warm border border-borderLight p-8 sm:p-12 lg:p-16 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Headline */}
            <div className="lg:col-span-5 space-y-2">
              <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black text-textPrimary leading-tight tracking-tight">
                {portfolioData.contact.headingPart1} <br />
                <span className="text-accent relative inline-block">
                  {portfolioData.contact.headingPart2}
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-full -mb-1" />
                </span>
              </h2>
            </div>

            {/* Center Contact Info */}
            <div className="lg:col-span-4 space-y-4 text-xs sm:text-sm font-semibold text-textPrimary">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-accent shadow-sm">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{portfolioData.contact.email}</span>
              </a>

              <a
                href={`tel:${portfolioData.contact.phone}`}
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-accent shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{portfolioData.contact.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-textSecondary">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-accent shadow-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{portfolioData.contact.location}</span>
              </div>
            </div>

            {/* Right Let's Connect & Social Buttons */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end space-y-3">
              <span className="text-xs font-bold text-textPrimary uppercase tracking-wider">
                Let's Connect
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:text-accent hover:border-accent transition-all shadow-sm"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:text-accent hover:border-accent transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href={portfolioData.contact.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:text-accent hover:border-accent transition-all shadow-sm"
                  aria-label="Twitter"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:text-accent hover:border-accent transition-all shadow-sm"
                  aria-label="Email"
                >
                  <MailIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-Footer Bar */}
        <div className="pt-8 text-center text-xs font-medium text-textMuted flex items-center justify-center gap-1">
          <span>© {portfolioData.contact.copyrightYear} {portfolioData.developerName}. All rights reserved.</span>
          <span className="text-red-500">❤️</span>
        </div>
      </div>
    </footer>
  );
};
