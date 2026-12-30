import React, { useEffect, useState } from 'react';
import { Code2, Eye } from 'lucide-react';
import { MockupId } from '../../data/projects';
import { useDesignerMode } from '../../context/DesignerModeContext';
import { MoodifyMockup } from './MoodifyMockup';
import { MessConnectMockup } from './MessConnectMockup';
import { QueueLessMockup } from './QueueLessMockup';
import { CroesoMockup } from './CroesoMockup';
import { TiffinMockup } from './TiffinMockup';
import { SpotifyXrMockup } from './SpotifyXrMockup';
import { StarBlazeMockup } from './StarBlazeMockup';

interface ProjectMockupFrameProps {
  mockupId: MockupId;
  allowToggle?: boolean;
  compact?: boolean;
  className?: string;
}

export const ProjectMockupFrame: React.FC<ProjectMockupFrameProps> = ({
  mockupId,
  allowToggle = false,
  compact = false,
  className = '',
}) => {
  const { enabled: designerMode } = useDesignerMode();
  const [localOverride, setLocalOverride] = useState<boolean | null>(null);

  // Sync automatically whenever global Designer Mode toggles
  useEffect(() => {
    setLocalOverride(null);
  }, [designerMode]);

  const wireframe = localOverride !== null ? localOverride : designerMode;

  const renderMockup = () => {
    switch (mockupId) {
      case 'moodify':
        return <MoodifyMockup wireframe={wireframe} compact={compact} />;
      case 'messconnect':
        return <MessConnectMockup wireframe={wireframe} />;
      case 'queueless':
        return <QueueLessMockup wireframe={wireframe} compact={compact} />;
      case 'croeso':
        return <CroesoMockup wireframe={wireframe} />;
      case 'tiffin':
        return <TiffinMockup wireframe={wireframe} />;
      case 'spotify-xr':
        return <SpotifyXrMockup wireframe={wireframe} />;
      case 'starblaze':
        return <StarBlazeMockup wireframe={wireframe} />;
    }
  };

  return (
    <div
      className={`relative overflow-hidden border transition-colors duration-500 ${
        wireframe ? 'border-[#FF632B]/55' : 'border-[#292929]'
      } ${className}`}
    >
      <div className="h-full w-full transition-all duration-500">{renderMockup()}</div>

      {/* Mode Badge or Toggle */}
      {allowToggle ? (
        <div
          className="absolute right-3 top-3 z-20 flex border border-[#292929] bg-[#0B0B0B]/92 p-0.5 font-mono text-[9px] uppercase tracking-wider"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLocalOverride(false);
            }}
            className={`flex items-center gap-1 px-2 py-1 transition-colors ${
              !wireframe
                ? 'bg-[#F5F5F5] text-[#0B0B0B]'
                : 'text-[#999999] hover:text-[#F5F5F5]'
            }`}
          >
            <Eye className="h-2.5 w-2.5" />
            <span>Final UI</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLocalOverride(true);
            }}
            className={`flex items-center gap-1 px-2 py-1 transition-colors ${
              wireframe
                ? 'bg-[#FF632B] text-[#0B0B0B]'
                : 'text-[#999999] hover:text-[#F5F5F5]'
            }`}
          >
            <Code2 className="h-2.5 w-2.5" />
            <span>Wireframe</span>
          </button>
        </div>
      ) : (
        wireframe && (
          <div className="pointer-events-none absolute right-3 top-3 z-20 border border-[#FF632B]/60 bg-[#0B0B0B]/92 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-[#FF632B]">
            WIREFRAME VIEW
          </div>
        )
      )}
    </div>
  );
};
