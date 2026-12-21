import { useEffect } from 'react';
import { FaTrophy } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/cn';
import { type CategoryResults } from '@/modules/results/api/ResultsApi';
import { NOMINEE_GROUPS } from '@/modules/results/config/nomineeGroups';
import { type Nominee } from '@/modules/voting/api/VotingApi';
import NomineeCard from '@/modules/voting/components/NomineeCard';
import { rankNominees } from '@/modules/voting/lib/rankNominees';

interface NomineeDirectoryProps {
  categories: CategoryResults[];
  focusedNomineeId: number | null;
}

interface PodiumFinish {
  category: CategoryResults;
  place: number;
}

const PODIUM_SIZE = 3;

interface DirectoryEntry {
  nominee: Nominee;
  categoryIds: number[];
  podiumFinishes: PodiumFinish[];
}

const buildDirectory = (categories: CategoryResults[]) => {
  const entriesByNomineeId = new Map<number, DirectoryEntry>();
  for (const category of categories) {
    for (const rankedNominee of rankNominees(category.tally, category.nominees)) {
      const entry = entriesByNomineeId.get(rankedNominee.nominee.id) ?? {
        nominee: rankedNominee.nominee,
        categoryIds: [],
        podiumFinishes: [],
      };
      entry.categoryIds.push(category.id);
      const isOnPodium =
        rankedNominee.place <= PODIUM_SIZE && rankedNominee.totalPoints > 0;
      if (isOnPodium) {
        entry.podiumFinishes.push({ category, place: rankedNominee.place });
      }
      entriesByNomineeId.set(rankedNominee.nominee.id, entry);
    }
  }
  return [...entriesByNomineeId.values()].sort((first, second) =>
    first.nominee.name.localeCompare(second.nominee.name, 'es')
  );
};

const getNomineeAnchorId = (nomineeId: number) => `nominee-${nomineeId}`;

interface DirectoryEntryCardProps {
  entry: DirectoryEntry;
  isFocused: boolean;
  isScrollTarget: boolean;
}

const DirectoryEntryCard = ({
  entry,
  isFocused,
  isScrollTarget,
}: DirectoryEntryCardProps) => (
  <div
    id={isScrollTarget ? getNomineeAnchorId(entry.nominee.id) : undefined}
    className="scroll-mt-24"
  >
    <NomineeCard
      nominee={entry.nominee}
      isHighlighted={isFocused}
      isInitiallyShowingDetails={isFocused}
    >
      {entry.podiumFinishes.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {entry.podiumFinishes.map(({ category, place }) => (
            <li key={category.id}>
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

const ENTRY_GRID_CLASS_NAME = 'grid items-start gap-4 xl:grid-cols-2';

const NomineeDirectory = ({
  categories,
  focusedNomineeId,
}: NomineeDirectoryProps) => {
  const directory = buildDirectory(categories);

  useEffect(() => {
    if (focusedNomineeId === null) return;
    document
      .getElementById(getNomineeAnchorId(focusedNomineeId))
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focusedNomineeId]);

  const renderEntryCard = (entry: DirectoryEntry, isScrollTarget: boolean) => (
    <DirectoryEntryCard
      key={entry.nominee.id}
      entry={entry}
      isFocused={entry.nominee.id === focusedNomineeId}
      isScrollTarget={isScrollTarget}
    />
  );

  return (
    <div className="space-y-14">
      {NOMINEE_GROUPS.map(group => {
        const groupEntries = directory.filter(
          entry => entry.nominee.type === group.type
        );
        if (groupEntries.length === 0) return null;

        return (
          <section key={group.type}>
            <h2 className="font-display flex items-baseline gap-3 text-3xl uppercase text-white">
              {group.title}
              <span className="font-mono-retro text-xs text-cyan-300/60">
                {String(groupEntries.length).padStart(2, '0')}
              </span>
            </h2>

            {group.isGroupedByCategory ? (
              <div className="mt-5 space-y-8">
                {categories.map(category => {
                  const categoryEntries = groupEntries.filter(entry =>
                    entry.categoryIds.includes(category.id)
                  );
                  if (categoryEntries.length === 0) return null;

                  return (
                    <div key={category.id}>
                      <Link
                        to={`/results/${category.slug}`}
                        className="font-mono-retro inline-block text-xs uppercase tracking-[0.2em] text-cyan-300/80 transition-colors hover:text-cyan-100"
                      >
                        {category.name}
                      </Link>
                      <div className={cn('mt-3', ENTRY_GRID_CLASS_NAME)}>
                        {categoryEntries.map(entry =>
                          renderEntryCard(
                            entry,
                            entry.categoryIds[0] === category.id
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={cn('mt-5', ENTRY_GRID_CLASS_NAME)}>
                {groupEntries.map(entry => renderEntryCard(entry, true))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default NomineeDirectory;
