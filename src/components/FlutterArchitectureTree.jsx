import React, { useState } from 'react';
import { Layers, Smartphone, Cpu, Database, ChevronRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/getAssetUrl';

export const FlutterArchitectureTree = () => {
  const [activeLayer, setActiveLayer] = useState('presentation'); // 'presentation' | 'state' | 'domain' | 'data'

  const layers = [
    {
      id: 'presentation',
      title: 'Presentation Layer (UI/UX)',
      icon: Smartphone,
      color: 'from-secondary to-accent',
      tech: ['Flutter 3.x Widgets', 'Custom Canvas Painters', 'Responsive & Adaptive Layouts', 'Material 3 & Cupertino'],
      description: 'Building pixel-perfect, liquid-smooth user interfaces across iOS and Android with custom animations.',
    },
    {
      id: 'state',
      title: 'Business Logic & State Management',
      icon: Layers,
      color: 'from-primary to-secondary',
      tech: ['BLoC & Cubit Architecture', 'Reactive RxDart & Streams', 'Hydrated Persistence', 'Predictable Unidirectional Data Flow'],
      description: 'Separating UI from business logic with testable, predictable BLoC state management.',
    },
    {
      id: 'domain',
      title: 'Domain & Core Architecture',
      icon: Cpu,
      color: 'from-accent to-accent-purple',
      tech: ['Clean Architecture Principles', 'OOP & SOLID Standards', 'Sound Null Safety', 'Repository Contracts'],
      description: 'Designing modular, maintainable software layers decoupled from framework dependencies.',
    },
    {
      id: 'data',
      title: 'Data Layer & Persistence',
      icon: Database,
      color: 'from-accent-purple to-primary',
      tech: ['Firebase Firestore & Auth', 'Hive Offline NoSQL Cache', 'RESTful API Clients', 'JSON Serialization'],
      description: 'Integrating cloud backends and ultra-fast local key-value storage for offline-first resilience.',
    },
  ];

  const currentLayer = layers.find((l) => l.id === activeLayer) || layers[0];

  return (
    <div className="w-full max-w-4xl mx-auto my-8">

      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent px-3 py-1 rounded-full bg-primary/10 border border-primary/30 inline-block mb-2">
          Architecture over Percentage Bars
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-textPrimary">
          Flutter Clean Architecture Stack
        </h3>
        <p className="text-xs sm:text-sm text-textSecondary mt-2 max-w-xl mx-auto">
          Click on any architectural layer to inspect the engineering practices and technologies used.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

        {/* Left Column: Interactive Layer Tabs */}
        <div className="md:col-span-5 space-y-3">
          {layers.map((layer) => {
            const Icon = layer.icon;
            const isSelected = activeLayer === layer.id;

            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  isSelected
                    ? 'glass-panel border-accent/60 shadow-glow bg-surface-light/60 text-textPrimary'
                    : 'glass-card border-accent/15 text-textSecondary hover:border-accent/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${layer.color} flex items-center justify-center text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-textPrimary group-hover:text-accent transition-colors">
                      {layer.title}
                    </h4>
                    <span className="text-[10px] text-textMuted font-mono">Layer Inspector</span>
                  </div>
                </div>

                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-90 text-accent' : 'text-textMuted'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Column: Dynamic Layer Details Inspector */}
        <div className="md:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-accent/30 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${currentLayer.color} flex items-center justify-center text-white shadow-lg`}>
              <currentLayer.icon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Active Inspection Layer</span>
              <h4 className="text-lg font-bold text-textPrimary">{currentLayer.title}</h4>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-textSecondary leading-relaxed mb-6">
            {currentLayer.description}
          </p>

          <h5 className="text-xs font-bold uppercase tracking-wider text-textMuted mb-3">
            Key Architecture Modules:
          </h5>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentLayer.tech.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-surface-light/40 border border-accent/20 flex items-center gap-2 text-xs font-medium text-textPrimary">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Tech Logo Floating Strip */}
          <div className="mt-6 pt-4 border-t border-accent/15 flex items-center justify-between">
            <span className="text-[10px] font-mono text-textMuted">Engineered with Flutter & Dart</span>
            <div className="flex items-center gap-2">
              <img src={getAssetUrl(portfolioData.techLogos.flutter)} alt="Flutter" className="w-4 h-4 object-contain" />
              <img src={getAssetUrl(portfolioData.techLogos.dart)} alt="Dart" className="w-4 h-4 object-contain" />
              <img src={getAssetUrl(portfolioData.techLogos.firebase)} alt="Firebase" className="w-4 h-4 object-contain" />
              <img src={getAssetUrl(portfolioData.techLogos.hive)} alt="Hive" className="w-4 h-4 object-contain" />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
