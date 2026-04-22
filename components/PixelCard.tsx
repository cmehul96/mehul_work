import React from 'react';

interface PixelCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  elevation?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  theme?: any; // Kept for compatibility but unused
}

const PixelCard: React.FC<PixelCardProps> = ({
  children,
  className,
  elevation = 'md',
  theme,
  ...rest
}) => {
  const shadowValue = theme ? (
    elevation === 'sm' ? theme.pixelShadowSm :
    elevation === 'md' ? theme.pixelShadowMd :
    elevation === 'lg' ? theme.pixelShadowLg :
    theme.pixelShadowXl
  ) : '8px 8px 0px 0px rgba(0,0,0,1)';

  const borderWidth = theme ? theme.pixelBorderWidth : '4px';
  const bgColor = (theme && theme.surface) ? theme.surface : 'white';

  return (
    <div
      className={`border-black transition-all hover:-translate-x-1 hover:-translate-y-1 ${className || ''}`}
      style={{
        borderWidth: borderWidth,
        borderStyle: 'solid',
        backgroundColor: bgColor,
        boxShadow: shadowValue,
        ...rest.style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default PixelCard;
