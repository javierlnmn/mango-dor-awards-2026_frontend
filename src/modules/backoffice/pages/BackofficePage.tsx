import { type ComponentType, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navigate } from 'react-router-dom';

import { cn } from '@/lib/cn';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import CategoryManagement from '@/modules/backoffice/components/CategoryManagement';
import NomineeManagement from '@/modules/backoffice/components/NomineeManagement';
import SiteParametersManagement from '@/modules/backoffice/components/SiteParametersManagement';
import WhitelistManagement from '@/modules/backoffice/components/WhitelistManagement';

type BackofficeSection =
  | 'categories'
  | 'nominees'
  | 'whitelist'
  | 'siteParameters';

const SECTION_LABELS: Record<BackofficeSection, string> = {
  categories: 'Categorías',
  nominees: 'Nominados',
  whitelist: 'Invitados',
  siteParameters: 'Ajustes',
};

const SECTION_CONTENT: Record<BackofficeSection, ComponentType> = {
  categories: CategoryManagement,
  nominees: NomineeManagement,
  whitelist: WhitelistManagement,
  siteParameters: SiteParametersManagement,
};

const BackofficePage = () => {
  const { currentUser, isLoadingCurrentUser } = useAuth();
  const [activeSection, setActiveSection] =
    useState<BackofficeSection>('categories');

  const ActiveSectionContent = SECTION_CONTENT[activeSection];

  if (isLoadingCurrentUser) return null;
  if (!currentUser?.is_staff) return <Navigate to="/" replace />;

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-[max(1.5rem,env(safe-area-inset-top))] md:px-12">
      <h1 className="font-display pl-14 text-4xl uppercase text-white md:pl-0 md:text-6xl">
        Gestión
      </h1>

      <MotionConfig reducedMotion="user">
      <div role="tablist" className="mt-6 flex gap-4 border-b border-white/10 md:gap-6">
        {(Object.keys(SECTION_LABELS) as BackofficeSection[]).map(section => (
          <button
            key={section}
            type="button"
            role="tab"
            aria-selected={section === activeSection}
            onClick={() => setActiveSection(section)}
            className={cn(
              'font-mono-retro relative pb-3 pt-2 text-[11px] uppercase tracking-[0.12em] transition-colors md:tracking-[0.2em]',
              section === activeSection
                ? 'text-cyan-100'
                : 'text-white/45 hover:text-white'
            )}
          >
            {SECTION_LABELS[section]}
            {section === activeSection && (
              <motion.span
                layoutId="backoffice-tab-underline"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-cyan-300"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <ActiveSectionContent />
        </motion.div>
      </AnimatePresence>
      </MotionConfig>
    </div>
  );
};

export default BackofficePage;
