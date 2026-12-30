import React from 'react';
import { useDesignerMode } from '../../context/DesignerModeContext';

interface DesignerNoteProps {
  children: React.ReactNode;
  className?: string;
  arrow?: 'left' | 'right' | 'down' | 'up' | 'none';
}

/**
 * Small handwritten editorial annotation revealed exclusively in Designer Mode.
 */
export const DesignerNote: React.FC<DesignerNoteProps> = ({
  children,
  className = '',
  arrow = 'none',
}) => {
  const { enabled } = useDesignerMode();
  if (!enabled) return null;

  const glyph =
    arrow === 'left'
      ? '← '
      : arrow === 'right'
      ? ' →'
      : arrow === 'down'
      ? ' ↓'
      : arrow === 'up'
      ? '↑ '
      : '';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-flex items-center gap-1 border border-[#FF632B]/40 bg-[#0B0B0B]/92 px-2 py-0.5 font-handwritten text-[17px] leading-tight text-[#FF632B] ${className}`}
    >
      {arrow === 'left' || arrow === 'up' ? glyph : ''}
      <span>{children}</span>
      {arrow === 'right' || arrow === 'down' ? glyph : ''}
    </span>
  );
};
