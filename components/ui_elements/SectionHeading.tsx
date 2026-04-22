
import React from 'react';
import { ProjectThemeColors } from '../../theme';

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  theme: ProjectThemeColors; // Make theme mandatory
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ children, className, theme }) => (
  <h2 
    className={`text-2xl md:text-3xl lg:text-4xl font-black mb-8 md:mb-10 tracking-tighter uppercase border-l-8 border-black pl-6 ${className || ''}`}
    style={{ color: 'black' }}
  >
    {children}
  </h2>
);

export default SectionHeading;
