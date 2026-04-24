import React from 'react';

interface Props {
  primaryColor?: string;
  className?: string;
}

const InvestingInsights: React.FC<Props> = ({ primaryColor = "#0891B2", className = "" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#ECFEFF" />

      {/* Network of Insights (Pixel Nodes) */}
      <rect x="40" y="40" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="140" y="40" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="90" y="90" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="40" y="140" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="3" />
      <rect x="140" y="140" width="20" height="20" fill={primaryColor} stroke="black" strokeWidth="3" />

      {/* Connections */}
      <rect x="60" y="48" width="80" height="4" fill="black" />
      <rect x="48" y="60" width="4" height="80" fill="black" />
      <rect x="148" y="60" width="4" height="80" fill="black" />
      <rect x="60" y="148" width="80" height="4" fill="black" />

      {/* Central AI Logic Pixel */}
      <rect x="95" y="95" width="10" height="10" fill="white" />

      {/* Currency Accents */}
      <rect x="20" y="170" width="5" height="15" fill={primaryColor} />
      <rect x="175" y="20" width="5" height="15" fill={primaryColor} />
    </svg>
  );
};

export default InvestingInsights;
