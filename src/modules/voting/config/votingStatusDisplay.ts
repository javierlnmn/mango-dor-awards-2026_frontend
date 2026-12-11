import { type VotingStatus } from '@/modules/voting/api/VotingApi';

interface VotingStatusDisplay {
  label: string;
  chipClassName: string;
  adminActionLabel: string | null;
}

export const VOTING_STATUS_DISPLAY: Record<VotingStatus, VotingStatusDisplay> =
  {
    locked: {
      label: 'Próximamente',
      chipClassName: 'border-white/15 text-white/50',
      adminActionLabel: 'Abrir votación',
    },
    open: {
      label: 'Votación abierta',
      chipClassName:
        'border-fuchsia-400/50 text-fuchsia-200 shadow-[0_0_18px_-6px_rgba(232,121,249,0.8)]',
      adminActionLabel: 'Cerrar votación',
    },
    closed: {
      label: 'Votación cerrada',
      chipClassName: 'border-cyan-300/40 text-cyan-200',
      adminActionLabel: 'Revelar resultados',
    },
    revealed: {
      label: 'Resultados',
      chipClassName:
        'border-cyan-300/60 text-cyan-100 shadow-[0_0_18px_-6px_rgba(34,211,238,0.8)]',
      adminActionLabel: null,
    },
  };
