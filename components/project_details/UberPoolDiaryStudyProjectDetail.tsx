import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import {
  CheckBadgeIcon,
  BeakerIcon, 
  DiscussionIcon,
  ClockIcon,
} from '../../constants';
import UberPoolIllustration from '../illustrations/UberPoolIllustration';

interface Props {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const UberPoolDiaryStudyProjectDetail: React.FC<Props> = ({ project, themeColors }) => {
  return (
    <div className="space-y-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-2 border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-[10px] font-black uppercase tracking-[0.2em]">
            Longitudinal Diary Study
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            {project.title}
          </h1>
          <p className="text-xl font-bold text-black/70 max-w-2xl">
            {project.shortDescription}
          </p>
        </div>
        <div className="border-8 border-black bg-white shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8">
          <UberPoolIllustration primaryColor={themeColors.primary} className="w-full h-auto" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">The Reliability Gamble</h2>
          <div className="text-lg font-medium leading-relaxed space-y-4">
            <p>{project.problem}</p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Diary Entry", icon: BeakerIcon, desc: "10-day longitudinal tracking." },
            { title: "WhatsApp Logs", icon: DiscussionIcon, desc: "Real-time contextual feedback." },
            { title: "IA Mapping", icon: ClockIcon, desc: "Defining ETD priority for Uber Lite." }
          ].map((item, i) => (
            <div key={i} className="border-4 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
              <item.icon className="h-8 w-8" style={{ color: themeColors.primary }} />
              <h4 className="font-black uppercase text-sm">{item.title}</h4>
              <p className="text-xs font-bold text-black/60">{item.desc}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default UberPoolDiaryStudyProjectDetail;
