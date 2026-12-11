import { useEffect } from 'react';

import Particles from '@/ui/Particles';
import RetroGrid from '@/ui/RetroGrid';
import ScanlineOverlay from '@/ui/ScanlineOverlay';

const Background = () => {
  useEffect(() => {
    const syncDocumentHiddenAttribute = () => {
      document.documentElement.dataset.hidden = String(document.hidden);
    };
    syncDocumentHiddenAttribute();
    document.addEventListener('visibilitychange', syncDocumentHiddenAttribute);
    return () =>
      document.removeEventListener(
        'visibilitychange',
        syncDocumentHiddenAttribute
      );
  }, []);

  return (
    <>
      <RetroGrid />
      <Particles />
      <ScanlineOverlay />
    </>
  );
};

export default Background;
