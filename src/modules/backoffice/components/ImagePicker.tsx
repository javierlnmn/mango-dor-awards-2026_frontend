import { useEffect, useState } from 'react';
import { FiImage, FiUpload } from 'react-icons/fi';

interface ImagePickerProps {
  currentImageUrl: string | null;
  selectedFile: File | null;
  disabled?: boolean;
  onFileChange: (file: File | null) => void;
}

const ImagePicker = ({
  currentImageUrl,
  selectedFile,
  disabled = false,
  onFileChange,
}: ImagePickerProps) => {
  const [selectedFileUrl, setSelectedFileUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setSelectedFileUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setSelectedFileUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const previewUrl = selectedFileUrl ?? currentImageUrl;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="relative flex aspect-square w-48 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Vista previa de la imagen"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-mono-retro flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/35">
            <FiImage className="text-xl" />
            Sin imagen
          </span>
        )}
        {selectedFile && (
          <span className="font-mono-retro absolute left-2 top-2 rounded bg-fuchsia-400 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-ink">
            Sin guardar
          </span>
        )}
      </div>

      <div className="space-y-1">
        <label
          className={
            disabled
              ? 'font-mono-retro inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-lg bg-white/5 px-4 text-[11px] uppercase tracking-[0.15em] text-white/30'
              : 'font-mono-retro inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-white/10 px-4 text-[11px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/15 focus-within:ring-2 focus-within:ring-cyan-300'
          }
        >
          <FiUpload />
          {previewUrl ? 'Cambiar imagen' : 'Subir imagen'}
          <input
            type="file"
            accept="image/*"
            disabled={disabled}
            onChange={event => onFileChange(event.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>
        {selectedFile && (
          <p className="max-w-xs truncate text-xs text-white/45">
            {selectedFile.name}
          </p>
        )}
      </div>
    </div>
  );
};

export default ImagePicker;
