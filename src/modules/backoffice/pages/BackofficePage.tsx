import { useState } from 'react';
import { Navigate } from 'react-router-dom';

import { cn } from '@/lib/cn';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import CategoryManagement from '@/modules/backoffice/components/CategoryManagement';
import NomineeManagement from '@/modules/backoffice/components/NomineeManagement';

type BackofficeSection = 'categories' | 'nominees';

const SECTION_LABELS: Record<BackofficeSection, string> = {
  categories: 'Categorías',
  nominees: 'Nominados',
};

const BackofficePage = () => {
  const { currentUser, isLoadingCurrentUser } = useAuth();
  const [activeSection, setActiveSection] =
    useState<BackofficeSection>('categories');

  if (isLoadingCurrentUser) return null;
  if (!currentUser?.is_staff) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-[max(1.5rem,env(safe-area-inset-top))] md:px-12">
      <h1 className="font-display pl-14 text-4xl uppercase text-white md:pl-0 md:text-6xl">
        Gestión
      </h1>

      <div className="mt-6 flex gap-2">
        {(Object.keys(SECTION_LABELS) as BackofficeSection[]).map(section => (
          <button
            key={section}
            type="button"
            onClick={() => setActiveSection(section)}
            className={cn(
              'font-mono-retro h-11 rounded-lg px-4 text-[11px] uppercase tracking-[0.2em] transition-colors',
              section === activeSection
                ? 'bg-cyan-300 text-ink'
                : 'bg-white/5 text-white/60 hover:text-white'
            )}
          >
            {SECTION_LABELS[section]}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {activeSection === 'categories' ? (
          <CategoryManagement />
        ) : (
          <NomineeManagement />
        )}
      </div>
    </div>
  );
};

export default BackofficePage;
