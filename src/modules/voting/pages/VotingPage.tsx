import { type ReactNode, useMemo } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';

import { useAuth } from '@/modules/auth/hooks/useAuth';
import {
  type PointValue,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';
import AdminControlStrip from '@/modules/voting/components/AdminControlStrip';
import CategoryHeader from '@/modules/voting/components/CategoryHeader';
import CategoryIntro from '@/modules/voting/components/CategoryIntro';
import LiveTally from '@/modules/voting/components/LiveTally';
import NomineeCard from '@/modules/voting/components/NomineeCard';
import PointsSelector from '@/modules/voting/components/PointsSelector';
import RevealPodium from '@/modules/voting/components/RevealPodium';
import SignalLoader from '@/modules/voting/components/SignalLoader';
import StandbyScreen from '@/modules/voting/components/StandbyScreen';
import VoterAccessPrompt from '@/modules/voting/components/VoterAccessPrompt';
import VotingGuideDialog from '@/modules/voting/components/VotingGuideDialog';
import { useCategoryBoard } from '@/modules/voting/hooks/useCategoryBoard';
import { useCategoryIntro } from '@/modules/voting/hooks/useCategoryIntro';
import { useCategoryNavigation } from '@/modules/voting/hooks/useCategoryNavigation';
import { useLiveVoting } from '@/modules/voting/hooks/useLiveVoting';
import { useVotingCategories } from '@/modules/voting/hooks/useVotingCategories';
import { useVotingGuide } from '@/modules/voting/hooks/useVotingGuide';
import { useVotingStatusControl } from '@/modules/voting/hooks/useVotingStatusControl';
import { Ballot } from '@/modules/voting/lib/Ballot';
import Timecode from '@/ui/Timecode';

interface VotingStage {
  key: string;
  content: ReactNode;
}

const STAGE_TRANSITION = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
} as const;

const VotingPage = () => {
  const { currentUser, isLoadingCurrentUser } = useAuth();
  const { data: liveVoting, isError: isLiveVotingError } = useLiveVoting();
  const liveCategoryId = liveVoting?.live_category_id ?? null;
  const { data: categories = [], isLoading: isLoadingCategories } =
    useVotingCategories(liveCategoryId);
  const categoryNavigation = useCategoryNavigation(categories, liveCategoryId);
  const { boardQuery, ballotMutation } = useCategoryBoard(
    categoryNavigation.viewedCategory?.id ?? null
  );
  const votingStatusControl = useVotingStatusControl();
  const { introCategoryId, finishIntro } = useCategoryIntro(
    liveVoting?.live_category_id
  );
  const introCategory =
    categories.find(category => category.id === introCategoryId) ?? null;
  const { isGuideOpen, openGuide, closeGuide } = useVotingGuide(
    Boolean(
      liveVoting?.is_voting_unlocked &&
        !liveVoting.is_gala_finished &&
        !isLoadingCurrentUser &&
        boardQuery.data
    )
  );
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
    const isLiveCategory = category.id === liveCategoryId;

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
          onOpenGuide={openGuide}
        />

        {isAdmin && isLiveCategory && (
          <AdminControlStrip
            liveCategory={category}
            upcomingCategory={upcomingCategory}
            isMovingCategory={votingStatusControl.isPending}
            onMoveCategoryForward={votingStatusControl.mutate}
          />
        )}

        {category.description && (
          <p className="mx-auto mt-6 max-w-[60ch] text-center text-base leading-relaxed text-white/60">
            {category.description}
          </p>
        )}

        <AnimatePresence mode="wait">
        {!board && (
          <motion.div key="loading" {...STAGE_TRANSITION}>
            <SignalLoader className="py-24" />
          </motion.div>
        )}
        {board && category.voting_status === 'revealed' && (
          <motion.div
            key="results"
            {...STAGE_TRANSITION}
            className="mx-auto mt-8 max-w-3xl"
          >
            <RevealPodium
              board={board}
              nominees={category.nominees}
              canSkipAnimation={liveVoting?.is_gala_finished ?? false}
            />
          </motion.div>
        )}
        {board && category.voting_status !== 'revealed' && (
          <motion.div
            key="voting"
            {...STAGE_TRANSITION}
            className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10"
          >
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
              <div className="grid items-start gap-4 xl:grid-cols-2">
                {category.nominees.map(nominee => {
                  const givenPoints = ballot.pointsFor(nominee.id);
                  return (
                    <NomineeCard
                      key={nominee.id}
                      nominee={nominee}
                      isHighlighted={Boolean(givenPoints)}
                    >
                      {canVote && (
                        <PointsSelector
                          nomineeName={nominee.name}
                          givenPoints={givenPoints}
                          pointsGivenToOthers={ballot.picks
                            .filter(pick => pick.nominee !== nominee.id)
                            .map(pick => pick.points)}
                          isDisabled={!isOpen}
                          onTogglePoints={points =>
                            togglePoints(nominee.id, points)
                          }
                        />
                      )}
                    </NomineeCard>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </>
    );
  };

  const getStage = (): VotingStage | null => {
    if (isLiveVotingError) {
      return {
        key: 'signal-lost',
        content: (
        <StandbyScreen
          signalLabel="Sin señal"
          title="Se ha perdido la conexión"
          description="No podemos conectar con la gala ahora mismo. La página lo volverá a intentar sola."
        />
        ),
      };
    }
    const isLoadingLiveCategory =
      liveVoting?.live_category_id != null &&
      (isLoadingCategories || !categoryNavigation.viewedCategory);
    if (!liveVoting || isLoadingCurrentUser || isLoadingLiveCategory) {
      return {
        key: 'loading',
        content: <SignalLoader className="min-h-[calc(100dvh-8rem)]" />,
      };
    }
    if (!liveVoting.is_voting_unlocked) {
      return {
        key: 'before-unlock',
        content: (
        <StandbyScreen
          signalLabel="Fuera de antena"
          title="La gala aún no ha empezado"
          description="La votación se abre en directo durante la gala. Vuelve cuando termine la cuenta atrás."
        >
          {liveVoting.voting_unlock_datetime && (
            <Timecode targetDate={unlockDate} />
          )}
        </StandbyScreen>
        ),
      };
    }
    if (!categoryNavigation.viewedCategory) {
      return {
        key: 'waiting-for-host',
        content: (
        <StandbyScreen
          signalLabel="En antena"
          title="Esperando al presentador"
          description="La gala está a punto de empezar. La primera categoría aparecerá aquí en cuanto se abra la votación."
        >
          {isAdmin && (
            <AdminControlStrip
              liveCategory={null}
              upcomingCategory={upcomingCategory}
              isMovingCategory={votingStatusControl.isPending}
              onMoveCategoryForward={votingStatusControl.mutate}
            />
          )}
        </StandbyScreen>
        ),
      };
    }
    return {
      key: `category-${categoryNavigation.viewedCategory.id}`,
      content: renderCategory(categoryNavigation.viewedCategory),
    };
  };

  const stage = getStage();

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1400px] px-4 pb-16 md:px-12">
        <AnimatePresence mode="wait">
          {stage && (
            <motion.div key={stage.key} {...STAGE_TRANSITION}>
              {stage.content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <VotingGuideDialog isOpen={isGuideOpen} onClose={closeGuide} />
      <AnimatePresence>
        {introCategory && (
          <CategoryIntro
            key={introCategory.id}
            category={introCategory}
            onFinish={finishIntro}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

export default VotingPage;
