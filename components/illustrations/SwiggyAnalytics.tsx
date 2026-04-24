import React from 'react';

interface Props {
  primaryColor?: string;
  className?: string;
}

const SwiggyAnalytics: React.FC<Props> = ({ primaryColor = "#EA580C", className = "" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#FFF7ED" />

      {/* Background Bars */}
      <rect x="40" y="100" width="20" height="60" fill={primaryColor} opacity="0.3" stroke="black" strokeWidth="2" />
      <rect x="70" y="80" width="20" height="80" fill={primaryColor} opacity="0.5" stroke="black" strokeWidth="2" />
      <rect x="100" y="60" width="20" height="100" fill={primaryColor} stroke="black" strokeWidth="2" />
      <rect x="130" y="90" width="20" height="70" fill={primaryColor} opacity="0.7" stroke="black" strokeWidth="2" />

      {/* Analysis Loupe */}
      <rect x="120" y="30" width="40" height="40" fill="white" stroke="black" strokeWidth="4" />
      <rect x="135" y="45" width="10" height="10" fill={primaryColor} />
      <rect x="155" y="65" width="10" height="15" fill="black" transform="rotate(-45 155 65)" />

      {/* Decision Latency Pixels */}
      <rect x="30" y="30" width="15" height="5" fill="black" />
      <rect x="30" y="40" width="10" height="5" fill="black" />
      <rect x="30" y="50" width="20" height="5" fill="black" />
    </svg>
  );
};

export default SwiggyAnalytics;
