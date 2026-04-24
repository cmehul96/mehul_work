import React from 'react';

interface HeroIllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const HeroIllustration: React.FC<HeroIllustrationProps> = ({
  primaryColor = "#4285F4",
  secondaryColor = "#FF4081",
  className = ""
}) => {
  return (
    <svg
      viewBox="0 0 800 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Grid */}
      <rect width="800" height="450" fill="#F8F9FA" />
      <path d="M0 50H800M0 100H800M0 150H800M0 200H800M0 250H800M0 300H800M0 350H800M0 400H800" stroke="#E9ECEF" strokeWidth="1" />
      <path d="M50 0V450M100 0V450M150 0V450M200 0V450M250 0V450M300 0V450M350 0V450M400 0V450M450 0V450M500 0V450M550 0V450M600 0V450M650 0V450M700 0V450M750 0V450" stroke="#E9ECEF" strokeWidth="1" />

      {/* Dashboard Window */}
      <rect x="100" y="80" width="600" height="300" fill="white" stroke="black" strokeWidth="4" />
      <rect x="100" y="80" width="600" height="32" fill="#E9ECEF" stroke="black" strokeWidth="4" />
      <circle cx="120" cy="96" r="6" fill="#FF5F56" stroke="black" strokeWidth="2" />
      <circle cx="140" cy="96" r="6" fill="#FFBD2E" stroke="black" strokeWidth="2" />
      <circle cx="160" cy="96" r="6" fill="#27C93F" stroke="black" strokeWidth="2" />

      {/* Sidebar */}
      <rect x="100" y="112" width="150" height="268" fill="#F8F9FA" stroke="black" strokeWidth="4" />
      <rect x="115" y="130" width="120" height="12" fill={primaryColor} stroke="black" strokeWidth="2" />
      <rect x="115" y="155" width="120" height="12" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="115" y="180" width="120" height="12" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="115" y="205" width="120" height="12" fill="#DEE2E6" stroke="black" strokeWidth="2" />

      {/* Main Content Areas */}
      <rect x="270" y="130" width="200" height="100" fill="white" stroke="black" strokeWidth="4" />
      <path d="M285 210L320 160L360 190L400 145L455 180" stroke={primaryColor} strokeWidth="6" strokeLinecap="square" />

      <rect x="490" y="130" width="190" height="100" fill="white" stroke="black" strokeWidth="4" />
      <rect x="505" y="145" width="160" height="8" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="505" y="165" width="160" height="8" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="505" y="185" width="120" height="8" fill="#DEE2E6" stroke="black" strokeWidth="2" />

      {/* Bottom Large Area */}
      <rect x="270" y="250" width="410" height="110" fill="white" stroke="black" strokeWidth="4" />
      <rect x="285" y="270" width="80" height="70" fill={secondaryColor} stroke="black" strokeWidth="4" />
      <rect x="380" y="270" width="280" height="10" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="380" y="295" width="280" height="10" fill="#DEE2E6" stroke="black" strokeWidth="2" />
      <rect x="380" y="320" width="200" height="10" fill="#DEE2E6" stroke="black" strokeWidth="2" />

      {/* Floating Mascot Head */}
      <rect x="620" y="50" width="100" height="100" fill="white" stroke="black" strokeWidth="4" />
      <rect x="640" y="70" width="20" height="20" fill="black" />
      <rect x="680" y="70" width="20" height="20" fill="black" />
      <rect x="650" y="110" width="40" height="10" fill={primaryColor} />

      {/* Pixel Accents */}
      <rect x="80" y="380" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="2" />
      <rect x="720" y="100" width="30" height="30" fill={secondaryColor} stroke="black" strokeWidth="2" />
    </svg>
  );
};

export default HeroIllustration;
