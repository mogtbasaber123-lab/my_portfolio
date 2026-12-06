import React, { useState } from 'react';
import { Download, ArrowRight, Mail, FolderCode, Layers, BookOpen, Sparkles, Terminal, User, Smartphone, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon, FacebookIcon } from './BrandIcons';
import { getAssetUrl } from '../utils/getAssetUrl';

export const HeroSection = ({ onExploreProjects, onContact }) => {
  const [activeTab, setActiveTab] = useState('photo'); // 'photo' | 'terminal'

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Decorative Gradient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* FIRST: Bio & Introduction Text (Rendered First on Both Desktop and Mobile) */}
          <div className="order-first lg:order-none lg:col-span-7 flex flex-col items-start space-y-6">

            {/* Flutter Status Badge with Local Flutter Logo */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-accent/30 text-accent text-xs font-semibold tracking-wide shadow-glow">
              <img
                src={getAssetUrl(portfolioData.techLogos.flutter)}
                alt="Flutter Engine"
                className="w-4 h-4 object-contain animate-pulse"
              />
              <span>{portfolioData.title}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            {/* Main Greeting / Title */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-textPrimary leading-tight tracking-tight">
              Hello, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-accent to-accent-purple">
                {portfolioData.developerName}
              </span>
            </h1>

            {/* Detailed Bio Paragraphs */}
            <div className="space-y-4 text-textSecondary text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-medium text-textPrimary border-l-4 border-secondary pl-3">
                {portfolioData.bioParagraph1}
              </p>
              <p className="text-sm sm:text-base text-textSecondary">
                {portfolioData.bioParagraph2}
              </p>
              <p className="text-xs sm:text-sm text-textMuted italic border-l-2 border-accent/40 pl-4 py-1.5 bg-surface-light/20 rounded-r-lg">
                {portfolioData.bioParagraph3}
              </p>
            </div>

            {/* Floating Tech Stack Badges Bar */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-light/60 border border-accent/20 text-xs font-medium text-textPrimary">
                <img src={getAssetUrl(portfolioData.techLogos.flutter)} alt="Flutter" className="w-4 h-4 object-contain" />
                <span>Flutter 3.x</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-light/60 border border-accent/20 text-xs font-medium text-textPrimary">
                <img src={getAssetUrl(portfolioData.techLogos.dart)} alt="Dart" className="w-4 h-4 object-contain" />
                <span>Dart</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-light/60 border border-accent/20 text-xs font-medium text-textPrimary">
                <img src={getAssetUrl(portfolioData.techLogos.firebase)} alt="Firebase" className="w-4 h-4 object-contain" />
                <span>Firebase</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-light/60 border border-accent/20 text-xs font-medium text-textPrimary">
                <img src={getAssetUrl(portfolioData.techLogos.hive)} alt="Hive" className="w-4 h-4 object-contain" />
                <span>Hive Cache</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-lg shadow-primary/30 hover:shadow-accent/40 hover:-translate-y-0.5 transition-all group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onContact}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-button text-accent font-semibold text-sm hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </button>

              <a
                href={portfolioData.cvDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-accent/20 bg-surface/50 text-textSecondary hover:text-textPrimary hover:bg-surface-light/60 font-semibold text-sm transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex items-center gap-4">
              <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent/40 transition-all"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent/40 transition-all"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent/40 transition-all"
                >
                  <WhatsappIcon className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-xl glass-button flex items-center justify-center text-textSecondary hover:text-accent hover:border-accent/40 transition-all"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* SECOND: Profile Frame & Flutter Visual Showcase (Rendered Second) */}
          <div className="order-last lg:order-none lg:col-span-5 flex flex-col items-center">

            {/* View Switcher Tabs (Profile Photo / Flutter Widget Inspector) */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl glass-panel border border-accent/20 mb-6">
              <button
                onClick={() => setActiveTab('photo')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'photo'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Profile View</span>
              </button>

              <button
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'terminal'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>Flutter IDE Inspector</span>
              </button>
            </div>

            {/* Main Display Container */}
            {activeTab === 'photo' ? (
              <div className="relative group">
                {/* Outer Glow Halo */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-accent-purple rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-500" />

                {/* Profile Glass Frame */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass-panel border-2 border-accent/30 shadow-2xl p-2 bg-surface/80">
                  <img
                    src={getAssetUrl(portfolioData.profileImageUrl)}
                    alt={portfolioData.developerName}
                    className="w-full h-full object-cover object-center rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Floating Glassmorphic Flutter Badge 1 (Top Left) */}
                <div className="absolute -top-5 -left-5 glass-panel border border-accent/40 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 bg-surface/90 backdrop-blur-md">
                  <img
                    src={getAssetUrl(portfolioData.techLogos.flutter)}
                    alt="Flutter"
                    className="w-6 h-6 object-contain"
                  />
                  <div>
                    <span className="block text-[11px] font-bold text-textPrimary">Flutter Mobile</span>
                    <span className="block text-[9px] text-accent font-semibold">Android & iOS</span>
                  </div>
                </div>

                {/* Floating Glassmorphic BLoC Badge 2 (Bottom Left) */}
                <div className="absolute -bottom-4 -left-4 glass-panel border border-accent/40 px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-2 bg-surface/90 backdrop-blur-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                  <span className="text-[10px] font-bold text-textPrimary">BLoC Clean Arch</span>
                </div>

                {/* Floating Status Pill (Bottom Right) */}
                <div className="absolute -bottom-4 right-4 glass-panel border border-accent/40 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 bg-surface/90">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-textPrimary">Open to Opportunities</span>
                </div>
              </div>
            ) : (
              /* Authentic Flutter Dart Code Inspector Canvas */
              <div className="w-full max-w-md glass-card rounded-2xl border border-accent/30 shadow-2xl overflow-hidden font-mono text-xs">
                {/* macOS Window Bar */}
                <div className="px-4 py-3 bg-surface-light/70 border-b border-accent/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-textMuted text-[11px]">
                    <Smartphone className="w-3.5 h-3.5 text-secondary" />
                    <span>flutter_app.dart</span>
                  </div>
                </div>

                {/* Flutter Dart Code Body */}
                <div className="p-5 space-y-1.5 text-textSecondary bg-surface/95 leading-relaxed overflow-x-auto text-[11px]">
                  <p className="text-accent-purple font-semibold">import <span className="text-emerald-400">'package:flutter/material.dart'</span>;</p>
                  <p className="text-accent-purple font-semibold">import <span className="text-emerald-400">'package:flutter_bloc/flutter_bloc.dart'</span>;</p>
                  <p className="text-textMuted italic pt-1">// Mogtaba Saber - Flutter Engineer Profile</p>
                  <p className="text-secondary font-semibold">class PortfolioApp extends StatelessWidget &#123;</p>
                  <p className="pl-4 text-accent">@override</p>
                  <p className="pl-4 text-accent">Widget build(BuildContext context) &#123;</p>
                  <p className="pl-8 text-amber-300">return MaterialApp(</p>
                  <p className="pl-12 text-textPrimary">title: <span className="text-emerald-400">"{portfolioData.developerName}"</span>,</p>
                  <p className="pl-12 text-textPrimary">theme: ThemeData.dark(),</p>
                  <p className="pl-12 text-textPrimary">home: BlocProvider(</p>
                  <p className="pl-16 text-textPrimary">create: (_) =&gt; MobileDevCubit()..loadProjects(),</p>
                  <p className="pl-16 text-textPrimary">child: const HomeScreen(),</p>
                  <p className="pl-12 text-textPrimary">),</p>
                  <p className="pl-8 text-amber-300">);</p>
                  <p className="pl-4 text-accent">&#125;</p>
                  <p className="text-secondary font-semibold">&#125;</p>
                </div>
              </div>
            )}

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-3 w-full mt-10">

              <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center hover:border-accent/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-primary/20 text-accent flex items-center justify-center mb-2">
                  <FolderCode className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-textPrimary">{portfolioData.projectsCompleted}+</span>
                <span className="text-[11px] font-medium text-textSecondary">Projects</span>
              </div>

              <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center hover:border-accent/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center mb-2">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-textPrimary">{portfolioData.technologiesLearned}+</span>
                <span className="text-[11px] font-medium text-textSecondary">Tech Stack</span>
              </div>

              <div className="glass-card p-4 rounded-2xl flex flex-col items-center text-center hover:border-accent/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-accent-purple/20 text-accent-purple flex items-center justify-center mb-2">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold text-textPrimary">{portfolioData.booksReadCount}</span>
                <span className="text-[11px] font-medium text-textSecondary">Books Read</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
