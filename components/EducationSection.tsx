
import React from 'react';
import { EducationInfo } from '../types';
import Section from './Section';
import StyledCard from './PixelCard';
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
      style={{ backgroundColor: 'transparent' }}
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-20 !text-center uppercase"
      className="!py-24 md:!py-40"
      theme={theme} 
    >
      <div className="max-w-2xl mx-auto">
        <StyledCard 
            theme={theme} 
            className="text-center p-12"
            elevation="xl"
        >
          <h3 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter uppercase">{education.degree}</h3>
          <p className="text-xl md:text-2xl font-bold mb-4 bg-black text-white py-2 px-4 inline-block">{education.institution}</p>
          <div className="flex flex-col gap-2 mt-4">
            <p className="text-lg font-black uppercase tracking-widest text-[#4285F4]">CGPA: {education.cgpa}</p>
            <p className="text-sm font-black uppercase tracking-widest opacity-60">{education.duration}</p>
          </div>
        </StyledCard>
      </div>
    </Section>
  );
};

export default EducationSection;
