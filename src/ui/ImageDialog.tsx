import { useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

interface ImageDialogProps {
  imageUrl: string;
  description: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImageDialog = ({
  imageUrl,
  description,
  isOpen,
  onClose,
}: ImageDialogProps) => {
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
      onClose={onClose}
      onClick={event => event.target === event.currentTarget && onClose()}
      className="image-dialog m-auto max-h-none max-w-none overflow-visible bg-transparent p-0"
    >
      <button
        type="button"
        aria-label="Cerrar imagen"
        onClick={onClose}
        className="glass absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white transition-colors hover:text-cyan-200"
      >
        <FiX />
      </button>
      <img
        src={imageUrl}
        alt={description}
        className="max-h-[85dvh] max-w-[92vw] rounded-xl object-contain"
      />
    </dialog>
  );
};

export default ImageDialog;
