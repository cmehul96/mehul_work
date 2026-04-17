
import React from 'react';
import { ExperienceItemData } from '../types';
import StyledCard from './GlassCard';
import Section from './Section';
import { ProjectThemeColors } from '../theme';

interface ExperienceItemProps {
  experience: ExperienceItemData;
  theme: ProjectThemeColors;
}

const ExperienceItemComponent: React.FC<ExperienceItemProps> = ({ experience, theme }) => {
  const logoMap: Record<string, string> = {
    indihood: "https://github.com/cmehul96/Portfolio/blob/main/logo1.jpg?raw=true",
    swiggy: "https://github.com/cmehul96/Portfolio/blob/main/logo2.jpg?raw=true",
    flipkart: "https://github.com/cmehul96/Portfolio/blob/main/logo3.jpg?raw=true",
    uber: "https://github.com/cmehul96/Portfolio/blob/main/logo4.jpg?raw=true"
  };

  const logoUrl = logoMap[experience.id] || `https://picsum.photos/seed/${experience.logoSeed || experience.id}/80/80`;

  return (
    <div className="group relative mb-12 last:mb-0">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <div 
            className="flex flex-col items-center justify-center p-8 rounded-3xl transition-all duration-500 group-hover:scale-105 border border-slate-200/10"
            style={{ 
              backgroundColor: theme.surfaceContainerLow,
              boxShadow: theme.shadows.lg
            }}
          >
            <div className="w-20 h-20 rounded-2xl overflow-hidden mb-4 shadow-xl bg-white p-2">
              <img 
                src={logoUrl} 
                alt={`${experience.company} logo`}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <h4 className="text-xl font-black text-center" style={{ color: theme.glassHeadingColor }}>{experience.company}</h4>
            <p className="text-xs font-bold uppercase tracking-widest mt-2" style={{ color: theme.primary }}>{experience.location}</p>
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <h3 className="text-2xl lg:text-3xl font-black tracking-tight" style={{ color: theme.glassHeadingColor }}>{experience.role}</h3>
              <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border" style={{ color: theme.glassTextSecondary, borderColor: theme.glassBorder }}>
                {experience.duration}
              </span>
            </div>
          </div>
          <ul className="space-y-4">
            {experience.responsibilities.map((item, index) => (
              <li key={index} className="flex items-start group/item">
                <div 
                  className="mr-4 mt-2 flex-shrink-0 w-2 h-2 rounded-full transition-all duration-300 group-hover/item:scale-150 group-hover/item:shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
                  style={{ backgroundColor: theme.primary }}
                ></div> 
                <p className="text-sm md:text-base leading-relaxed opacity-80" style={{ color: theme.glassTextPrimary }}>{item}</p> 
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

interface ExperienceSectionProps {
  experiences: ExperienceItemData[];
  theme: ProjectThemeColors;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences, theme }) => {
  return (
    <Section 
      id="experience" 
      title="Experience"
      style={{ backgroundColor: 'transparent' }} 
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-24 !text-center"
      className="!py-24 md:!py-40"
      theme={theme} 
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="space-y-24">
          {experiences.map(exp => (
            <ExperienceItemComponent key={exp.id} experience={exp} theme={theme} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ExperienceSection;
