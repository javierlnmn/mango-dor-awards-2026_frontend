import { useState } from 'react';

import { type VotingCategory } from '@/modules/voting/api/VotingApi';

export const useCategoryNavigation = (
  categories: VotingCategory[],
  liveCategoryId: number | null
) => {
  const [viewedCategoryId, setViewedCategoryId] = useState(liveCategoryId);
  const [followedLiveCategoryId, setFollowedLiveCategoryId] =
    useState(liveCategoryId);

  if (liveCategoryId !== followedLiveCategoryId) {
    setFollowedLiveCategoryId(liveCategoryId);
    if (viewedCategoryId === followedLiveCategoryId) {
      setViewedCategoryId(liveCategoryId);
    }
  }

  const navigableCategories = categories.filter(
    category => category.voting_status !== 'locked'
  );
  const viewedIndex = navigableCategories.findIndex(
    category => category.id === viewedCategoryId
  );

  return {
    navigableCategories,
    viewedCategory: navigableCategories[viewedIndex] ?? null,
    viewedPosition: viewedIndex + 1,
    previousCategory: navigableCategories[viewedIndex - 1] ?? null,
    nextCategory: navigableCategories[viewedIndex + 1] ?? null,
    liveCategory:
      navigableCategories.find(category => category.id === liveCategoryId) ??
      null,
    viewCategory: setViewedCategoryId,
  };
};
