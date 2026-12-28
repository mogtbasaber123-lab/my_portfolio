import React from 'react';

export const HeroIllustration = ({ className = "w-full max-w-lg h-auto" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 500 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-sm"
      >
        {/* HANGING LAMP OVERHEAD */}
        {/* Wire */}
        <line x1="220" y1="0" x2="220" y2="70" stroke="#18181B" strokeWidth="2.5" />
        {/* Lamp Fixture */}
        <path d="M200 85 C200 70 240 70 240 85 Z" fill="#18181B" />
        <path d="M195 95 Q220 80 245 95 Z" stroke="#18181B" strokeWidth="2" fill="none" />
        <circle cx="220" cy="100" r="6" fill="#FF6B00" />
        {/* Light rays */}
        <line x1="205" y1="110" x2="190" y2="128" stroke="#FF6B00" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="220" y1="112" x2="220" y2="132" stroke="#FF6B00" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="235" y1="110" x2="250" y2="128" stroke="#FF6B00" strokeWidth="2" strokeDasharray="3 3" />

        {/* TOP RIGHT WALL SHELF & PLANTS */}
        <rect x="360" y="80" width="110" height="7" rx="3.5" fill="#18181B" />
        {/* Books on shelf */}
        <rect x="370" y="52" width="12" height="28" rx="2" fill="none" stroke="#18181B" strokeWidth="2" />
        <rect x="384" y="48" width="10" height="32" rx="2" fill="#FF6B00" stroke="#18181B" strokeWidth="2" />
        {/* Plant Pot */}
        <path d="M425 80 L430 58 L455 58 L460 80 Z" fill="none" stroke="#18181B" strokeWidth="2.5" />
        {/* Plant leaves */}
        <path d="M442 58 Q430 40 420 48 Q435 55 442 58 Z" fill="#FF6B00" stroke="#18181B" strokeWidth="1.5" />
        <path d="M442 58 Q450 35 462 42 Q450 52 442 58 Z" fill="#18181B" stroke="#18181B" strokeWidth="1.5" />
        <path d="M442 58 Q440 30 445 22 Q448 38 442 58 Z" fill="#FF6B00" />

        {/* BEANBAG CHAIR */}
        {/* Main Orange Beanbag Shape */}
        <path
          d="M260 170 C360 170 450 220 450 320 C450 400 360 420 280 420 C200 420 180 390 190 330 C200 270 210 170 260 170 Z"
          fill="#FF6B00"
          stroke="#18181B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Beanbag folds & creases */}
        <path d="M210 320 Q260 350 320 330" fill="none" stroke="#18181B" strokeWidth="2.5" />
        <path d="M220 360 Q280 390 360 370" fill="none" stroke="#18181B" strokeWidth="2" />
        <path d="M360 210 Q410 260 430 330" fill="none" stroke="#18181B" strokeWidth="2.5" />

        {/* PERSON / DEVELOPER */}
        {/* Legs & Feet */}
        {/* Right Leg (black pants) */}
        <path d="M270 270 L210 290 L170 360 L220 360 L245 305" fill="#18181B" stroke="#18181B" strokeWidth="2" />
        {/* Left Leg (black pants) */}
        <path d="M285 270 L240 300 L200 375 L250 375 L270 310" fill="#18181B" stroke="#18181B" strokeWidth="2" />
        {/* Shoes (Orange sneakers with white soles) */}
        <path d="M160 360 Q170 350 190 360 L195 370 L155 370 Z" fill="#FF6B00" stroke="#18181B" strokeWidth="2" />
        <rect x="153" y="370" width="44" height="6" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />

        <path d="M190 375 Q200 365 220 375 L225 385 L185 385 Z" fill="#FF6B00" stroke="#18181B" strokeWidth="2" />
        <rect x="183" y="385" width="44" height="6" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />

        {/* Torso (White Shirt) */}
        <path
          d="M310 190 C290 190 270 210 260 260 L315 275 L335 220 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="3"
        />

        {/* Arms */}
        {/* Left arm leaning down holding laptop */}
        <path d="M305 210 L275 250 L295 260 L320 220" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
        {/* Hands */}
        <circle cx="270" cy="252" r="7" fill="#FCE0D1" stroke="#18181B" strokeWidth="2" />

        {/* Head & Face */}
        <circle cx="328" cy="150" r="22" fill="#FCE0D1" stroke="#18181B" strokeWidth="3" />
        {/* Curly Black Hair */}
        <path
          d="M310 145 C305 130 315 120 330 122 C340 120 355 128 350 142 C355 146 352 158 346 155 C345 140 335 135 320 140 Z"
          fill="#18181B"
        />
        {/* Glasses */}
        <rect x="316" y="145" width="11" height="9" rx="2" fill="none" stroke="#18181B" strokeWidth="2" />
        <rect x="330" y="145" width="11" height="9" rx="2" fill="none" stroke="#18181B" strokeWidth="2" />
        <line x1="327" y1="149" x2="330" y2="149" stroke="#18181B" strokeWidth="2" />
        {/* Nose & Smile */}
        <path d="M324 157 Q320 160 325 163" fill="none" stroke="#18181B" strokeWidth="1.5" />
        <path d="M320 166 Q327 172 332 165" fill="none" stroke="#18181B" strokeWidth="2" />

        {/* LAPTOP */}
        {/* Laptop Screen */}
        <path d="M230 200 L285 205 L280 250 L225 245 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
        <circle cx="255" cy="225" r="4" fill="#FF6B00" />
        {/* Laptop Base Keyboard */}
        <path d="M225 245 L280 250 L275 258 L215 252 Z" fill="#18181B" stroke="#18181B" strokeWidth="2" />

        {/* Base shadow ground line */}
        <ellipse cx="290" cy="425" rx="160" ry="8" fill="#18181B" opacity="0.08" />
      </svg>
    </div>
  );
};
