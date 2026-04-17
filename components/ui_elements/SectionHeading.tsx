
import React from 'react';
import { ProjectThemeColors } from '../../theme';

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  theme: ProjectThemeColors; // Make theme mandatory
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ children, className, theme }) => (
  <h2 
    className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-5 md:mb-6 tracking-tight ${className || ''}`} 
    // This component will be used with pageContextTheme or with original theme.
    // If used with pageContextTheme, theme.glassHeadingColor is mapped to theme.headingColor.
    // If used on a glass card (original theme), theme.glassHeadingColor is the correct glass heading color.
    style={{ color: theme.glassHeadingColor }} 
  >
    {children}
  </h2>
);

export default SectionHeading;
