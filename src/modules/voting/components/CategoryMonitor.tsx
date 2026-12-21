import { useState } from 'react';

import { type VotingCategory } from '@/modules/voting/api/VotingApi';
import CrtScreen from '@/modules/voting/components/CrtScreen';
import ImageDialog from '@/ui/ImageDialog';

interface CategoryMonitorProps {
  category: Pick<VotingCategory, 'code' | 'name' | 'image'>;
  thumbnailUrl: string;
}

const CategoryMonitor = ({ category, thumbnailUrl }: CategoryMonitorProps) => {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`Ampliar imagen de ${category.name}`}
        onClick={() => setIsImageOpen(true)}
        className="mx-auto block cursor-zoom-in transition duration-200 hover:brightness-125 active:scale-95"
      >
        <CrtScreen imageUrl={thumbnailUrl} className="w-28 md:w-40">
          <span className="font-mono-retro pointer-events-none absolute bottom-1.5 left-2 text-[9px] uppercase tracking-[0.2em] text-cyan-100/90">
            {category.code}
          </span>
        </CrtScreen>
      </button>
      <ImageDialog
        imageUrl={category.image ?? thumbnailUrl}
        description={category.name}
        isOpen={isImageOpen}
        onClose={() => setIsImageOpen(false)}
      />
    </>
  );
};

export default CategoryMonitor;
