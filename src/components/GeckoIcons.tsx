import React from 'react';

interface IconProps {
  className?: string;
}

export const GeckoLogoIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Stylized friendly gecko silhouette in gold */}
    <path
      d="M27.5 8.5C29.4 9.2 30.6 11.1 29.8 13.1C29.1 14.8 27.3 15.6 25.5 15.8C24.2 17.5 23.6 19.6 23.8 21.8C24.1 24.7 22.9 27.4 20.5 29.1C18.3 30.7 15.5 31.3 13.2 32.8C11.7 33.8 11.4 35.6 12.6 36.6C13.8 37.5 15.8 36.7 16.4 35.1"
      stroke="#F4D35E"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Gecko head & eye */}
    <circle cx="26.8" cy="11.8" r="3.4" fill="#F4D35E" />
    <circle cx="27.8" cy="11.2" r="1.1" fill="#0B6E4F" />
    {/* Gecko body */}
    <path
      d="M24.8 14.5C22.3 16.7 20.5 19.8 20.8 23.2C21.1 26.2 19.1 28.9 16.5 30.2"
      stroke="#F4D35E"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    {/* Front & back legs */}
    <path
      d="M22.2 16.5L17.5 14.2M17.5 14.2L15.4 12.6M17.5 14.2L14.8 15.2M17.5 14.2L16.5 16.8"
      stroke="#F4D35E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24.2 18.2L29.1 18.8M29.1 18.8L31.4 17.4M29.1 18.8L31.8 19.6M29.1 18.8L30.2 21.3"
      stroke="#F4D35E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.2 25.4L15.6 24.4M15.6 24.4L13.4 23.0M15.6 24.4L12.9 25.4M15.6 24.4L14.7 27.1"
      stroke="#F4D35E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21.8 25.8L26.5 27.6M26.5 27.6L28.9 26.7M26.5 27.6L29.1 28.9M26.5 27.6L27.1 30.3"
      stroke="#F4D35E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GeckoWatermark: React.FC = () => (
  <div
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.08]"
    aria-hidden="true"
  >
    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern
          id="gecko-line-art-pattern"
          width="220"
          height="220"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-18)"
        >
          {/* Gecko line-art silhouette 1 */}
          <g transform="translate(24, 24)" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M44 14 C50 14, 54 19, 52 25 C50 30, 44 31, 41 34 C35 40, 34 50, 36 59 C38 68, 34 78, 25 84 C17 89, 10 93, 9 101 C8 107, 14 111, 20 107" />
            <ellipse cx="46" cy="21" rx="6" ry="7.5" transform="rotate(22 46 21)" />
            <circle cx="48.5" cy="19" r="1.4" />
            <path d="M40 36 L29 31 M29 31 L24 26 M29 31 L23 33 M29 31 L27 37" />
            <path d="M43 41 L55 43 M55 43 L61 39 M55 43 L62 45 M55 43 L58 50" />
            <path d="M35 61 L23 58 M23 58 L18 54 M23 58 L17 60 M23 58 L20 65" />
            <path d="M38 64 L50 69 M50 69 L56 67 M50 69 L56 73 M50 69 L51 76" />
          </g>
          {/* Gecko line-art silhouette 2 offset */}
          <g transform="translate(132, 118) scale(0.82) rotate(32)" fill="none" stroke="#F4D35E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M44 14 C50 14, 54 19, 52 25 C50 30, 44 31, 41 34 C35 40, 34 50, 36 59 C38 68, 34 78, 25 84 C17 89, 10 93, 9 101 C8 107, 14 111, 20 107" />
            <ellipse cx="46" cy="21" rx="6" ry="7.5" transform="rotate(22 46 21)" />
            <path d="M40 36 L29 31 M29 31 L24 26 M29 31 L23 33 M29 31 L27 37" />
            <path d="M43 41 L55 43 M55 43 L61 39 M55 43 L62 45 M55 43 L58 50" />
            <path d="M35 61 L23 58 M23 58 L18 54 M23 58 L17 60 M23 58 L20 65" />
            <path d="M38 64 L50 69 M50 69 L56 67 M50 69 L56 73 M50 69 L51 76" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gecko-line-art-pattern)" />
    </svg>
  </div>
);

const GeckoPawPrint: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Palm pad */}
    <ellipse cx="14" cy="18" rx="4.2" ry="3.4" />
    {/* 5 gecko toes with adhesive pads */}
    <path d="M7.5 14.5 L5.2 11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="4.8" cy="10.5" r="1.6" />
    <path d="M10.2 13 L8.8 8.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="8.5" cy="7.8" r="1.7" />
    <path d="M14 12.6 L14 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="14" cy="6.8" r="1.7" />
    <path d="M17.8 13 L19.4 8.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="19.7" cy="7.8" r="1.7" />
    <path d="M20.5 14.8 L22.8 11.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="23.2" cy="10.9" r="1.6" />
  </svg>
);

interface GeckoPawDividerProps {
  className?: string;
}

export const GeckoPawDivider: React.FC<GeckoPawDividerProps> = ({ className = '' }) => (
  <div
    className={`relative flex items-center justify-center py-6 ${className}`}
    aria-hidden="true"
  >
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F4D35E]/20 to-[#F4D35E]/30" />
    <div className="mx-5 flex items-center gap-4 text-[#F4D35E]/25">
      <GeckoPawPrint className="w-4 h-4 -rotate-12" />
      <GeckoPawPrint className="w-4 h-4 rotate-12 translate-y-1" />
      <GeckoPawPrint className="w-4 h-4 -rotate-6" />
      <GeckoPawPrint className="w-4 h-4 rotate-15 translate-y-1" />
    </div>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#F4D35E]/20 to-[#F4D35E]/30" />
  </div>
);

interface EnvelopeFlapProps {
  className?: string;
}

export const EnvelopeFlapIllustration: React.FC<EnvelopeFlapProps> = ({ className = 'w-full' }) => (
  <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 560 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block"
      preserveAspectRatio="none"
    >
      {/* Inner recessed red pocket shadow */}
      <rect width="560" height="128" fill="#A93226" />
      {/* Subtle festive lattice pattern inside flap */}
      <path
        d="M0 18 L560 18 M0 36 L560 36"
        stroke="#F4D35E"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
      {/* Main curved red envelope flap */}
      <path
        d="M0 0 H560 V38 C460 108 355 118 280 118 C205 118 100 108 0 38 V0 Z"
        fill="#D14031"
      />
      {/* Gold scalloped/curved flap trim */}
      <path
        d="M0 38 C100 108 205 118 280 118 C355 118 460 108 560 38"
        stroke="#F4D35E"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M0 30 C100 98 205 108 280 108 C355 108 460 98 560 30"
        stroke="#F4D35E"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeDasharray="5 5"
      />
      {/* Gold circular wax seal / clasp in center */}
      <circle cx="280" cy="90" r="28" fill="#F4D35E" />
      <circle cx="280" cy="90" r="23" stroke="#9B2C21" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="280" cy="90" r="19" fill="#F8DE7E" />
      {/* Mini gecko emblem stamped on the gold seal */}
      <g transform="translate(267, 77) scale(0.65)" stroke="#9B2C21" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M27.5 8.5C29.4 9.2 30.6 11.1 29.8 13.1C29.1 14.8 27.3 15.6 25.5 15.8C24.2 17.5 23.6 19.6 23.8 21.8C24.1 24.7 22.9 27.4 20.5 29.1C18.3 30.7 15.5 31.3 13.2 32.8C11.7 33.8 11.4 35.6 12.6 36.6" />
        <circle cx="26.8" cy="11.8" r="2.6" fill="#9B2C21" />
        <path d="M22.2 16.5L17.5 14.2M24.2 18.2L29.1 18.8M20.2 25.4L15.6 24.4M21.8 25.8L26.5 27.6" />
      </g>
    </svg>
  </div>
);
