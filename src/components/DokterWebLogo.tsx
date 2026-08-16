import React from 'react';

interface DokterWebLogoProps {
  className?: string;
  size?: number | string;
  variant?: 'light' | 'dark' | 'blue' | 'yellow';
  showText?: boolean;
}

export const DokterWebLogo: React.FC<DokterWebLogoProps> = ({
  className = 'w-10 h-10',
  variant = 'light',
  showText = true,
}) => {
  const isDark = variant === 'dark';
  const isYellow = variant === 'yellow';

  const strokeColor = isDark ? '#f8fafc' : isYellow ? '#0f172a' : '#0284c7';
  const boxFill = isDark ? '#0f172a' : '#ffffff';
  const letterColor = isDark ? '#38bdf8' : isYellow ? '#0284c7' : '#0284c7';
  const textColor = isDark ? '#f8fafc' : '#0f172a';

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 500 500" 
      className={`shrink-0 select-none ${className}`}
      aria-label="Dokter Web Logo"
    >
      {/* Globe Outer Circle */}
      <circle 
        cx="250" 
        cy="245" 
        r="195" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="16" 
        strokeLinecap="round" 
      />

      {/* Globe Longitude Axis Lines */}
      <line 
        x1="250" 
        y1="50" 
        x2="250" 
        y2="440" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />
      <path 
        d="M 250 50 C 135 110, 135 380, 250 440" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />
      <path 
        d="M 250 50 C 365 110, 365 380, 250 440" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />

      {/* Top Latitude Arc */}
      <path 
        d="M 100 135 C 170 180, 330 180, 400 135" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />

      {/* Mid Equatorial Latitude Lines */}
      <path 
        d="M 55 245 C 130 220, 370 220, 445 245" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />

      {/* Center Badge Rectangle */}
      <rect 
        x="120" 
        y="180" 
        width="260" 
        height="125" 
        rx="22" 
        ry="22" 
        fill={boxFill} 
        stroke={strokeColor} 
        strokeWidth="16" 
      />

      {/* Stylized Hand-drawn "DW" Monogram */}
      {/* D Letter */}
      <path 
        d="M 165 210 C 165 210, 168 275, 168 280 C 172 281, 185 281, 195 278 C 216 270, 222 254, 221 240 C 220 226, 212 214, 192 211 C 178 209, 165 210, 165 210 Z" 
        fill={letterColor}
        fillRule="evenodd"
      />
      {/* D Inner Cutout */}
      <path 
        d="M 180 224 C 190 224, 204 228, 205 242 C 206 254, 195 264, 183 266 C 180 266, 178 266, 178 266 L 178 224 Z" 
        fill={boxFill} 
      />

      {/* W Letter */}
      <path 
        d="M 226 218 C 228 214, 235 214, 237 220 L 253 273 L 269 224 C 271 217, 278 217, 280 223 L 297 274 L 312 222 C 314 216, 322 216, 324 222 C 324 222, 312 278, 308 282 C 304 286, 297 285, 294 278 L 275 233 L 257 279 C 254 285, 247 286, 243 281 C 239 277, 224 222, 224 222 C 223 219, 225 218, 226 218 Z" 
        fill={letterColor} 
      />

      {/* Text "DOKTER WEB" */}
      {showText && (
        <>
          <rect 
            x="75" 
            y="320" 
            width="350" 
            height="44" 
            fill={boxFill} 
            rx="4" 
          />
          <text 
            x="254" 
            y="353" 
            fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" 
            fontWeight="800" 
            fontSize="38" 
            letterSpacing="0.28em" 
            fill={textColor} 
            textAnchor="middle"
          >
            DOKTER WEB
          </text>
        </>
      )}

      {/* Lower Latitude Arc */}
      <path 
        d="M 105 385 C 160 365, 340 365, 395 385" 
        fill="none" 
        stroke={strokeColor} 
        strokeWidth="14" 
        strokeLinecap="round" 
      />
    </svg>
  );
};

