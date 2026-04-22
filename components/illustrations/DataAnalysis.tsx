import React from 'react';

const DataAnalysisIllustration: React.FC = () => {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height="200" fill="#F8F9FA" />

      {/* Bars */}
      <rect x="30" y="140" width="20" height="30" fill="#4285F4" stroke="black" strokeWidth="4" />
      <rect x="60" y="110" width="20" height="60" fill="#FF4081" stroke="black" strokeWidth="4" />
      <rect x="90" y="80" width="20" height="90" fill="#4285F4" stroke="black" strokeWidth="4" />
      <rect x="120" y="130" width="20" height="40" fill="#FF4081" stroke="black" strokeWidth="4" />
      <rect x="150" y="100" width="20" height="70" fill="#4285F4" stroke="black" strokeWidth="4" />

      {/* Trend Line */}
      <path d="M30 130L60 100L90 70L120 120L150 90" stroke="black" strokeWidth="6" strokeLinecap="square" />
      <rect x="27" y="127" width="6" height="6" fill="white" stroke="black" strokeWidth="2" />
      <rect x="57" y="97" width="6" height="6" fill="white" stroke="black" strokeWidth="2" />
      <rect x="87" y="67" width="6" height="6" fill="white" stroke="black" strokeWidth="2" />
      <rect x="117" y="117" width="6" height="6" fill="white" stroke="black" strokeWidth="2" />
      <rect x="147" y="87" width="6" height="6" fill="white" stroke="black" strokeWidth="2" />

      {/* Magnifying Glass */}
      <circle cx="150" cy="50" r="20" fill="white" stroke="black" strokeWidth="4" />
      <line x1="164" y1="64" x2="180" y2="80" stroke="black" strokeWidth="8" strokeLinecap="square" />
      <rect x="145" y="45" width="10" height="10" fill="#4285F4" />
    </svg>
  );
};

export default DataAnalysisIllustration;
