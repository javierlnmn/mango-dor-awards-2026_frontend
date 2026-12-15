import { useCallback, useState } from 'react';

export const useCategoryIntro = (liveCategoryId: number | null | undefined) => {
  const [knownLiveCategoryId, setKnownLiveCategoryId] =
    useState(liveCategoryId);
  const [introCategoryId, setIntroCategoryId] = useState<number | null>(null);

  if (liveCategoryId !== knownLiveCategoryId) {
    setKnownLiveCategoryId(liveCategoryId);
    if (knownLiveCategoryId !== undefined && liveCategoryId != null) {
      setIntroCategoryId(liveCategoryId);
    }
  }

  const finishIntro = useCallback(() => setIntroCategoryId(null), []);

  return { introCategoryId, finishIntro };
};
