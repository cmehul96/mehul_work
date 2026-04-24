import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const PersonaIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#0D9488',
  secondaryColor = '#2563EB',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Profile Card */}
      <rect x="40" y="30" width="120" height="140" fill="white" stroke="black" strokeWidth="4" />

      {/* Avatar */}
      <rect x="55" y="45" width="40" height="40" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="65" y="55" width="8" height="8" fill="white" />
      <rect x="77" y="55" width="8" height="8" fill="white" />

      {/* Name and Title */}
      <rect x="105" y="50" width="45" height="6" fill="black" />
      <rect x="105" y="65" width="30" height="4" fill="#9CA3AF" />

      {/* Bio Lines */}
      <rect x="55" y="100" width="90" height="4" fill="#E5E7EB" />
      <rect x="55" y="110" width="90" height="4" fill="#E5E7EB" />
      <rect x="55" y="120" width="60" height="4" fill="#E5E7EB" />

      {/* Traits/Tags */}
      <rect x="55" y="140" width="30" height="12" fill={secondaryColor} stroke="black" strokeWidth="2" />
      <rect x="95" y="140" width="30" height="12" fill={primaryColor} stroke="black" strokeWidth="2" opacity="0.6" />
    </svg>
  );
};

export default PersonaIllustration;
