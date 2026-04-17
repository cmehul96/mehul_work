import React from 'react';
import { ProjectThemeColors } from '../../theme';
import { LockClosedIcon } from '../../constants';

interface PrivacyOverlayProps {
  theme: ProjectThemeColors;
}

const PrivacyOverlay: React.FC<PrivacyOverlayProps> = ({ theme }) => {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center p-4 rounded-md" // Match image rounding
      style={{
        backdropFilter: 'blur(8px) saturate(120%)',
        WebkitBackdropFilter: 'blur(8px) saturate(120%)',
        backgroundColor: theme.imagePlaceholderBackground, // Use pre-defined theme color
        border: `1px solid ${theme.outlineVariant}`, // Subtle border
      }}
      aria-hidden="true"
    >
      <LockClosedIcon className="w-8 h-8 md:w-10 md:h-10 mb-2" style={{ color: theme.primary }} />
      <span className="text-sm md:text-base font-semibold text-center" style={{ color: theme.onSurfaceVariant }}>
        Private Content
      </span>
    </div>
  );
};

export default PrivacyOverlay;