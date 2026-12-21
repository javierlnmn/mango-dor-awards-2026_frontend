import { useState } from 'react';

import { cn } from '@/lib/cn';
import { type Nominee } from '@/modules/voting/api/VotingApi';
import ImageDialog from '@/ui/ImageDialog';

interface NomineeAvatarProps {
  nominee: Pick<Nominee, 'name' | 'image' | 'thumbnail'>;
  className?: string;
}

const AVATAR_CLASS_NAME =
  'relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg';

const FALLBACK_BACKGROUND_CLASS_NAME =
  'bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.35),rgba(5,2,12,0.9)_70%)]';

const getInitials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map(word => word[0])
    .join('');

const NomineeAvatar = ({ nominee, className }: NomineeAvatarProps) => {
  const [isImageOpen, setIsImageOpen] = useState(false);
  if (!nominee.image || !nominee.thumbnail) {
    return (
      <div
        className={cn(
          AVATAR_CLASS_NAME,
          FALLBACK_BACKGROUND_CLASS_NAME,
          className
        )}
      >
        <span className="text-stroke-cyan font-brutal text-2xl font-black uppercase">
          {getInitials(nominee.name)}
        </span>
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Ampliar imagen de ${nominee.name}`}
        onClick={() => setIsImageOpen(true)}
        className={cn(
          AVATAR_CLASS_NAME,
          'cursor-zoom-in transition duration-200 hover:brightness-125 active:scale-95',
          className
        )}
      >
        <img src={nominee.thumbnail} alt="" className="h-full w-full object-contain" />
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
      </button>
      <ImageDialog
        imageUrl={nominee.image}
        description={nominee.name}
        isOpen={isImageOpen}
        onClose={() => setIsImageOpen(false)}
      />
    </>
  );
};

export default NomineeAvatar;
