import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import {
  CheckBadgeIcon,
  LightBulbIcon,
  BeakerIcon,
  DiscussionIcon,
  ClockIcon,
  StrategyIcon
} from '../../constants';
import IndihoodMap from '../illustrations/IndihoodMap';

interface Props {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const IndihoodProjectDetail: React.FC<Props> = ({ project, themeColors }) => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-2 border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-[10px] font-black uppercase tracking-[0.2em]">
            Operational UX Discovery
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            {project.title}
          </h1>
          <p className="text-xl font-bold text-black/70 max-w-2xl">
            {project.shortDescription}
          </p>
        </div>
        <div className="border-8 border-black bg-white shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8">
          <IndihoodMap primaryColor={themeColors.primary} className="w-full h-auto" />
        </div>
      </div>

      {/* The Challenge */}
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight flex items-center gap-4">
            <StrategyIcon className="h-8 w-8" />
            The Strategic Challenge
          </h2>
          <div className="text-lg font-medium leading-relaxed space-y-4">
            <p>{project.problem}</p>
          </div>
        </div>
        <div className="border-4 border-black p-8 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-xs font-black uppercase tracking-widest mb-4">Core Focus</h3>
          <ul className="space-y-3">
            {["Agent Cognitive Load", "Offline Reliability", "Data Integrity"].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-sm font-bold">
                <div className="h-2 w-2 bg-black" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Methodology */}
      <div className="space-y-12">
        <h2 className="text-3xl font-black uppercase tracking-tight text-center">Mixed-Methods Approach</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Shadowing", icon: BeakerIcon, desc: "Direct observation of agent fieldwork." },
            { title: "Contextual Inquiry", icon: DiscussionIcon, desc: "In-situ interviews during logging." },
            { title: "SQL Triangulation", icon: ClockIcon, desc: "Mapping qualitative data to telemetry." },
            { title: "Concept Testing", icon: CheckBadgeIcon, desc: "Validating the Agent Command desk." }
          ].map((item, i) => (
            <div key={i} className="border-4 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
              <item.icon className="h-8 w-8" style={{ color: themeColors.primary }} />
              <h4 className="font-black uppercase text-sm">{item.title}</h4>
              <p className="text-xs font-bold text-black/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndihoodProjectDetail;
