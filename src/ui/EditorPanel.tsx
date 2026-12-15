import { type ReactNode } from 'react';

import { useMediaQuery } from '@/lib/useMediaQuery';
import Dialog from '@/ui/Dialog';

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

interface EditorPanelProps {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const EditorPanel = ({ label, isOpen, onClose, children }: EditorPanelProps) => {
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);

  if (isDesktop) return children;

  return (
    <Dialog
      label={label}
      isOpen={isOpen}
      onClose={onClose}
      isFullScreen
      className="overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]"
    >
      {children}
    </Dialog>
  );
};

export default EditorPanel;
