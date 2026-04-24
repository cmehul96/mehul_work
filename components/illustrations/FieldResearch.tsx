import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const FieldResearchIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#10B981',
  secondaryColor = '#3B82F6',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Person with binoculars or camera */}
      <rect x="80" y="80" width="40" height="50" fill={primaryColor} stroke="black" strokeWidth="4" />
      <circle cx="100" cy="65" r="15" fill="white" stroke="black" strokeWidth="4" />

      {/* Magnifying Glass */}
      <circle cx="130" cy="140" r="25" fill="white" stroke="black" strokeWidth="4" />
      <path d="M147 157L170 180" stroke="black" strokeWidth="8" strokeLinecap="round" />

      {/* Scene Elements */}
      <rect x="20" y="140" width="40" height="10" fill="#D1D5DB" stroke="black" strokeWidth="3" />
      <rect x="30" y="130" width="20" height="10" fill="#D1D5DB" stroke="black" strokeWidth="3" />

      <path d="M120 135L140 145L120 155Z" fill={secondaryColor} />

      {/* Observation Lines */}
      <path d="M115 65H160" stroke="black" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M40 65H85" stroke="black" strokeWidth="2" strokeDasharray="4 4" />
    </svg>
  );
};

export default FieldResearchIllustration;
