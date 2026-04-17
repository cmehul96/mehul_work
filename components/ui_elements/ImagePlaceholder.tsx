
import React from 'react';
import { ProjectThemeColors } from '../../theme';
import { PhotoIcon } from '../../constants'; // Now imports HeroPhotoIcon

interface ImagePlaceholderProps {
  label?: string;
  theme: ProjectThemeColors; 
  className?: string;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({label = "Image Placeholder", theme, className=""}) => (
  <div 
    className={`w-full h-60 md:h-72 lg:h-80 flex flex-col items-center justify-center rounded-xl p-4 my-6 md:my-8 ${className}`}
    style={{
        backgroundColor: theme.imagePlaceholderBackground, 
        border: `2px dashed ${theme.outlineVariant}`, // Changed from theme.glassBorder
    }}
  >
    <PhotoIcon 
        className="w-10 h-10 md:w-12 md:h-12 mb-3 opacity-75" // Adjusted size to match typical Heroicon usage, can be overridden by className prop
        style={{color: theme.imagePlaceholderIconColor }} 
    />
    <span 
        className="text-xs md:text-sm text-center font-medium opacity-75" 
        style={{color: theme.imagePlaceholderIconColor }}
    >
        {label}
    </span>
  </div>
);

export default ImagePlaceholder;