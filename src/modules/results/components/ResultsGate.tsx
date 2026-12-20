import { type ReactNode } from 'react';

import { type CategoryResults } from '@/modules/results/api/ResultsApi';
import { useResults } from '@/modules/results/hooks/useResults';
import SignalLoader from '@/modules/voting/components/SignalLoader';
import StandbyScreen from '@/modules/voting/components/StandbyScreen';
import { useLiveVoting } from '@/modules/voting/hooks/useLiveVoting';

interface ResultsGateProps {
  children: (results: CategoryResults[]) => ReactNode;
}

const ResultsGate = ({ children }: ResultsGateProps) => {
  const { data: liveVoting, isError: isLiveVotingError } = useLiveVoting();
  const isGalaFinished = liveVoting?.is_gala_finished ?? false;
  const { data: results, isError: isResultsError } =
    useResults(isGalaFinished);

  if (isLiveVotingError || isResultsError) {
    return (
      <StandbyScreen
        signalLabel="Sin señal"
        title="Se ha perdido la conexión"
        description="No podemos cargar los resultados ahora mismo. Inténtalo de nuevo más tarde."
      />
    );
  }
  if (liveVoting && !isGalaFinished) {
    return (
      <StandbyScreen
        signalLabel="Fuera de antena"
        title="Los resultados aún no están"
        description="Los resultados de todas las categorías aparecerán aquí cuando termine la gala."
      />
    );
  }
  if (!results) {
    return <SignalLoader className="min-h-[calc(100dvh-8rem)]" />;
  }
  return children(results);
};

export default ResultsGate;
