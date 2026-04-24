import React from 'react';

interface Props {
  primaryColor?: string;
  className?: string;
}

const UberPoolIllustration: React.FC<Props> = ({ primaryColor = "#1F2937", className = "" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#F9FAFB" />

      {/* Car Chassis Pixels */}
      <rect x="50" y="80" width="100" height="40" fill={primaryColor} stroke="black" strokeWidth="4" />
      <rect x="70" y="60" width="60" height="20" fill={primaryColor} stroke="black" strokeWidth="4" />

      {/* Windows */}
      <rect x="75" y="65" width="20" height="10" fill="white" stroke="black" strokeWidth="2" />
      <rect x="105" y="65" width="20" height="10" fill="white" stroke="black" strokeWidth="2" />

      {/* Wheels */}
      <rect x="60" y="120" width="20" height="10" fill="black" />
      <rect x="120" y="120" width="20" height="10" fill="black" />

      {/* User Pixels (Multiple users for Pool) */}
      <rect x="30" y="90" width="10" height="10" fill="#9CA3AF" stroke="black" strokeWidth="1" />
      <rect x="160" y="90" width="10" height="10" fill="#9CA3AF" stroke="black" strokeWidth="1" />
      <rect x="95" y="140" width="10" height="10" fill="#9CA3AF" stroke="black" strokeWidth="1" />

      {/* Time/Efficiency Grid */}
      <rect x="20" y="20" width="10" height="10" fill={primaryColor} opacity="0.1" />
      <rect x="40" y="20" width="10" height="10" fill={primaryColor} opacity="0.2" />
      <rect x="150" y="150" width="10" height="10" fill={primaryColor} opacity="0.1" />
    </svg>
  );
};

export default UberPoolIllustration;
