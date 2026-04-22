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
      className={`border-4 border-black p-5 flex flex-col transition-all hover:-translate-x-1 hover:-translate-y-1 ${className || ''}`}
      style={{
        backgroundColor: 'white',
        color: 'black',
        boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)',
        ...style,
      }}
    >
      {/* Icon Part */}
      <span
        className="p-2.5 border-2 border-black self-start mb-3"
        style={{
          backgroundColor: '#4285F4',
          color: 'white',
        }}
        aria-hidden="true"
      >
        {React.cloneElement(icon, { className: `w-5 h-5 md:w-6 md:h-6 ${icon.props.className || ''}` })}
      </span>

      {/* Text Content Part (Title, Description) */}
      <div className="w-full">
        {title && (
          <h4 className="text-lg md:text-xl font-black mb-1.5 uppercase tracking-tighter" style={{ color: 'black' }}>
            {title}
          </h4>
        )}
        {typeof description === 'string' ? (
          <p className="text-sm md:text-base leading-relaxed font-bold opacity-80" style={{ color: 'black' }}>{description}</p>
        ) : (
          <div className="text-sm md:text-base leading-relaxed font-bold opacity-80" style={{ color: 'black' }}>{description}</div>
        )}
      </div>

      {metrics && metrics.length > 0 && (
        <div className="mt-4 pt-4 flex flex-col gap-2 border-t-2 border-black">
          {metrics.map((m, idx) => (
            <div key={idx} className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
              <span className="opacity-50">{m.label}</span>
              <span className="px-2 py-0.5 bg-black text-white">{m.value}</span>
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
