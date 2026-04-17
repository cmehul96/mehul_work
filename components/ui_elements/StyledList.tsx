import React from 'react';
import { ProjectThemeColors } from '../../theme';
import Paragraph from './Paragraph'; 

interface StyledListProps {
  items: React.ReactNode[];
  theme: ProjectThemeColors; // Make theme mandatory
  className?: string;
  itemClassName?: string;
  paragraphVariant?: 'primary' | 'secondary' | 'muted';
}

const StyledList: React.FC<StyledListProps> = ({ items, theme, className, itemClassName, paragraphVariant = 'secondary' }) => {
  // This component will be used with pageContextTheme or with original theme.
  // Paragraph component inside will handle color correctly based on the 'theme' prop it receives.
  // For ReactNode items, if they are simple text, they might need explicit styling or wrapping in a Paragraph for consistent color.
  // The 'theme' prop passed to Paragraph will be either pageContextTheme or the original theme.
  
  let textColorForItem;
   switch (paragraphVariant) {
    case 'primary':
      textColorForItem = theme.glassTextPrimary;
      break;
    case 'muted':
      textColorForItem = theme.glassTextMuted;
      break;
    case 'secondary':
    default:
      textColorForItem = theme.glassTextSecondary;
      break;
  }

  return (
    <ul className={`space-y-3 md:space-y-3.5 pl-1 ${className || ''}`}>
      {items.map((item, index) => (
        <li key={index} className={`flex items-start ${itemClassName || ''}`}>
          <span 
            className="flex-shrink-0 w-2 h-2 rounded-full mt-[0.55em] md:mt-[0.6em] mr-3 md:mr-3.5" 
            style={{ backgroundColor: theme.primary }} // Bullet point color uses theme.primary
          ></span>
          <div className="flex-1 text-sm md:text-base" style={{ color: textColorForItem }}>
            {item}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default StyledList;
