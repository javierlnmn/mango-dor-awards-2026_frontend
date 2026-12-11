import '@/styles/index.css';

import { StrictMode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

import { queryClient } from '@/app/queryClient';
import { router } from '@/app/router';
import WipPage from '@/modules/landing/pages/WipPage';

const FORCE_WIP = import.meta.env.VITE_FORCE_WIP === 'true';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {FORCE_WIP ? (
      <WipPage />
    ) : (
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    )}
  </StrictMode>
);
