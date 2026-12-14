import Dialog from '@/ui/Dialog';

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
}: ImageDialogProps) => (
  <Dialog label={description} isOpen={isOpen} onClose={onClose}>
    <img
      src={imageUrl}
      alt={description}
      className="max-h-[85dvh] max-w-[92vw] rounded-xl object-contain"
    />
  </Dialog>
);

export default ImageDialog;
