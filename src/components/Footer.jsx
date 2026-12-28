import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from './BrandIcons';

export const Footer = () => {
  const { contact } = portfolioData;

  return (
    <footer id="contact" className="py-16 md:py-24 bg-background border-t border-borderLight/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Contact Callout Card */}
        <div className="bg-surface-warm border border-borderLight rounded-3xl p-8 sm:p-12 mb-12 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left Side: Callout Heading */}
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-textPrimary leading-tight">
                {contact.headingPart1} <br className="hidden sm:block" />
                <span className="relative inline-block">
                  {contact.headingPart2}
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded-full -mb-1" />
                </span>
              </h2>
            </div>

            {/* Middle Column: Contact Info List */}
            <div className="lg:col-span-4 space-y-3.5 border-t lg:border-t-0 lg:border-l border-borderLight/60 pt-6 lg:pt-0 lg:pl-8">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-textSecondary hover:text-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-textSecondary hover:text-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center text-accent shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{contact.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-textSecondary">
                <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center text-accent shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{contact.location}</span>
              </div>
            </div>

            {/* Right Column: Social Profiles */}
            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-borderLight/60 pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-center">
              <span className="text-xs font-bold text-textPrimary mb-3 block">
                Let's Connect
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:border-accent hover:text-accent hover:-translate-y-0.5 shadow-soft transition-all"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:border-accent hover:text-accent hover:-translate-y-0.5 shadow-soft transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href={contact.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:border-accent hover:text-accent hover:-translate-y-0.5 shadow-soft transition-all"
                  aria-label="Twitter"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="w-10 h-10 rounded-xl bg-white border border-borderLight flex items-center justify-center text-textPrimary hover:border-accent hover:text-accent hover:-translate-y-0.5 shadow-soft transition-all"
                  aria-label="Email"
                >
                  <MailIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Copyright Text */}
        <div className="text-center text-xs font-medium text-textMuted flex items-center justify-center gap-1">
          <span>© {contact.copyrightYear || '2024'} {portfolioData.developerName}. All rights reserved.</span>
          <Heart className="w-3.5 h-3.5 text-accent fill-accent ml-0.5" />
        </div>

      </div>
    </footer>
  );
};
