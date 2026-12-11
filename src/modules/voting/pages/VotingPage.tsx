import { useMemo } from 'react';
import { MotionConfig } from 'motion/react';

import { cn } from '@/lib/cn';
import { useAuth } from '@/modules/auth/hooks/useAuth';
import {
  type PointValue,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';
import AdminControlBar from '@/modules/voting/components/AdminControlBar';
import CategoryHeader from '@/modules/voting/components/CategoryHeader';
import LiveTally from '@/modules/voting/components/LiveTally';
import NomineeCard from '@/modules/voting/components/NomineeCard';
import RevealPodium from '@/modules/voting/components/RevealPodium';
import StandbyScreen from '@/modules/voting/components/StandbyScreen';
import VoterAccessPrompt from '@/modules/voting/components/VoterAccessPrompt';
import { useCategoryBoard } from '@/modules/voting/hooks/useCategoryBoard';
import { useCategoryNavigation } from '@/modules/voting/hooks/useCategoryNavigation';
import { useLiveVoting } from '@/modules/voting/hooks/useLiveVoting';
import { useVotingCategories } from '@/modules/voting/hooks/useVotingCategories';
import { useVotingStatusControl } from '@/modules/voting/hooks/useVotingStatusControl';
import { Ballot } from '@/modules/voting/lib/Ballot';
import Timecode from '@/ui/Timecode';

const VotingPage = () => {
  const { currentUser } = useAuth();
  const { data: liveVoting, isError: isLiveVotingError } = useLiveVoting();
  const liveCategoryId = liveVoting?.live_category_id ?? null;
  const { data: categories = [] } = useVotingCategories(liveCategoryId);
  const categoryNavigation = useCategoryNavigation(categories, liveCategoryId);
  const { boardQuery, ballotMutation } = useCategoryBoard(
    categoryNavigation.viewedCategory?.id ?? null
  );
  const votingStatusControl = useVotingStatusControl();
  const unlockDate = useMemo(
    () => new Date(liveVoting?.voting_unlock_datetime ?? Date.now()),
    [liveVoting?.voting_unlock_datetime]
  );

  const isAdmin = currentUser?.is_staff ?? false;
  const canVote = Boolean(currentUser);
  const upcomingCategory =
    categories.find(category => category.voting_status === 'locked') ?? null;

  const renderCategory = (listedCategory: VotingCategory) => {
    const board = boardQuery.data;
    const category = {
      ...listedCategory,
      voting_status: board?.voting_status ?? listedCategory.voting_status,
    };
    const ballot = new Ballot(board?.user_votes ?? []);
    const isOpen = category.voting_status === 'open';

    const togglePoints = (nomineeId: number, points: PointValue) =>
      ballotMutation.mutate(ballot.toggle(nomineeId, points).picks);

    return (
      <>
        <CategoryHeader
          category={category}
          position={categoryNavigation.viewedPosition}
          previousCategory={categoryNavigation.previousCategory}
          nextCategory={categoryNavigation.nextCategory}
          onNavigate={categoryNavigation.viewCategory}
        />

        {category.description && (
          <p className="mx-auto mt-6 max-w-[60ch] text-center text-base leading-relaxed text-white/60">
            {category.description}
          </p>
        )}

        {!board ? null : category.voting_status === 'revealed' ? (
          <div className="mx-auto mt-8 max-w-3xl">
            <RevealPodium board={board} nominees={category.nominees} />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10">
            <aside className="lg:sticky lg:top-8 lg:order-2 lg:self-start">
              <LiveTally board={board} />
            </aside>

            <div className="space-y-4 lg:order-1">
              {!canVote && isOpen && <VoterAccessPrompt />}
              {ballotMutation.isError && (
                <p className="font-mono-retro text-[11px] uppercase tracking-[0.2em] text-fuchsia-300">
                  No se ha podido guardar tu voto. Inténtalo de nuevo.
                </p>
              )}
              <div className="grid gap-4 xl:grid-cols-2">
                {category.nominees.map(nominee => (
                  <NomineeCard
                    key={nominee.id}
                    nominee={nominee}
                    givenPoints={ballot.pointsFor(nominee.id)}
                    pointsGivenToOthers={ballot.picks
                      .filter(pick => pick.nominee !== nominee.id)
                      .map(pick => pick.points)}
                    canVote={canVote}
                    isVotingClosed={!isOpen}
                    onTogglePoints={points => togglePoints(nominee.id, points)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderStage = () => {
    if (isLiveVotingError) {
      return (
        <StandbyScreen
          signalLabel="Sin señal"
          title="Se ha perdido la conexión"
          description="No podemos conectar con la gala ahora mismo. La página lo volverá a intentar sola."
        />
      );
    }
    if (!liveVoting) return null;
    if (!liveVoting.is_voting_unlocked) {
      return (
        <StandbyScreen
          signalLabel="Fuera de antena"
          title="La gala aún no ha empezado"
          description="La votación se abre en directo durante la gala. Vuelve cuando termine la cuenta atrás."
        >
          {liveVoting.voting_unlock_datetime && (
            <Timecode targetDate={unlockDate} />
          )}
        </StandbyScreen>
      );
    }
    if (!categoryNavigation.viewedCategory) {
      return (
        <StandbyScreen
          signalLabel="En antena"
          title="Esperando al presentador"
          description="La gala está a punto de empezar. La primera categoría aparecerá aquí en cuanto se abra la votación."
        />
      );
    }
    return renderCategory(categoryNavigation.viewedCategory);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={cn(
          'mx-auto max-w-[1400px] px-4 pb-16 md:px-12',
          isAdmin && 'pb-32'
        )}
      >
        {renderStage()}
      </div>
      {isAdmin && liveVoting?.is_voting_unlocked && (
        <AdminControlBar
          liveCategory={categoryNavigation.liveCategory}
          upcomingCategory={upcomingCategory}
          isMovingCategory={votingStatusControl.isPending}
          onMoveCategoryForward={votingStatusControl.mutate}
        />
      )}
    </MotionConfig>
  );
};

export default VotingPage;
