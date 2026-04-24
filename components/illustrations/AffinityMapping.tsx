import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const AffinityMappingIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#FBBF24',
  secondaryColor = '#60A5FA',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Sticky Notes Group 1 */}
      <rect x="30" y="40" width="40" height="40" fill={primaryColor} stroke="black" strokeWidth="3" transform="rotate(-5 50 60)" />
      <rect x="35" y="50" width="25" height="3" fill="black" fillOpacity="0.2" transform="rotate(-5 50 60)" />
      <rect x="35" y="60" width="15" height="3" fill="black" fillOpacity="0.2" transform="rotate(-5 50 60)" />

      <rect x="75" y="45" width="40" height="40" fill={primaryColor} stroke="black" strokeWidth="3" transform="rotate(3 95 65)" />

      {/* Sticky Notes Group 2 */}
      <rect x="40" y="110" width="40" height="40" fill={secondaryColor} stroke="black" strokeWidth="3" transform="rotate(2 60 130)" />

      <rect x="90" y="105" width="40" height="40" fill={secondaryColor} stroke="black" strokeWidth="3" transform="rotate(-4 110 125)" />

      {/* Sticky Notes Group 3 */}
      <rect x="140" y="70" width="40" height="40" fill="#F472B6" stroke="black" strokeWidth="3" transform="rotate(8 160 90)" />

      {/* Connection Arrows */}
      <path d="M70 60C100 60 130 70 140 80" stroke="black" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M80 130C110 130 130 110 140 100" stroke="black" strokeWidth="2" strokeDasharray="4 4" />

      {/* Label */}
      <rect x="80" y="15" width="40" height="12" fill="white" stroke="black" strokeWidth="2" />
      <rect x="85" y="20" width="30" height="3" fill="black" />
    </svg>
  );
};

export default AffinityMappingIllustration;
