
import React from 'react';
import { EducationInfo } from '../types';
import Section from './Section';
import StyledCard from './GlassCard';
import { ProjectThemeColors } from '../theme';

interface EducationSectionProps {
  education: EducationInfo;
  theme: ProjectThemeColors;
}

const EducationSection: React.FC<EducationSectionProps> = ({ education, theme }) => {
  return (
    <Section 
      id="education" 
      title="Education" 
      style={{ backgroundColor: 'transparent', color: theme.onBackground }} // Section background transparent
      titleClassName={`!text-4xl md:!text-5xl !font-extrabold !tracking-tighter !mb-16 md:!mb-20`}
      className="!py-20 md:!py-32"
      theme={theme} 
    >
      <div className="max-w-2xl mx-auto">
        <StyledCard 
            theme={theme} 
            className="text-center p-6 md:p-8" 
            elevation="lg"
            // No explicit boxShadow needed here as StyledCard handles it
        >
          <h3 className="text-2xl md:text-3xl font-semibold mb-2 tracking-tight" style={{ color: theme.glassHeadingColor }}>{education.degree}</h3>
          <p className="text-xl md:text-2xl mb-1.5" style={{ color: theme.glassTextSecondary }}>{education.institution}</p>
          <p className="text-md md:text-lg mb-2" style={{ color: theme.glassTextPrimary }}>CGPA: {education.cgpa}</p>
          <p className="text-sm md:text-base" style={{ color: theme.glassTextMuted }}>{education.duration}</p>
        </StyledCard>
      </div>
    </Section>
  );
};

export default EducationSection;
