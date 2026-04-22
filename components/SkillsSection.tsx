

import React from 'react';
import { Skill } from '../types';
import Section from './Section';
import StyledCard from './PixelCard';
import { Squares2X2IconConst } from '../constants';
import { ProjectThemeColors } from '../theme';

interface SkillCategoryProps {
  title: string;
  items: Skill[];
  theme: ProjectThemeColors;
  className?: string;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, items, theme, className }) => (
  <StyledCard
    theme={theme}
    className={`flex flex-col h-full p-8 ${className}`}
    elevation="md"
  >
    <div className="flex items-center gap-3 mb-8">
      <div 
        className="w-10 h-10 border-4 border-black flex items-center justify-center bg-[#FF4081] text-white"
      >
        <Squares2X2IconConst className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
      </div>
      <h3 className="text-xl font-black uppercase tracking-tighter">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map((skill) => (
        <div
          key={skill.id}
          className="flex items-center gap-2 px-4 py-2 text-sm font-black uppercase tracking-widest border-2 border-black bg-white hover:bg-black hover:text-white transition-all cursor-default"
        >
          {skill.icon && <skill.icon className="w-4 h-4" />}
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
    research: [ "s3", "s6", "s13", "s7", "s4", "s2" ], // IDI, Shadowing, Ethno, Diary, Focus, Usability
    strategy: [ "s1", "s9", "s10", "s11", "s17" ], // Data, Quant, SQL, Roadmap, Survey
    ideation: [ "s8", "s12", "s16", "s18", "s15" ], // Brainstorm, Design Workshops, Stakeholder, Persona, Miro
  };

  const getSkillsByIds = (ids: string[]) => skills.filter(s => ids.includes(s.id));

  return (
    <Section
      id="skills"
      title="Expertise"
      style={{ backgroundColor: 'transparent' }} 
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-20 !text-center"
      className="!py-24 md:!py-40"
      theme={theme}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1400px] mx-auto">
        <SkillCategory 
          title="Research & Discovery" 
          items={getSkillsByIds(categories.research)} 
          theme={theme} 
          className="lg:col-span-1"
        />
        <SkillCategory 
          title="Analysis & Strategy" 
          items={getSkillsByIds(categories.strategy)} 
          theme={theme} 
          className="lg:col-span-1"
        />
        <SkillCategory 
          title="Ideation & Process" 
          items={getSkillsByIds(categories.ideation)} 
          theme={theme} 
          className="lg:col-span-1"
        />
      </div>
    </Section>
  );
};

export default SkillsSection;