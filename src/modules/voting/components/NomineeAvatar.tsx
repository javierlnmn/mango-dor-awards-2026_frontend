import { cn } from '@/lib/cn';
import { type Nominee } from '@/modules/voting/api/VotingApi';

interface NomineeAvatarProps {
  nominee: Nominee;
  className?: string;
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map(word => word[0])
    .join('');

const NomineeAvatar = ({ nominee, className }: NomineeAvatarProps) => {
  const mainImage =
    nominee.images.find(image => image.main_image) ?? nominee.images[0];

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.35),rgba(5,2,12,0.9)_70%)]',
        className
      )}
    >
      {mainImage ? (
        <img
          src={mainImage.image}
          alt=""
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-stroke-cyan font-brutal text-2xl font-black uppercase">
          {getInitials(nominee.name)}
        </span>
      )}
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
    </div>
  );
};

export default NomineeAvatar;
