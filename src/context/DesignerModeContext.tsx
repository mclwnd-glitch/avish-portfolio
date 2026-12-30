import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface DesignerModeContextValue {
  enabled: boolean;
  toggle: () => void;
  setEnabled: (val: boolean) => void;
  hoveredSpec: ElementSpec | null;
  setHoveredSpec: (spec: ElementSpec | null) => void;
  showTokensDrawer: boolean;
  setShowTokensDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ElementSpec {
  label: string;
  padding: string;
  fontSize: string;
  fontFamily: string;
  borderRadius: string;
  color: string;
  purpose: string;
  width: number;
  height: number;
  x: number;
  y: number;
}

const DesignerModeContext = createContext<DesignerModeContextValue | null>(null);

export const DesignerModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [enabled, setEnabledState] = useState<boolean>(false);
  const [hoveredSpec, setHoveredSpec] = useState<ElementSpec | null>(null);
  const [showTokensDrawer, setShowTokensDrawer] = useState<boolean>(false);

  const setEnabled = useCallback((val: boolean) => {
    setEnabledState(val);
    if (!val) {
      setHoveredSpec(null);
      setShowTokensDrawer(false);
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabledState((prev) => {
      const next = !prev;
      if (!next) {
        setHoveredSpec(null);
        setShowTokensDrawer(false);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add('designer-mode-active');
    } else {
      document.documentElement.classList.remove('designer-mode-active');
    }
  }, [enabled]);

  // Keyboard shortcut: press "D" (when not typing in an input) to toggle Designer Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'Escape' && enabled) {
        setShowTokensDrawer(false);
        setEnabled(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, toggle, setEnabled]);

  // Live DOM inspector while Designer Mode is active
  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('[data-dm-inspect]') as HTMLElement | null;
      if (!target) {
        setHoveredSpec(null);
        return;
      }
      const computed = window.getComputedStyle(target);
      const rect = target.getBoundingClientRect();
      const pad = `${Math.round(parseFloat(computed.paddingTop))} ${Math.round(
        parseFloat(computed.paddingRight)
      )} ${Math.round(parseFloat(computed.paddingBottom))} ${Math.round(
        parseFloat(computed.paddingLeft)
      )}px`;

      const fontRaw = computed.fontFamily.split(',')[0].replace(/["']/g, '').trim();

      setHoveredSpec({
        label: target.getAttribute('data-dm-label') || target.tagName.toLowerCase(),
        padding: pad,
        fontSize: `${computed.fontSize} / ${computed.lineHeight}`,
        fontFamily: fontRaw,
        borderRadius: computed.borderRadius,
        color: computed.color,
        purpose: target.getAttribute('data-dm-inspect') || 'Interactive component',
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleLeave = () => setHoveredSpec(null);

    document.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  return (
    <DesignerModeContext.Provider
      value={{
        enabled,
        toggle,
        setEnabled,
        hoveredSpec,
        setHoveredSpec,
        showTokensDrawer,
        setShowTokensDrawer,
      }}
    >
      {children}
    </DesignerModeContext.Provider>
  );
};

export function useDesignerMode(): DesignerModeContextValue {
  const ctx = useContext(DesignerModeContext);
  if (!ctx) throw new Error('useDesignerMode must be used inside DesignerModeProvider');
  return ctx;
}
