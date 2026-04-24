

import React from 'react';
import { MailIcon, PhoneIcon, LinkedInIcon, ArrowRightIcon } from '../constants';
import { ProjectThemeColors } from '../theme';
import HeroIllustration from './illustrations/HeroIllustration';

interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  briefIntro: string;
  contactLinks: {
    email: string;
    phone: string;
    linkedin: string;
    linkedinDisplay: string;
  };
  theme: ProjectThemeColors;
  onViewWorkClick: () => void; // Added prop
}

const Hero: React.FC<HeroProps> = ({ name, title, tagline, briefIntro, contactLinks, theme, onViewWorkClick }) => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center py-20 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto space-y-12">
          
          <div className="space-y-6">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.9]">
              <span
                className="block uppercase tracking-tighter"
                style={{ color: 'black' }}
              >
                {name}
              </span>
            </h1>
            <p
              className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter uppercase"
              style={{ color: '#4285F4' }}
            >
              {title}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {tagline && (
              <p className="text-lg md:text-xl leading-relaxed font-bold opacity-80" style={{ color: 'black' }}>
                {tagline}
              </p>
            )}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 pt-4">
            {[
              { href: `mailto:${contactLinks.email}`, icon: MailIcon, text: "Email" },
              { href: `tel:${contactLinks.phone}`, icon: PhoneIcon, text: "Phone" },
              { href: contactLinks.linkedin, icon: LinkedInIcon, text: "LinkedIn", target: "_blank" }
            ].map(link => (
              <a
                key={link.text}
                href={link.href}
                target={link.target || undefined}
                rel={link.target ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 text-sm font-black uppercase tracking-widest transition-all duration-300 hover:tracking-[0.2em]"
                style={{ 
                  color: 'black',
                 }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#4285F4'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'black'}
              >
                <link.icon className="h-4 w-4" /> {link.text}
              </a>
            ))}
          </div>

          <div className="pt-8">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onViewWorkClick();
              }}
              className="inline-flex items-center px-10 py-5 text-base md:text-lg font-black uppercase tracking-widest border-4 border-black transition-all hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0"
              style={{
                backgroundColor: '#4285F4',
                color: 'white',
                boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)',
              }}
            >
              View My Work
              <ArrowRightIcon className="ml-3 h-5 w-5" />
            </a>
          </div>

          <div className="pt-24 w-full flex justify-center">
            <div className="relative w-full max-w-4xl aspect-[16/9] border-4 border-black overflow-hidden bg-white" style={{ boxShadow: '16px 16px 0px 0px rgba(0,0,0,1)' }}>
              <HeroIllustration
                primaryColor="#4285F4"
                secondaryColor="#FF4081"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/5 flex items-end p-8">
                <div className="text-left bg-black p-4 border-2 border-white">
                  <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">Featured Project</p>
                  <p className="text-white text-2xl font-black uppercase tracking-tighter">Foresite Command Center</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;