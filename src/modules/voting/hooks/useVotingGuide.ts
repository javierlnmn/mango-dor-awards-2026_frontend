import { useState } from 'react';

const VOTING_GUIDE_SEEN_KEY = 'mango-dor:voting-guide-seen';

export const useVotingGuide = (shouldOpenAutomatically: boolean) => {
  const [hasSeenGuide, setHasSeenGuide] = useState(
    () => localStorage.getItem(VOTING_GUIDE_SEEN_KEY) !== null
  );
  const [isOpenedManually, setIsOpenedManually] = useState(false);

  const closeGuide = () => {
    localStorage.setItem(VOTING_GUIDE_SEEN_KEY, 'true');
    setHasSeenGuide(true);
    setIsOpenedManually(false);
  };

  return {
    isGuideOpen: isOpenedManually || (shouldOpenAutomatically && !hasSeenGuide),
    openGuide: () => setIsOpenedManually(true),
    closeGuide,
  };
};
