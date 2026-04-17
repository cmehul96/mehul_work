
import React from 'react';
import { ProjectThemeColors } from '../../theme';

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
  theme: ProjectThemeColors; // Make theme mandatory
  variant?: 'primary' | 'secondary' | 'muted'; 
  isHtml?: boolean;
  style?: React.CSSProperties;
}

const Paragraph: React.FC<ParagraphProps> = ({ children, className, theme, variant = 'primary', isHtml, style }) => {
  // This component will be used with pageContextTheme or with original theme.
  // If used with pageContextTheme, theme.glassTextPrimary/Secondary/Muted are mapped to theme.textColorPrimary/Secondary/Muted.
  // If used on a glass card (original theme), theme.glassTextPrimary/Secondary/Muted are the correct glass text colors.
  let textColor = theme.glassTextPrimary;
  if (variant === 'secondary') textColor = theme.glassTextSecondary;
  if (variant === 'muted') textColor = theme.glassTextMuted;

  const content = typeof children === 'string' && isHtml ? children.replace(/\\n/g, '<br />') : children;

  if (isHtml && typeof content === 'string') {
    return <div className={`text-base md:text-lg leading-relaxed md:leading-7 ${className || ''}`} style={{ color: textColor, ...style }} dangerouslySetInnerHTML={{ __html: content }} />;
  }
  return <p className={`text-base md:text-lg leading-relaxed md:leading-7 ${className || ''}`} style={{ color: textColor, ...style }}>{content}</p>;
};

export default Paragraph;
