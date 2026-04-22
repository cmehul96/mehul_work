import React from 'react';

const UserInterviewIllustration: React.FC = () => {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Background Grid */}
      <rect width="200" height="200" fill="#F8F9FA" />
      <path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200" stroke="#000000" strokeOpacity="0.05" strokeWidth="2" />

      {/* Interviewer (Left) */}
      <rect x="20" y="60" width="40" height="40" fill="#4285F4" stroke="black" strokeWidth="4" />
      <rect x="30" y="70" width="8" height="8" fill="white" />
      <rect x="42" y="70" width="8" height="8" fill="white" />

      {/* User (Right) */}
      <rect x="140" y="60" width="40" height="40" fill="#FF4081" stroke="black" strokeWidth="4" />
      <rect x="150" y="70" width="8" height="8" fill="white" />
      <rect x="162" y="70" width="8" height="8" fill="white" />

      {/* Speech Bubbles */}
      <rect x="70" y="40" width="60" height="30" fill="white" stroke="black" strokeWidth="4" />
      <path d="M70 70L60 80L70 75V70Z" fill="black" />
      <rect x="75" y="48" width="40" height="4" fill="#4285F4" />
      <rect x="75" y="56" width="30" height="4" fill="#4285F4" />

      {/* Response */}
      <rect x="70" y="90" width="60" height="30" fill="white" stroke="black" strokeWidth="4" />
      <path d="M130 120L140 130L130 125V120Z" fill="black" />
      <rect x="75" y="98" width="40" height="4" fill="#FF4081" />
      <rect x="75" y="106" width="30" height="4" fill="#FF4081" />

      {/* Mic Icon */}
      <rect x="90" y="140" width="20" height="30" rx="10" fill="black" />
      <rect x="85" y="160" width="30" height="4" fill="black" />
      <rect x="98" y="164" width="4" height="10" fill="black" />
    </svg>
  );
};

export default UserInterviewIllustration;
