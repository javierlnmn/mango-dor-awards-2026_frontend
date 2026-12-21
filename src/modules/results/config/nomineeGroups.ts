import { type NomineeType } from '@/modules/voting/api/VotingApi';

interface NomineeGroup {
  type: NomineeType;
  title: string;
  isGroupedByCategory: boolean;
}

export const NOMINEE_GROUPS: NomineeGroup[] = [
  { type: 'person', title: 'Personas', isGroupedByCategory: false },
  { type: 'moment', title: 'Momentos', isGroupedByCategory: true },
  { type: 'image', title: 'Otros', isGroupedByCategory: true },
];
