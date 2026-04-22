

import React from 'react';
import { ContactInfo } from '../types';
import Section from './Section';
import StyledCard from './PixelCard';
import { MailIcon, PhoneIcon, LinkedInIcon } from '../constants';
import { ProjectThemeColors } from '../theme';

interface ContactSectionProps {
  contactInfo: Pick<ContactInfo, 'email' | 'phone' | 'linkedin' | 'linkedinDisplay'>;
  theme: ProjectThemeColors;
}

const ContactSection: React.FC<ContactSectionProps> = ({ contactInfo, theme }) => {
  return (
    <Section
      id="contact"
      title="Connect"
      style={{ backgroundColor: 'transparent' }}
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-20 !text-center uppercase"
      className="!py-24 md:!py-40"
      theme={theme} 
    >
      <StyledCard
        theme={theme}
        className="max-w-2xl mx-auto text-center p-8 md:p-12"
        elevation="xl"
      >
        <div className="space-y-6">
          {[
            { href: `mailto:${contactInfo.email}`, icon: MailIcon, text: contactInfo.email, label: "Email me", color: '#4285F4' },
            { href: `tel:${contactInfo.phone}`, icon: PhoneIcon, text: contactInfo.phone, label: "Call me", color: '#FF4081' },
            { href: contactInfo.linkedin, icon: LinkedInIcon, text: contactInfo.linkedinDisplay, label: "Connect on LinkedIn", target: "_blank", color: '#000000' }
          ].map(item => (
            <a
              key={item.text}
              href={item.href}
              target={item.target || undefined}
              rel={item.target ? "noopener noreferrer" : undefined}
              className="flex items-center justify-center text-sm md:text-base px-6 py-4 border-4 border-black transition-all hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 font-black uppercase tracking-widest"
              aria-label={item.label}
              style={{
                backgroundColor: 'white',
                color: 'black',
                boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = item.color;
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = 'black';
              }}
            >
              <item.icon className="mr-3 h-5 w-5" />
              <span>{item.text}</span>
            </a>
          ))}
        </div>
      </StyledCard>
    </Section>
  );
};

export default ContactSection;