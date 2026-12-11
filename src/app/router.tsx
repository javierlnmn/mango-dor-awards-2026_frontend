import { createBrowserRouter } from 'react-router-dom';

import AccessPage from '@/modules/auth/pages/AccessPage';
import CandidatesPage from '@/modules/candidates/pages/CandidatesPage';
import CategoriesPage from '@/modules/categories/pages/CategoriesPage';
import HomePage from '@/modules/landing/pages/HomePage';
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
      { path: '/candidates', element: <CandidatesPage /> },
      { path: '/categories', element: <CategoriesPage /> },
      { path: '/access', element: <AccessPage /> },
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
