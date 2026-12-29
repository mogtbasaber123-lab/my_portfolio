import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/getAssetUrl';
import { Image } from 'lucide-react';

export const AboutIllustration = ({ className = "w-full max-w-md h-auto" }) => {
  const [imgError, setImgError] = useState(false);
  const gifSrc = getAssetUrl(portfolioData.aboutGifUrl);

  if (gifSrc && !imgError) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-3xl ${className}`}>
        <img
          src={gifSrc}
          alt="Team collaborating on a web design"
          onError={() => setImgError(true)}
          className="w-full h-auto max-h-[380px] object-contain scale-110 drop-shadow-md mix-blend-multiply"
        />
      </div>
    );
  }

  // Placeholder Frame when GIF is empty or not yet placed in public/assets/images/
  return (
    <div className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-accent/40 rounded-3xl bg-surface-light/40 text-center ${className}`}>
      <div className="w-16 h-16 rounded-2xl bg-accent-light text-accent flex items-center justify-center mb-4 shadow-soft">
        <Image className="w-8 h-8" />
      </div>
      <h4 className="text-sm font-extrabold text-textPrimary mb-1">
        مكان صورة الـ GIF لقسم (About Me)
      </h4>
      <p className="text-xs text-textSecondary max-w-xs leading-relaxed mb-3">
        ضع ملف الـ GIF الخاص بك بالمسار التالي:
      </p>
      <code className="text-[11px] font-mono px-3 py-1.5 rounded-xl bg-surface border border-borderLight text-accent font-bold">
        public/assets/images/about.gif
      </code>
    </div>
  );
};
