

import React from 'react';
import { ContactInfo } from '../types';
import Section from './Section';
import StyledCard from './GlassCard';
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
      title="Get In Touch"
      style={{ backgroundColor: 'transparent', color: theme.onSurfaceVariant }} // Section background transparent
      titleClassName={`!text-4xl md:!text-5xl !font-extrabold !tracking-tighter !mb-16 md:!mb-20`}
      className="!py-20 md:!py-32"
      theme={theme} 
    >
      <StyledCard
        theme={theme}
        className="max-w-2xl mx-auto text-center p-6 md:p-8 lg:p-10"
        elevation="lg"
        // StyledCard handles its own glass background and shadow
      >
        {/* Removed paragraph: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!" */}
        <div className="space-y-5">
          {[
            { href: `mailto:${contactInfo.email}`, icon: MailIcon, text: contactInfo.email, label: "Email me" },
            { href: `tel:${contactInfo.phone}`, icon: PhoneIcon, text: contactInfo.phone, label: "Call me" },
            { href: contactInfo.linkedin, icon: LinkedInIcon, text: contactInfo.linkedinDisplay, label: "Connect on LinkedIn", target: "_blank" }
          ].map(item => (
            <a
              key={item.text}
              href={item.href}
              target={item.target || undefined}
              rel={item.target ? "noopener noreferrer" : undefined}
              className="flex items-center justify-center text-base md:text-lg px-6 py-3.5 rounded-xl transition-all duration-200 ease-in-out group focus:outline-none focus:ring-2"
              aria-label={item.label}
              style={{
                // Buttons on glass should use more opaque/solid background for better tap targets and readability
                backgroundColor: theme.primaryContainer, 
                color: theme.onPrimaryContainer, 
                '--tw-ring-color': theme.primary,
                '--tw-ring-offset-color': theme.glassBg, // Added offset color for focus ring
                boxShadow: theme.shadows.sm, // Add subtle shadow to buttons themselves
              } as React.CSSProperties & { '--tw-ring-color': string, '--tw-ring-offset-color': string } }
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = theme.primary; 
                e.currentTarget.style.color = theme.onPrimary; 
                e.currentTarget.style.boxShadow = theme.shadows.md;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = theme.primaryContainer;
                e.currentTarget.style.color = theme.onPrimaryContainer;
                e.currentTarget.style.boxShadow = theme.shadows.sm;
              }}
              onFocus={(e) => {
                e.currentTarget.style.backgroundColor = theme.primary; 
                e.currentTarget.style.color = theme.onPrimary; 
                e.currentTarget.style.boxShadow = theme.shadows.md;
              }}
              onBlur={(e) => {
                e.currentTarget.style.backgroundColor = theme.primaryContainer;
                e.currentTarget.style.color = theme.onPrimaryContainer;
                e.currentTarget.style.boxShadow = theme.shadows.sm;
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