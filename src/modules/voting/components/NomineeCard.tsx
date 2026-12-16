import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';

import { cn } from '@/lib/cn';
import {
  type MomentDetails,
  type Nominee,
  type PersonDetails,
  type PointValue,
} from '@/modules/voting/api/VotingApi';
import NomineeAvatar from '@/modules/voting/components/NomineeAvatar';
import PointsSelector from '@/modules/voting/components/PointsSelector';

interface NomineeCardProps {
  nominee: Nominee;
  givenPoints: PointValue | null;
  pointsGivenToOthers: PointValue[];
  canVote: boolean;
  isVotingClosed: boolean;
  onTogglePoints: (points: PointValue) => void;
}

const formatMomentDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const PersonFacts = ({ details }: { details: PersonDetails }) => (
  <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
    {[
      ['Edad', details.age === null ? '' : `${details.age} años`],
      ['Nacionalidad', details.nationalities],
      ['Formación', details.education],
      ['Experiencia', details.experience],
      ['Habilidades', details.skills],
      ['Idiomas', details.languages],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => (
      <div key={label}>
        <dt className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-cyan-300/60">
          {label}
        </dt>
        <dd className="mt-1 text-white/70">{value}</dd>
      </div>
    ))}
  </dl>
);

const NomineeCard = ({
  nominee,
  givenPoints,
  pointsGivenToOthers,
  canVote,
  isVotingClosed,
  onTogglePoints,
}: NomineeCardProps) => {
  const [isShowingDetails, setIsShowingDetails] = useState(false);
  const personDetails =
    nominee.type === 'person' ? (nominee.details as PersonDetails | null) : null;
  const momentDetails =
    nominee.type === 'moment' ? (nominee.details as MomentDetails | null) : null;

  return (
    <article
      className={cn(
        'glass rounded-xl border-0 border-l-2 p-4 transition-colors duration-300 md:p-5',
        givenPoints ? 'border-l-cyan-300' : 'border-l-transparent'
      )}
    >
      <div className="flex gap-4">
        <NomineeAvatar nominee={nominee} className="h-16 w-16 md:h-20 md:w-20" />
        <h3 className="font-display min-w-0 flex-1 self-center text-[1.75rem] uppercase leading-tight text-white md:text-3xl">
          {nominee.name}
        </h3>
        <button
          type="button"
          aria-expanded={isShowingDetails}
          aria-label={`Ver detalles de ${nominee.name}`}
          onClick={() => setIsShowingDetails(!isShowingDetails)}
          className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-lg text-xl text-white/40 transition-colors hover:text-cyan-200"
        >
          <FiChevronDown
            className={cn(
              'transition-transform duration-300',
              isShowingDetails && 'rotate-180'
            )}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isShowingDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
              {momentDetails?.happened_on && (
                <p className="font-mono-retro text-[11px] uppercase tracking-[0.15em] text-cyan-300/70">
                  {formatMomentDate(momentDetails.happened_on)}
                </p>
              )}
              {nominee.description && (
                <p className="text-sm leading-relaxed text-white/60">
                  {nominee.description}
                </p>
              )}
              {momentDetails && momentDetails.people.length > 0 && (
                <p className="text-xs text-white/40">
                  Con {momentDetails.people.map(person => person.name).join(', ')}
                </p>
              )}
              {personDetails && <PersonFacts details={personDetails} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {canVote && (
        <PointsSelector
          nomineeName={nominee.name}
          givenPoints={givenPoints}
          pointsGivenToOthers={pointsGivenToOthers}
          isDisabled={isVotingClosed}
          onTogglePoints={onTogglePoints}
        />
      )}
    </article>
  );
};

export default NomineeCard;
