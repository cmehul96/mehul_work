import React from 'react';

interface Props {
  primaryColor?: string;
  className?: string;
}

const IndihoodMap: React.FC<Props> = ({ primaryColor = "#854D0E", className = "" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#FDFCFB" />
      {/* Pixel Grid Layout */}
      <rect x="20" y="20" width="160" height="160" fill="white" stroke="black" strokeWidth="4" />

      {/* "Map" Pixels */}
      <rect x="40" y="40" width="20" height="20" fill={primaryColor} opacity="0.3" stroke="black" strokeWidth="2" />
      <rect x="60" y="40" width="20" height="20" fill={primaryColor} opacity="0.5" stroke="black" strokeWidth="2" />
      <rect x="40" y="60" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="2" />

      <rect x="100" y="100" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="2" />
      <rect x="120" y="100" width="20" height="20" fill={primaryColor} opacity="0.6" stroke="black" strokeWidth="2" />
      <rect x="100" y="120" width="20" height="20" fill={primaryColor} opacity="0.4" stroke="black" strokeWidth="2" />

      <rect x="140" y="140" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="2" />

      {/* Route Pixels */}
      <rect x="60" y="60" width="10" height="10" fill="black" />
      <rect x="70" y="70" width="10" height="10" fill="black" />
      <rect x="80" y="80" width="10" height="10" fill="black" />
      <rect x="90" y="90" width="10" height="10" fill="black" />

      {/* Agent Marker */}
      <rect x="35" y="35" width="15" height="15" fill="black" />
      <rect x="35" y="50" width="15" height="5" fill="black" />
    </svg>
  );
};

export default IndihoodMap;
