
import React from 'react';
import { ProjectThemeColors, ProjectThemeShadows } from '../theme';

interface StyledCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  theme: ProjectThemeColors;
  elevation?: keyof ProjectThemeShadows;
  className?: string;
}

const StyledCard: React.FC<StyledCardProps> = ({ 
  children, 
  className, 
  theme, 
  elevation = 'md', 
  ...rest 
}) => {
  
  const shadowClass = theme.shadows[elevation] || theme.shadows.md;

  return (
    <div
      className={`rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 transition-all duration-300 ease-in-out ${shadowClass} ${className || ''}`}
      style={{
        backgroundColor: theme.glassBg, 
        backdropFilter: 'blur(12px) saturate(150%)', // Adjusted blur and saturate for desired glass effect
        WebkitBackdropFilter: 'blur(12px) saturate(150%)', 
        border: `1px solid ${theme.glassBorder}`, 
        color: theme.glassTextPrimary, // Default text color on glass
        ...rest.style 
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default StyledCard;
