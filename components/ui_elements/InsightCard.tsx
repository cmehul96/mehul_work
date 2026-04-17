
import React from 'react';
import { ProjectThemeColors } from '../../theme';
import StyledCard from '../GlassCard'; 
import Paragraph from './Paragraph';
import QuoteBlock from './QuoteBlock';
import { LightBulbIcon } 
from '../../constants';
import { IconProps } from '../../types'; 


interface InsightCardProps {
  title?: string; 
  description: string | React.ReactNode;
  quote?: string | null;
  theme: ProjectThemeColors;
  className?: string;
  icon?: React.ReactElement<IconProps>; 
  index?: number; 
  children?: React.ReactNode; 
}

const InsightCard: React.FC<InsightCardProps> = ({ title, description, quote, theme, className, icon, index, children }) => {
  const displayTitle = title ? title : (typeof index === 'number' ? `Insight ${index + 1}` : "Key Insight");
  
  const defaultIconElement = <LightBulbIcon className="w-4 h-4 md:w-5 md:h-5" />;
  let displayIcon: React.ReactElement<IconProps> = icon ? React.cloneElement(icon, { className: `w-4 h-4 md:w-5 md:h-5 ${icon.props.className || ''}` }) : defaultIconElement;

  displayIcon = React.cloneElement(displayIcon, { style: { color: theme.onPrimaryContainer, ...displayIcon.props.style }});


  return (
    <StyledCard 
        theme={theme} // This StyledCard will be glassmorphic
        elevation="sm" 
        className={`p-5 md:p-6 ${className || ''}`}
    >
        <h3 className="text-xl md:text-2xl font-semibold mb-3.5 flex items-center" style={{ color: theme.glassHeadingColor }}>
            {(icon || typeof index === 'number') && (
                 <span className="mr-3 p-2.5 rounded-lg" style={{backgroundColor: theme.primaryContainer, color: theme.onPrimaryContainer}}>
                    {displayIcon}
                </span>
            )}
            {displayTitle}
        </h3>
        {typeof description === 'string' ? (
            // Paragraph will use theme.glassTextPrimary because 'theme' is the original card's theme
            <Paragraph theme={theme} variant="primary" className="mb-3.5 text-sm md:text-base">{description}</Paragraph>
        ) : (
            <div className="mb-3.5 text-sm md:text-base" style={{color: theme.glassTextPrimary}}>{description}</div>
        )}
        {quote && <QuoteBlock theme={theme}>{quote}</QuoteBlock>}
        {children && <div className="mt-4">{children}</div>} 
    </StyledCard>
  );
};

export default InsightCard;
