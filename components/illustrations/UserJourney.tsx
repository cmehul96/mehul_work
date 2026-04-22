import React from 'react';

const UserJourneyIllustration: React.FC = () => {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="200" height="200" fill="#F8F9FA" />

      {/* Journey Path */}
      <path d="M20 100H60V60H100V140H140V100H180" stroke="black" strokeWidth="8" strokeDasharray="12 12" />

      {/* Touchpoints */}
      <rect x="10" y="90" width="20" height="20" fill="#4285F4" stroke="black" strokeWidth="4" />
      <rect x="50" y="50" width="20" height="20" fill="#FF4081" stroke="black" strokeWidth="4" />
      <rect x="90" y="130" width="20" height="20" fill="#4285F4" stroke="black" strokeWidth="4" />
      <rect x="130" y="90" width="20" height="20" fill="#FF4081" stroke="black" strokeWidth="4" />
      <rect x="170" y="90" width="20" height="20" fill="#4285F4" stroke="black" strokeWidth="4" />

      {/* Persona Icon */}
      <rect x="55" y="140" width="30" height="30" fill="white" stroke="black" strokeWidth="4" />
      <rect x="65" y="150" width="10" height="10" fill="black" />
    </svg>
  );
};

export default UserJourneyIllustration;
