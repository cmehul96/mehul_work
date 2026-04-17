
import React from 'react';
import { ProjectThemeColors } from '../../theme';

interface QuoteBlockProps {
  children: React.ReactNode;
  theme: ProjectThemeColors;
  className?: string;
}

const QuoteBlock: React.FC<QuoteBlockProps> = ({ children, theme, className }) => (
    <blockquote 
        className={`my-5 md:my-6 p-4 md:p-5 border-l-4 italic text-sm md:text-base rounded-r-md ${className || ''}`}
        style={{
            borderColor: theme.primary, 
            backgroundColor: theme.quoteBackgroundColor, 
            color: theme.quoteTextColor, 
            boxShadow: theme.shadows.sm, // Add a bit more shadow to lift it
            // backdropFilter: 'blur(8px) saturate(120%)', // Optional: if quote bg is very transparent
            // WebkitBackdropFilter: 'blur(8px) saturate(120%)',
        }}
    >
        {children}
    </blockquote>
);

export default QuoteBlock;
