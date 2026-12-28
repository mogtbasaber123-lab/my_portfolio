import React from 'react';

export const AboutIllustration = ({ className = "w-full max-w-md h-auto" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 450 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-sm"
      >
        {/* ARCH WINDOW IN BACKGROUND */}
        <path
          d="M80 320 L80 140 C80 60 200 60 200 140 L200 320 Z"
          fill="none"
          stroke="#18181B"
          strokeWidth="2.5"
        />
        {/* Window Pane Grid */}
        <line x1="80" y1="160" x2="200" y2="160" stroke="#18181B" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="140" y1="90" x2="140" y2="320" stroke="#18181B" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Cloud outside window */}
        <path
          d="M100 130 Q110 115 125 120 Q135 110 150 120 Q160 125 155 135 Z"
          fill="none"
          stroke="#18181B"
          strokeWidth="1.5"
        />

        {/* DESK SURFACE */}
        <line x1="50" y1="320" x2="400" y2="320" stroke="#18181B" strokeWidth="3" />

        {/* STACK OF BOOKS ON DESK */}
        <rect x="300" y="300" width="70" height="20" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
        <rect x="305" y="280" width="60" height="20" rx="3" fill="#FF6B00" stroke="#18181B" strokeWidth="2" />
        <rect x="310" y="262" width="50" height="18" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />

        {/* COFFEE MUG WITH STEAM */}
        <rect x="250" y="285" width="22" height="35" rx="4" fill="#FF6B00" stroke="#18181B" strokeWidth="2" />
        {/* Mug Handle */}
        <path d="M272 292 Q282 300 272 310" fill="none" stroke="#18181B" strokeWidth="2" />
        {/* Steam */}
        <path d="M256 278 Q252 270 258 262" fill="none" stroke="#FF6B00" strokeWidth="2" />
        <path d="M264 278 Q268 270 262 262" fill="none" stroke="#FF6B00" strokeWidth="2" />

        {/* PERSON AT DESK */}
        {/* Body / Shirt */}
        <path
          d="M160 320 L160 240 C160 210 240 210 240 240 L240 320 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Arm holding mug */}
        <path d="M210 240 Q235 260 250 288" fill="none" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />

        {/* Head */}
        <circle cx="210" cy="165" r="28" fill="#FCE0D1" stroke="#18181B" strokeWidth="3" />

        {/* Black Hair */}
        <path
          d="M185 160 C180 135 200 130 220 135 C235 130 242 145 238 160 C230 140 210 140 185 160 Z"
          fill="#18181B"
        />

        {/* Facial features looking sideways */}
        <circle cx="222" cy="162" r="2.5" fill="#18181B" />
        <path d="M228 168 Q234 172 226 175" fill="none" stroke="#18181B" strokeWidth="2" />
        <path d="M220 180 Q228 185 232 178" fill="none" stroke="#18181B" strokeWidth="2" />

        {/* Floor Line & Soft Shadow */}
        <ellipse cx="225" cy="380" rx="170" ry="8" fill="#18181B" opacity="0.06" />
      </svg>
    </div>
  );
};
