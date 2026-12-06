import React, { useState } from 'react';
import { Smartphone, ShoppingBag, Home, RefreshCw, Moon, Sun, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const FlutterPhoneSimulator = () => {
  const [activeApp, setActiveApp] = useState('aura'); // 'aura' | 'darak'
  const [cartCount, setCartCount] = useState(1);
  const [phoneTheme, setPhoneTheme] = useState('dark'); // 'dark' | 'light'
  const [blocState, setBlocState] = useState('LoadedState');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const triggerBlocReload = () => {
    setBlocState('LoadingState...');
    setTimeout(() => {
      setBlocState('LoadedState');
    }, 600);
  };

  return (
    <div className="w-full max-w-md mx-auto my-8 font-sans">
      {/* Smartphone Device Wrapper */}
      <div className="relative mx-auto border-[10px] border-surface-light rounded-[45px] shadow-2xl overflow-hidden bg-background border-opacity-90 shadow-accent/20">

        {/* Dynamic Notch / Island */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-32 bg-surface-light rounded-b-2xl z-30 flex items-center justify-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-black/60 border border-white/20" />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80" />
        </div>

        {/* Screen Top Status Bar */}
        <div className={`pt-6 px-6 pb-2 text-[10px] flex items-center justify-between font-mono z-20 relative ${
          phoneTheme === 'dark' ? 'bg-surface text-textSecondary' : 'bg-slate-100 text-slate-700'
        }`}>
          <span className="font-semibold">9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-semibold">Flutter 3.x</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
        </div>

        {/* Screen Controls Header (App Switcher & Theme Toggle) */}
        <div className={`px-4 py-2 flex items-center justify-between border-b ${
          phoneTheme === 'dark' ? 'bg-surface/90 border-accent/20 text-textPrimary' : 'bg-white border-slate-200 text-slate-800'
        }`}>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => { setActiveApp('aura'); triggerBlocReload(); }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all ${
                activeApp === 'aura'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-sm'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Aura App</span>
            </button>

            <button
              onClick={() => { setActiveApp('darak'); triggerBlocReload(); }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all ${
                activeApp === 'darak'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-sm'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Home className="w-3 h-3" />
              <span>Darak App</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPhoneTheme(phoneTheme === 'dark' ? 'light' : 'dark')}
              className="p-1 rounded-lg hover:bg-accent/20 text-accent transition-colors"
              title="Toggle Flutter App Theme"
            >
              {phoneTheme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={triggerBlocReload}
              className="p-1 rounded-lg hover:bg-accent/20 text-accent transition-colors"
              title="Trigger BLoC Re-fetch"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${blocState.includes('Loading') ? 'animate-spin text-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* BLoC State Indicator Strip */}
        <div className="px-4 py-1 bg-surface-light/40 text-[10px] font-mono flex items-center justify-between text-textMuted border-b border-accent/10">
          <span className="flex items-center gap-1">
            <Layers className="w-3 h-3 text-secondary" />
            <span>State: <strong className={blocState.includes('Loading') ? 'text-amber-400' : 'text-emerald-400'}>{blocState}</strong></span>
          </span>
          <span className="text-[9px] text-accent">Clean Arch BLoC</span>
        </div>

        {/* Simulated Flutter App Screen Body */}
        <div className={`p-4 min-h-[300px] max-h-[320px] overflow-y-auto transition-colors ${
          phoneTheme === 'dark' ? 'bg-background text-textPrimary' : 'bg-slate-50 text-slate-900'
        }`}>

          {blocState.includes('Loading') ? (
            <div className="h-48 flex flex-col items-center justify-center space-y-3">
              <RefreshCw className="w-8 h-8 text-secondary animate-spin" />
              <span className="text-xs font-mono text-textMuted">Executing Cubit.fetchData()...</span>
            </div>
          ) : activeApp === 'aura' ? (
            /* Aura Perfume Store Live Screen */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Aura Fragrance</h4>
                  <p className="text-[10px] text-textMuted">Sleek Mobile E-Commerce</p>
                </div>
                <div className="relative px-2.5 py-1 rounded-xl bg-primary/20 text-accent text-xs font-bold flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{cartCount}</span>
                </div>
              </div>

              {/* Product Card */}
              <div className={`p-3 rounded-2xl border ${
                phoneTheme === 'dark' ? 'bg-surface/80 border-accent/20' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="h-24 w-full rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-2 relative overflow-hidden">
                  <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
                  <span className="absolute bottom-1 right-2 text-[9px] font-mono bg-black/40 px-1.5 py-0.5 rounded text-white">$120.00</span>
                </div>
                <h5 className="text-xs font-bold">Royal Amber Perfume</h5>
                <p className="text-[10px] text-textMuted line-clamp-1">Luxury Eau de Parfum (100ml)</p>

                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> In Stock
                  </span>
                  <button
                    onClick={() => setCartCount(cartCount + 1)}
                    className="px-3 py-1 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-semibold hover:opacity-90 active:scale-95 transition-all"
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Darak Real Estate Live Screen */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold">Darak Real Estate</h4>
                  <p className="text-[10px] text-textMuted">Property Browsing Engine</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-400">Firebase Firestore</span>
              </div>

              {/* Property Card */}
              <div className={`p-3 rounded-2xl border ${
                phoneTheme === 'dark' ? 'bg-surface/80 border-accent/20' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="h-24 w-full rounded-xl bg-gradient-to-br from-secondary/30 to-accent-purple/30 flex items-center justify-center mb-2 relative overflow-hidden">
                  <Home className="w-8 h-8 text-accent animate-bounce-slow" />
                  <span className="absolute bottom-1 right-2 text-[9px] font-mono bg-black/40 px-1.5 py-0.5 rounded text-white">$250,000</span>
                </div>
                <h5 className="text-xs font-bold">Modern Sunset Villa</h5>
                <p className="text-[10px] text-textMuted">4 Beds • 3 Baths • 2,400 sqft</p>

                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[10px] text-accent font-mono">Khartoum, Sudan</span>
                  <button
                    onClick={() => alert("Inquiry sent to property owner via Flutter Darak App!")}
                    className="px-3 py-1 rounded-lg bg-accent text-background font-bold text-[10px] hover:opacity-90 active:scale-95 transition-all"
                  >
                    Contact Owner
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Home Bar Indicator */}
        <div className={`py-2 text-center text-[10px] font-mono border-t ${
          phoneTheme === 'dark' ? 'bg-surface border-accent/10 text-textMuted' : 'bg-white border-slate-200 text-slate-500'
        }`}>
          <div className="w-24 h-1 bg-accent/40 rounded-full mx-auto mb-1" />
          <span>Interactive Flutter Demo Canvas</span>
        </div>

      </div>
    </div>
  );
};
