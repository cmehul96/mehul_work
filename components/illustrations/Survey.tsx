import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const SurveyIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#4285F4',
  secondaryColor = '#34A853',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Clipboard */}
      <rect x="50" y="30" width="100" height="140" fill="white" stroke="black" strokeWidth="4" />
      <rect x="80" y="20" width="40" height="20" fill="#D1D5DB" stroke="black" strokeWidth="4" />

      {/* Survey Lines */}
      <rect x="65" y="60" width="70" height="6" fill="#E5E7EB" />
      <rect x="65" y="80" width="15" height="15" fill="white" stroke="black" strokeWidth="3" />
      <rect x="90" y="85" width="45" height="4" fill="#9CA3AF" />

      <rect x="65" y="110" width="70" height="6" fill="#E5E7EB" />
      <rect x="65" y="130" width="15" height="15" fill="white" stroke="black" strokeWidth="3" />
      <rect x="90" y="135" width="45" height="4" fill="#9CA3AF" />

      {/* Checkmarks */}
      <path d="M68 87L72 91L77 84" stroke={primaryColor} strokeWidth="3" fill="none" />
      <path d="M68 137L72 141L77 134" stroke={secondaryColor} strokeWidth="3" fill="none" />

      {/* Pen */}
      <rect x="160" y="100" width="10" height="60" fill={primaryColor} stroke="black" strokeWidth="3" />
      <path d="M160 160L165 175L170 160H160Z" fill="black" />
    </svg>
  );
};

export default SurveyIllustration;
