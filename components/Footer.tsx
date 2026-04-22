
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
      className="py-16 text-center bg-black border-t-8"
      style={{ borderTopColor: theme.secondary }}
    >
      <p className="text-sm font-black uppercase tracking-[0.3em] text-white">
        &copy; {currentYear} {name}
      </p>
      <p className="text-[10px] font-black uppercase tracking-widest mt-2 text-white opacity-40">
        Handcrafted with Pixel Precision
      </p>
    </footer>
  );
};

export default Footer;
