import React from 'react';
import { ProjectThemeColors } from '../theme'; // Import theme type for title color

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
  theme?: ProjectThemeColors; // Optional theme prop for title color
}

const Section: React.FC<SectionProps> = ({ id, title, children, className, titleClassName, containerClassName, style, theme }) => {
  const titleColor = theme ? theme.headingColor : '#111827'; // Default to dark grey if no theme provided

  return (
    <section id={id} className={`py-16 md:py-24 ${className || ''}`} style={style}>
      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName || ''}`}>
        <h2 
          className={`text-4xl md:text-5xl font-extrabold text-center mb-14 md:mb-16 tracking-tighter ${titleClassName || ''}`}
          style={{ color: titleColor }}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
};

export default Section;