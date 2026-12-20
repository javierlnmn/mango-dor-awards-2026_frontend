import { createBrowserRouter } from 'react-router-dom';

import AccessPage from '@/modules/auth/pages/AccessPage';
import BackofficePage from '@/modules/backoffice/pages/BackofficePage';
import HomePage from '@/modules/landing/pages/HomePage';
import CategoryResultsPage from '@/modules/results/pages/CategoryResultsPage';
import ResultsPage from '@/modules/results/pages/ResultsPage';
import VotingPage from '@/modules/voting/pages/VotingPage';
import Layout from '@/ui/Layout';
import PagePlaceholder from '@/ui/PagePlaceholder';
import PageTransition from '@/ui/PageTransition';

export const router = createBrowserRouter([
  {
    element: (
      <Layout>
        <PageTransition />
      </Layout>
    ),
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/voting', element: <VotingPage /> },
      { path: '/results', element: <ResultsPage /> },
      { path: '/results/:categorySlug', element: <CategoryResultsPage /> },
      { path: '/access', element: <AccessPage /> },
      { path: '/backoffice', element: <BackofficePage /> },
      {
        path: '*',
        element: (
          <PagePlaceholder
            label="Error · 404"
            title="Señal perdida"
            description="Esta página no existe o aún no está sintonizada."
          />
        ),
      },
    ],
  },
]);
