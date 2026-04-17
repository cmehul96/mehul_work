import React from 'react';
import { ProjectThemeColors } from '../../theme';
import { IconProps } from '../../types';

interface DetailItemCardProps {
  icon: React.ReactElement<IconProps>;
  title?: string | React.ReactNode;
  description: string | React.ReactNode;
  theme: ProjectThemeColors;
  className?: string;
  children?: React.ReactNode; // For ImagePlaceholder
  style?: React.CSSProperties; // Added style prop
  metrics?: { label: string; value: string }[]; // Added metrics support
}

const DetailItemCard: React.FC<DetailItemCardProps> = ({ icon, title, description, theme, className, children, style, metrics }) => {
  return (
    <div
      className={`rounded-2xl p-4 md:p-5 flex flex-col ${className || ''}`} // Main card is flex-col
      style={{
        backgroundColor: theme.surfaceContainer, // Using surfaceContainer for a bit more pop than surfaceContainerLow in dark mode
        color: theme.onSurfaceVariant, // Default text color on this surface
        ...style, // Apply passed style, allowing overrides
      }}
    >
      {/* Icon Part */}
      <span
        className="p-2.5 rounded-lg self-start mb-3" // Icon self-start, margin-bottom
        style={{
          backgroundColor: theme.primaryContainer,
          color: theme.onPrimaryContainer,
        }}
        aria-hidden="true"
      >
        {React.cloneElement(icon, { className: `w-5 h-5 md:w-6 md:h-6 ${icon.props.className || ''}` })}
      </span>

      {/* Text Content Part (Title, Description) */}
      <div className="w-full"> {/* Text content takes full width below icon */}
        {title && (
          <h4 className="text-md md:text-lg font-semibold mb-1.5" style={{ color: theme.onSurface }}> {/* Heading color on surface */}
            {title}
          </h4>
        )}
        {typeof description === 'string' ? (
          <p className="text-sm md:text-base leading-relaxed" style={{ color: theme.onSurfaceVariant }}>{description}</p>
        ) : (
          <div className="text-sm md:text-base leading-relaxed" style={{ color: theme.onSurfaceVariant }}>{description}</div>
        )}
      </div>

      {metrics && metrics.length > 0 && (
        <div className="mt-4 pt-4 flex flex-col gap-2 border-t" style={{ borderColor: theme.outlineVariant }}>
          {metrics.map((m, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs">
              <span className="opacity-60">{m.label}</span>
              <span className="font-bold" style={{ color: theme.primary }}>{m.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Content Part (Image Placeholder) */}
      {children && (
        <div className="w-full pt-3 md:pt-4 px-1 mt-auto">
          {children}
        </div>
      )}
    </div>
  );
};

export default DetailItemCard;
