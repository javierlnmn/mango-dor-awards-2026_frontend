import { type ReactNode, useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

import { cn } from '@/lib/cn';

interface DialogProps {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}

const Dialog = ({ label, isOpen, onClose, className, children }: DialogProps) => {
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
      onClose={onClose}
      onClick={event => event.target === event.currentTarget && onClose()}
      className="app-dialog m-auto max-h-none max-w-none overflow-visible bg-transparent p-0"
    >
      <div className={cn('relative', className)}>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={onClose}
          className="glass absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white transition-colors hover:text-cyan-200"
        >
          <FiX />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default Dialog;
