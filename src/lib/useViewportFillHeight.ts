import { useLayoutEffect, useRef, useState } from 'react';

import { useMediaQuery } from '@/lib/useMediaQuery';

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';
const MIN_HEIGHT_PX = 240;

// offsetTop ignores transforms, so entry animations do not shift the measured position.
const getDocumentTop = (element: HTMLElement) => {
  let documentTop = 0;
  let currentElement: HTMLElement | null = element;
  while (currentElement) {
    documentTop += currentElement.offsetTop;
    currentElement = currentElement.offsetParent as HTMLElement | null;
  }
  return documentTop;
};

// The page keeps its bottom padding below the element, so the element must end above it.
const getAncestorsBottomPadding = (element: HTMLElement) => {
  let bottomPadding = 0;
  let ancestor = element.parentElement;
  while (ancestor) {
    bottomPadding += parseFloat(getComputedStyle(ancestor).paddingBottom);
    ancestor = ancestor.parentElement;
  }
  return bottomPadding;
};

export const useViewportFillHeight = <TElement extends HTMLElement>() => {
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const elementRef = useRef<TElement>(null);
  const [maxHeight, setMaxHeight] = useState<number>();

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!isDesktop || !element) {
      setMaxHeight(undefined);
      return;
    }

    const updateMaxHeight = () =>
      setMaxHeight(
        Math.max(
          MIN_HEIGHT_PX,
          window.innerHeight -
            getDocumentTop(element) -
            getAncestorsBottomPadding(element)
        )
      );
    updateMaxHeight();
    window.addEventListener('resize', updateMaxHeight);
    return () => window.removeEventListener('resize', updateMaxHeight);
  }, [isDesktop]);

  return { elementRef, maxHeight };
};
