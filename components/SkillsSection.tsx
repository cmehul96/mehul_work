import React from 'react';
import { Skill } from '../types';
import Section from './Section';
import StyledCard from './PixelCard';
import { Squares2X2Icon, ChartPieIcon, BriefcaseIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { ProjectThemeColors } from '../theme';

interface SkillCategoryProps {
  title: string;
  items: Skill[];
  theme: ProjectThemeColors;
  className?: string;
  icon: any;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, items, theme, className, icon: Icon }) => (
  <StyledCard
    theme={theme}
    className={`flex flex-col h-full p-8 ${className}`}
    elevation="md"
  >
    <div className="flex items-center gap-3 mb-8">
      <div 
        className="w-10 h-10 border-4 border-black flex items-center justify-center bg-white text-black"
        style={{ backgroundColor: theme.primary }}
      >
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-xl font-black uppercase tracking-tighter">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map((skill) => (
        <div
          key={skill.id}
          className="flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest border-2 border-black bg-white hover:bg-black hover:text-white transition-all cursor-default"
        >
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  </StyledCard>
);

interface SkillsSectionProps {
  skills: Skill[];
  theme: ProjectThemeColors;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, theme }) => {
  const categories = {
    discovery: [ "s1", "s2", "s4", "s7", "s8", "s12" ],
    strategy: [ "s3", "s5", "s6", "s9", "s10", "s11" ],
  };

  const getSkillsByNames = (names: string[]) => skills.filter(s => names.includes(s.name));

  return (
    <Section
      id="skills"
      title="Strategic Toolkit"
      style={{ backgroundColor: 'transparent' }} 
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-20 !text-center uppercase"
      className="!py-24 md:!py-40"
      theme={theme}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
        <SkillCategory 
          title="Discovery & Mixed-Methods"
          items={skills.slice(0, 9)}
          theme={theme} 
          icon={ChartPieIcon}
        />
        <SkillCategory 
          title="Analysis & Leadership"
          items={skills.slice(9)}
          theme={theme} 
          icon={BriefcaseIcon}
        />
      </div>
    </Section>
  );
};

export default SkillsSection;
