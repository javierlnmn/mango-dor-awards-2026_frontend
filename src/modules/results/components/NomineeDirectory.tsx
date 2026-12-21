import { useEffect } from 'react';
import { FaTrophy } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/cn';
import {
  type GalaResults,
  type NomineeResults,
} from '@/modules/results/api/ResultsApi';
import { NOMINEE_GROUPS } from '@/modules/results/config/nomineeGroups';
import NomineeCard from '@/modules/voting/components/NomineeCard';
import MasonryColumns from '@/ui/MasonryColumns';

interface NomineeDirectoryProps {
  results: GalaResults;
  focusedNomineeId: number | null;
}

const getNomineeAnchorId = (nomineeId: number) => `nominee-${nomineeId}`;

interface DirectoryNomineeCardProps {
  nominee: NomineeResults;
  isFocused: boolean;
  isScrollTarget: boolean;
}

const DirectoryNomineeCard = ({
  nominee,
  isFocused,
  isScrollTarget,
}: DirectoryNomineeCardProps) => {
  const shownPodiumFinishes = nominee.podium_finishes.filter(
    podiumFinish => podiumFinish.via?.type !== 'moment'
  );

  return (
  <div
    id={isScrollTarget ? getNomineeAnchorId(nominee.id) : undefined}
    className="scroll-mt-24"
  >
    <NomineeCard
      nominee={nominee}
      isHighlighted={isFocused}
      isInitiallyShowingDetails={isFocused}
    >
      {shownPodiumFinishes.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {shownPodiumFinishes.map(({ category, place, via }) => (
            <li key={`${category.id}-${via?.id ?? 'own'}`}>
              <Link
                to={`/results/${category.slug}`}
                className={cn(
                  'font-mono-retro flex items-center gap-2 rounded-sm border px-2 py-1 text-[10px] uppercase tracking-[0.15em] transition-colors',
                  place === 1
                    ? 'border-fuchsia-400/50 text-fuchsia-200 hover:bg-fuchsia-400/10'
                    : 'border-white/15 text-white/60 hover:border-cyan-300/50 hover:text-cyan-100'
                )}
              >
                {place === 1 && <FaTrophy />}
                {category.name}
                <span className="text-white/40">{place}º</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </NomineeCard>
  </div>
  );
};

const NomineeDirectory = ({
  results,
  focusedNomineeId,
}: NomineeDirectoryProps) => {
  const nominees = [...results.nominees].sort((first, second) =>
    first.name.localeCompare(second.name, 'es')
  );

  useEffect(() => {
    if (focusedNomineeId === null) return;
    document
      .getElementById(getNomineeAnchorId(focusedNomineeId))
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focusedNomineeId]);

  const renderNomineeCard = (
    nominee: NomineeResults,
    isScrollTarget: boolean
  ) => (
    <DirectoryNomineeCard
      key={nominee.id}
      nominee={nominee}
      isFocused={nominee.id === focusedNomineeId}
      isScrollTarget={isScrollTarget}
    />
  );

  return (
    <div className="space-y-14">
      {NOMINEE_GROUPS.map(group => {
        const groupNominees = nominees.filter(
          nominee => nominee.type === group.type
        );
        if (groupNominees.length === 0) return null;

        return (
          <section key={group.type}>
            <h2 className="font-display flex items-baseline gap-3 text-3xl uppercase text-white">
              {group.title}
              <span className="font-mono-retro text-xs text-cyan-300/60">
                {String(groupNominees.length).padStart(2, '0')}
              </span>
            </h2>

            {group.isGroupedByCategory ? (
              <div className="mt-5 space-y-8">
                {results.categories.map(category => {
                  const categoryNominees = groupNominees.filter(nominee =>
                    nominee.categories.some(
                      nomineeCategory => nomineeCategory.id === category.id
                    )
                  );
                  if (categoryNominees.length === 0) return null;

                  return (
                    <div key={category.id}>
                      <Link
                        to={`/results/${category.slug}`}
                        className="font-mono-retro inline-block text-xs uppercase tracking-[0.2em] text-cyan-300/80 transition-colors hover:text-cyan-100"
                      >
                        {category.name}
                      </Link>
                      <MasonryColumns
                        className="mt-3"
                        items={categoryNominees.map(nominee =>
                          renderNomineeCard(
                            nominee,
                            nominee.categories[0].id === category.id
                          )
                        )}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <MasonryColumns
                className="mt-5"
                items={groupNominees.map(nominee =>
                  renderNomineeCard(nominee, true)
                )}
              />
            )}
          </section>
        );
      })}
    </div>
  );
};

export default NomineeDirectory;
