import { type ReactNode, useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

import { cn } from '@/lib/cn';

interface DialogProps {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  isFullScreen?: boolean;
  className?: string;
  children: ReactNode;
}

const Dialog = ({
  label,
  isOpen,
  onClose,
  isFullScreen = false,
  className,
  children,
}: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={event => event.target === event.currentTarget && onClose()}
      onClick={event => event.target === event.currentTarget && onClose()}
      className={cn(
        'app-dialog m-auto max-h-none max-w-none overflow-visible bg-transparent p-0',
        isFullScreen && 'app-dialog--full-screen'
      )}
    >
      <div
        className={cn(
          'relative',
          isFullScreen && 'h-[100dvh] w-screen bg-ink',
          className
        )}
      >
        <button
          type="button"
          aria-label="Cerrar"
          onClick={onClose}
          className={cn(
            'glass z-10 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white transition-colors hover:text-cyan-200',
            isFullScreen
              ? 'fixed right-4 top-[max(1rem,env(safe-area-inset-top))]'
              : 'absolute right-3 top-3'
          )}
        >
          <FiX />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default Dialog;
