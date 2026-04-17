
import React from 'react';
import { ProjectThemeColors } from '../theme';

interface FooterProps {
  name: string;
  theme: ProjectThemeColors;
}

const Footer: React.FC<FooterProps> = ({ name, theme }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="py-10 text-center" 
      style={{
        backgroundColor: theme.glassBg, 
        borderTop: `1px solid ${theme.glassBorder}`, 
        color: theme.glassTextMuted, 
        backdropFilter: 'blur(10px) saturate(150%)', 
        WebkitBackdropFilter: 'blur(10px) saturate(150%)',
        boxShadow: theme.shadows.md, // Add a subtle shadow to lift the footer
      }}
    >
      <p className="text-sm">
        &copy; {currentYear} {name}. All rights reserved.
      </p>
      <p className="text-xs mt-1.5" style={{ color: theme.glassTextSecondary }}> 
        Designed & Developed with Passion.
      </p>
    </footer>
  );
};

export default Footer;
