import React from 'react';

interface IllustrationProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
}

const PrototypingIllustration: React.FC<IllustrationProps> = ({
  primaryColor = '#4285F4',
  secondaryColor = '#FF4081',
  className = "w-full h-full"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="black" strokeOpacity="0.05" strokeWidth="2" />

      {/* Browser/App Window */}
      <rect x="30" y="40" width="140" height="120" fill="white" stroke="black" strokeWidth="4" />
      <rect x="30" y="40" width="140" height="20" fill="#E5E7EB" stroke="black" strokeWidth="4" />
      <circle cx="42" cy="50" r="4" fill="#FF5F56" />
      <circle cx="54" cy="50" r="4" fill="#FFBD2E" />
      <circle cx="66" cy="50" r="4" fill="#27C93F" />

      {/* Wireframe Elements */}
      <rect x="45" y="75" width="50" height="30" fill="none" stroke="#D1D5DB" strokeWidth="2" />
      <path d="M45 75L95 105M95 75L45 105" stroke="#D1D5DB" strokeWidth="2" />

      <rect x="105" y="75" width="50" height="6" fill="#E5E7EB" />
      <rect x="105" y="85" width="50" height="6" fill="#E5E7EB" />
      <rect x="105" y="95" width="30" height="6" fill="#E5E7EB" />

      {/* Cursor */}
      <path d="M120 130L120 160L130 150L145 165L155 155L140 140L150 130H120Z" fill={primaryColor} stroke="black" strokeWidth="3" />

      {/* Component Node */}
      <rect x="50" y="120" width="40" height="25" fill={secondaryColor} stroke="black" strokeWidth="3" opacity="0.8" />
      <text x="55" y="137" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">UI</text>
    </svg>
  );
};

export default PrototypingIllustration;
