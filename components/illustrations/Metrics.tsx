import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const MetricsIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#F97316',
  secondaryColor = '#8B5CF6',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Bar Chart */}
      <rect x="40" y="100" width="20" height="60" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="70" y="60" width="20" height="100" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="100" y="80" width="20" height="80" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="130" y="40" width="20" height="120" fill={primaryColor} stroke="black" strokeWidth="3" />

      {/* X-Axis */}
      <rect x="30" y="160" width="140" height="4" fill="black" />

      {/* Line Graph Overlay */}
      <path d="M40 120L70 80L100 100L130 50" stroke={secondaryColor} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="120" r="4" fill="white" stroke={secondaryColor} strokeWidth="2" />
      <circle cx="70" cy="80" r="4" fill="white" stroke={secondaryColor} strokeWidth="2" />
      <circle cx="100" cy="100" r="4" fill="white" stroke={secondaryColor} strokeWidth="2" />
      <circle cx="130" cy="50" r="4" fill="white" stroke={secondaryColor} strokeWidth="2" />

      {/* Percentage Label */}
      <rect x="140" y="20" width="40" height="20" fill="black" />
      <text x="145" y="34" fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace">98%</text>
    </svg>
  );
};

export default MetricsIllustration;
