
import React from 'react';
import { ExperienceItemData } from '../types';
import StyledCard from './PixelCard';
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
          <StyledCard
            theme={theme}
            elevation="md"
            className="flex flex-col items-center justify-center p-8"
          >
            <div className="w-20 h-20 border-4 border-black mb-4 bg-white p-2">
              <img 
                src={logoUrl} 
                alt={`${experience.company} logo`}
                className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                loading="lazy"
              />
            </div>
            <h4 className="text-xl font-black text-center uppercase tracking-tighter">{experience.company}</h4>
            <p className="text-[10px] font-black uppercase tracking-widest mt-2 bg-black text-white px-2 py-0.5">{experience.location}</p>
          </StyledCard>
        </div>

        <div className="md:w-2/3 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <h3 className="text-2xl lg:text-3xl font-black tracking-tighter uppercase">{experience.role}</h3>
              <span className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 border-2 border-black bg-white">
                {experience.duration}
              </span>
            </div>
          </div>
          <ul className="space-y-4">
            {experience.responsibilities.map((item, index) => (
              <li key={index} className="flex items-start group/item">
                <div 
                  className="mr-4 mt-1.5 flex-shrink-0 w-3 h-3 border-2 border-black"
                  style={{ backgroundColor: index % 2 === 0 ? '#4285F4' : '#FF4081' }}
                ></div> 
                <p className="text-sm md:text-base leading-relaxed font-bold opacity-80">{item}</p>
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
