import React from 'react';

interface Props {
  primaryColor?: string;
  className?: string;
}

const FlipkartPayments: React.FC<Props> = ({ primaryColor = "#2563EB", className = "" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#EFF6FF" />

      {/* Credit Card Pixel Form */}
      <rect x="30" y="60" width="140" height="80" fill={primaryColor} stroke="black" strokeWidth="4" />
      <rect x="45" y="75" width="30" height="20" fill="white" stroke="black" strokeWidth="2" opacity="0.8" />

      {/* Magnetic Stripe */}
      <rect x="30" y="90" width="140" height="15" fill="black" />

      {/* Data Points */}
      <rect x="50" y="150" width="10" height="10" fill={primaryColor} stroke="black" strokeWidth="1" />
      <rect x="80" y="150" width="10" height="15" fill={primaryColor} stroke="black" strokeWidth="1" />
      <rect x="110" y="150" width="10" height="25" fill={primaryColor} stroke="black" strokeWidth="1" />
      <rect x="140" y="150" width="10" height="10" fill={primaryColor} stroke="black" strokeWidth="1" />

      {/* Sparkles of Trust */}
      <rect x="160" y="40" width="8" height="8" fill={primaryColor} />
      <rect x="175" y="55" width="5" height="5" fill={primaryColor} />
    </svg>
  );
};

export default FlipkartPayments;
